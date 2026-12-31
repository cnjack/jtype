import { parser } from "@lezer/markdown";
import { isMap, isScalar, isSeq, parseDocument } from "yaml";
import { markdownBodyOffset, titleFromMarkdown } from "./frontmatter";
import { isMarkdownPath } from "./fileTypes";
import { taskMarkers } from "./markdownTasks";
import type { IndexedNote } from "./quickOpen";

export type ViewLayout = "lines" | "cards" | "table";
export type SavedSearch = { name: string; query: string; layout: ViewLayout };
export type SearchNote = IndexedNote & {
  title: string;
  summary: string;
  lines: string[];
  properties: Map<string, string[]>;
  tags: Set<string>;
  headings: Map<number, string>;
  tasks: number[];
};
export type SearchHit = {
  note: SearchNote; offset: number; length: number; line: number;
  heading?: string; before: string; match: string; after: string;
};
const lower = (s: string) => s.toLowerCase();
const cleanTag = (s: string) => lower(s.trim().replace(/^#/, ""));

function propertiesOf(content: string, offset: number) {
  const properties = new Map<string, string[]>();
  if (!offset) return properties;
  const header = content.slice(0, offset).replace(/^\uFEFF?---[ \t]*\n/, "").replace(/\n(?:---|\.\.\.)[ \t]*$/, "");
  const doc = parseDocument(header, { schema: "failsafe", prettyErrors: false });
  if (doc.errors.length || !isMap(doc.contents)) return properties;
  for (const { key, value } of doc.contents.items) {
    if (!isScalar(key) || typeof key.value !== "string") continue;
    const values: string[] = [];
    for (const entry of isSeq(value) ? value.items : [value]) {
      if (isScalar(entry) && typeof entry.value === "string") values.push(entry.value.trim());
    }
    if (values.length) properties.set(lower(key.value), values);
  }
  return properties;
}

export function indexNote(note: IndexedNote): SearchNote {
  const content = note.content.replace(/\r\n?/g, "\n");
  const start = markdownBodyOffset(content) ?? 0;
  const properties = propertiesOf(content, start);
  const tags = new Set((properties.get("tags") ?? []).flatMap(tag => tag.split(/[,，\s]+/)).map(cleanTag).filter(Boolean));
  const headings = new Map<number, string>();
  const excluded: [number, number][] = [];
  const body = content.slice(start);
  parser.parse(body).iterate({
    enter(node) {
      if (["FencedCode", "CodeBlock", "InlineCode", "HTMLBlock"].includes(node.name)) {
        excluded.push([node.from, node.to]);
        return false;
      }
      if (/^(?:ATX|Setext)Heading/.test(node.name)) {
        // Remove formatting delimiters but keep the heading's visible text.
        const line = body.slice(node.from, node.to).split("\n")[0]!;
        let label = line;
        const markers: [number, number][] = [];
        node.node.toTree().iterate({ enter(part) {
          if (["EmphasisMark", "CodeMark", "LinkMark", "URL", "HTMLTag"].includes(part.name))
            markers.push([part.from, part.to]);
        } });
        for (const [left, right] of markers.reverse()) label = label.slice(0, left) + label.slice(right);
        label = label.replace(/^#{1,6}\s+/, "").replace(/\s+#+\s*$/, "").trim();
        headings.set(body.lastIndexOf("\n", node.from - 1) + 1 + start, label);
      }
    },
  });
  let code = 0;
  for (const tag of body.matchAll(/(?:^|[\s(（])#([\p{L}\p{N}_/-]+)/gu)) {
    const pos = tag.index! + tag[0].indexOf("#");
    while (code < excluded.length && excluded[code]![1] <= pos) code++;
    if (!excluded[code] || excluded[code]![0] > pos) tags.add(cleanTag(tag[1]!));
  }
  return {
    relativePath: note.relativePath, content, tags, properties, headings, lines: content.split("\n"),
    tasks: taskMarkers(content).filter(offset => content[offset + 1] === " "),
    title: properties.get("title")?.[0] || titleFromMarkdown(content, note.relativePath.split("/").pop()!.replace(/\.[^.]+$/, "")),
    summary: properties.get("description")?.[0] ?? body.split("\n").find(line => line.trim() && !/^#{1,6}\s/.test(line))?.trim().slice(0, 150) ?? "",
  };
}

const unquote = (s: string) => s.startsWith('"') && s.endsWith('"') ? s.slice(1, -1).replace(/\\(["\\])/g, "$1") : s;
export function parseSearch(input: string) {
  let path = "", exact = "", tag = "", heading = "", todo = false;
  const props: [string, string][] = [];
  // A quoted literal consumes the entire token (including filter-like text).
  const text = input.replace(/(?:^|\s)(?:"(?:[^"\\]|\\.)*"|(path|file|tag|heading|task-todo):("(?:[^"\\]|\\.)*"|\S*)|\[([^\]:\n]+):([^\]\n]*)\])/gi,
    (whole, kind: string, raw: string, field: string, value: string) => {
      if (!field && !kind) return whole;
      if (field) props.push([lower(field.trim()), lower(unquote(value.trim()))]);
      else {
        const token = unquote(raw);
        switch (lower(kind)) {
          case "path": path = lower(token); break;
          case "file": exact = token; break;
          case "tag": tag = cleanTag(token); break;
          case "heading": heading = lower(token); break;
          case "task-todo": todo = true; return " " + token;
        }
      }
      return "";
    }).trim();
  return { path, exact, tag, heading, todo, props, text: unquote(text) };
}

export function searchNotes(notes: SearchNote[], query: string, layout: ViewLayout, limit = 100) {
  const { path, exact, tag, props, text, todo, heading } = parseSearch(query);
  const pattern = text ? new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "iu") : null;
  const results: SearchHit[] = [];
  let count = 0;
  if (!query.trim() && layout === "lines") return { results, count };
  for (const note of notes) {
    if (!isMarkdownPath(note.relativePath) || (path && !lower(note.relativePath).includes(path)) ||
        (exact && note.relativePath !== exact) || (tag && !note.tags.has(tag)) ||
        props.some(([field, value]) => !note.properties.get(field)?.some(s => !value || lower(s) === value))) continue;
    const lines = note.lines;
    let pos = 0;
    let task = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]!;
      const start = pos;
      pos += line.length + 1;
      if (todo) {
        while (task < note.tasks.length && note.tasks[task]! < start) task++;
        if (note.tasks[task] === undefined || note.tasks[task]! >= pos) continue;
      }
      if (heading && lower(note.headings.get(start) ?? "") !== heading) continue;
      const match = pattern?.exec(line);
      if (pattern && !match) continue;
      if (!pattern && !todo && !heading && !line.trim() && i < lines.length - 1) continue;
      count++;
      if (results.length < limit) {
        const at = match?.index ?? 0;
        const selected = match?.[0] ?? line;
        results.push({
          note, heading: note.headings.get(start), line: i + 1, offset: start + at, length: selected.length,
          before: line.slice(Math.max(0, at - 32), at), match: selected.slice(0, 120),
          after: line.slice(at + selected.length, at + selected.length + 64),
        });
      }
      if (layout !== "lines" || (!text && !todo && !heading)) break;
    }
  }
  return { results, count };
}

export const viewsKey = (scope: string) => "jtype.search.v1:" + scope;
export function readViews(scope: string) {
  try {
    const data = JSON.parse(localStorage.getItem(viewsKey(scope)) ?? "[]");
    if (!Array.isArray(data)) return [];
    return data.filter((v): v is SavedSearch => v && typeof v.name === "string" && typeof v.query === "string" &&
      ["lines", "table", "cards"].includes(v.layout));
  } catch { return []; }
}

export function headingQuery(path: string, heading: string) {
  return "file:" + JSON.stringify(path) + " heading:" + JSON.stringify(heading);
}
