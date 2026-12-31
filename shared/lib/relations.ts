import { isBinaryDocumentPath } from "./fileTypes";
import { noteLinks, linkParts, matchNotePaths } from "./noteLinks";
import type { SearchHit, SearchNote } from "./vaultSearch";

export type WikiInput = { from: number; to: number; term: string; source: string; suffix: string };
export type WikiChoice = { path: string; label: string; insert: string };
export type Edge = { from: string; to: string; hit?: SearchHit };
export type Graph = { files: Map<string, SearchNote>; paths: string[]; edges: Edge[]; tags: Map<string, string[]> };

export function wikiInput(source: string, pos: number): WikiInput | undefined {
  const term = /\[\[([^\[\]\n|]*)$/.exec(source.slice(0, pos));
  if (!term || term[1]!.length > 500) return;
  const from = term.index;
  const suffix = /^(?:\|[^\]\n]+)?\]\]/.exec(source.slice(pos))?.[0] ?? "";
  // Do not change examples, YAML, or completed targets under the caret.
  if (!suffix && /^[^\[\]\n]*\]\]/.test(source.slice(pos))) return;
  const probe = source.slice(0, from) + "[[target]]" + source.slice(pos + suffix.length);
  if (!noteLinks(probe).some(link => link.wiki && link.start === from)) return;
  return { from, to: pos + suffix.length, term: term[1]!, source, suffix: suffix || "]]" };
}

const lower = (s: string) => s.normalize("NFC").toLowerCase();
const stem = (s: string) => s.replace(/\.(?:md|markdown|mdown|mkd)$/i, "");
const escapePart = (s: string) => s.replace(/[%#|\[\]]/g, encodeURIComponent);
const tagPrefix = "\u0000tag:";
export const isTag = (path: string) => path.startsWith(tagPrefix);
export const nodeName = (path: string) => isTag(path) ? "#" + path.slice(tagPrefix.length) : stem(path.split("/").pop() ?? path);

export function pdfPage(fragment: string) {
  const number = /^page=(\d{1,6})$/i.exec(fragment)?.[1];
  return Math.max(1, Number(number ?? 1));
}

export function wikiChoices(input: WikiInput, current: string, notes: SearchNote[], pdfs: string[]) {
  const choices: WikiChoice[] = [];
  const parts = input.term.split("#");
  const query = lower(parts.shift()!.trim());
  const anchored = parts.length > 0;
  const filter = lower(parts.join("#"));
  const paths = [...notes.map(n => n.relativePath), ...pdfs];
  const source = new Map(notes.map(n => [n.relativePath, n]));
  const pathTerm = input.term.split("#")[0]!.trim();
  const exact = new Set(matchNotePaths(pathTerm, current, paths));
  const explicit = /^(?:\/|\.\.?\/)/.test(pathTerm);
  const ranked = paths.map(path => {
    const leaf = lower(nodeName(path));
    const whole = lower(path);
    const score = exact.has(path) ? 0 : whole === query || leaf === query ? 1 :
      leaf.startsWith(query) || whole.startsWith(query) ? 2 : 3;
    return { path, score };
  }).sort((a, b) => a.score - b.score);
  for (const { path } of ranked) {
    if (explicit && !exact.has(path)) continue;
    const note = source.get(path);
    const names = [path, ...(note ? [note.title, ...(note.properties.get("aliases") ?? []), ...(note.properties.get("alias") ?? [])] : [])];
    if (query && !exact.has(path) && !names.some(name => lower(name).includes(query))) continue;
    if (!query && anchored && path !== current) continue;
    if (!query && anchored && !note) continue;
    const target = escapePart(path);
    // Use an explicit vault root for top-level targets so a sibling cannot shadow them.
    const store = path.includes("/") && !path.startsWith(".") ? target : "/" + target;
    const add = (label: string, fragment = "") => choices.push({ path, label, insert: "[[" + store + fragment + input.suffix });
    if (!anchored) add(note?.title ?? nodeName(path));
    else if (note) {
      for (const label of note.headings.values()) {
        if (label && lower(label).includes(filter)) add(label, "#" + escapePart(label));
        if (choices.length >= 40) break;
      }
    } else if (isBinaryDocumentPath(path) && /^(?:page=)?\d*$/.test(filter)) {
      const page = "page=" + pdfPage("page=" + filter.replace(/^page=/, ""));
      add(page, "#" + page);
    }
    if (choices.length >= 40) break;
  }
  return choices;
}

/** Build edges in slices. Ambiguous links are never silently assigned to a file. */
export async function buildGraph(notes: SearchNote[], pdfs: string[], aborted: () => boolean): Promise<Graph | undefined> {
  const files = new Map(notes.map(n => [n.relativePath, n]));
  const paths = [...files.keys(), ...pdfs];
  const edges: Edge[] = [];
  const tags = new Map<string, string[]>();
  const candidates = new Map<string, string[]>();
  for (const path of paths) {
    const key = nodeName(path);
    const group = candidates.get(key) ?? [];
    group.push(path);
    candidates.set(key, group);
  }
  let started = performance.now();
  for (const note of notes) {
    if (aborted()) return;
    for (const tag of note.tags) {
      const id = tagPrefix + tag;
      const group = tags.get(id) ?? [];
      group.push(note.relativePath); tags.set(id, group);
    }
    const links = noteLinks(note.content);
    let start = 0;
    let line = 1;
    for (const link of links) {
      const { path } = linkParts(link.target);
      if (!path) continue;
      const matches = matchNotePaths(link.target, note.relativePath, candidates.get(nodeName(path)) ?? [], link.wiki);
      const to = matches[0];
      if (matches.length !== 1 || !to || to === note.relativePath) continue;
      while (line < note.lines.length && start + note.lines[line - 1]!.length < link.start) {
        start += note.lines[line - 1]!.length + 1;
        line++;
      }
      const hit: SearchHit = {
        note, line, offset: link.start, length: link.end - link.start,
        match: note.content.slice(link.start, link.end).slice(0, 120),
        before: note.content.slice(Math.max(start, link.start - 32), link.start),
        after: note.content.slice(link.end, link.end + 64).split("\n")[0]!,
      };
      edges.push({ from: note.relativePath, to, hit });
    }
    if (performance.now() - started > 12) {
      await new Promise<void>(resolve => setTimeout(resolve, 0));
      started = performance.now();
    }
  }
  return aborted() ? undefined : { files, paths, edges, tags };
}

export function neighborhood(graph: Graph, root: string, depth: number, withTags: boolean) {
  const edges = [...graph.edges];
  if (withTags) {
    for (const [tag, paths] of graph.tags) {
      for (const path of paths) edges.push({ from: path, to: tag });
    }
  }
  const seen = new Set<string>();
  if (!depth) {
    for (const path of graph.paths) seen.add(path);
    if (withTags) for (const tag of graph.tags.keys()) seen.add(tag);
  } else if (graph.paths.includes(root)) {
    seen.add(root);
    for (let i = 0; i < depth; i++) {
      const prev = new Set(seen);
      for (const edge of edges) {
        if (prev.has(edge.from)) seen.add(edge.to);
        if (prev.has(edge.to)) seen.add(edge.from);
      }
    }
  }
  return { paths: [...seen], edges: edges.filter(e => seen.has(e.from) && seen.has(e.to)) };
}
