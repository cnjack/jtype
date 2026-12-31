import { matchNotePaths, noteLinks } from "./noteLinks";
import { indexNote } from "./vaultSearch";
import { markdownBodyOffset, writeFrontmatter } from "./frontmatter";
import { parseBoardDocumentConfig } from "./board";

export type Revision = { id: string; content: string; createdAt: string; authorUsername?: string | null };
export type DailyOptions = { folder: string; template: string };
export const defaultDaily: DailyOptions = { folder: "Daily", template: "# {{date}}\n\n" };
export const localDay = (d = new Date()) => [String(d.getFullYear()).padStart(4, "0"),
  String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
export function stepDay(day: string, delta: number) {
  const d = new Date(day + "T12:00:00");
  if (localDay(d) !== day) return "";
  d.setDate(d.getDate() + delta);
  return localDay(d);
}

export function validDestination(path: string) {
  return /\.md$/i.test(path) && path.split("/").every(part => !!part && part === part.trim() &&
    !/^[.]|[.]$|[\\:?*<>|"#%\[\]\u0000-\u001f]|^(?:node_modules|target|con|prn|aux|nul|com\d|lpt\d)(?:\.|$)/i.test(part));
}
export function dailyNote(day: string, prefs: DailyOptions) {
  const path = (prefs.folder ? prefs.folder + "/" : "") + day + ".md";
  if (!day || !/^\d{4}-\d\d-\d\d$/.test(day) || stepDay(day, 0) !== day || !validDestination(path)) return;
  return { path, content: prefs.template.replace(/{{date}}/g, day).replace(/{{yesterday}}/g, stepDay(day, -1))
    .replace(/{{tomorrow}}/g, stepDay(day, 1)) };
}

export type Passage = { source: string; before: string; from: number; to: number };
export function passage(source: string, before: string, start: number, end: number): Passage | undefined {
  const clean = before.replace(/\r\n?/g, "\n");
  const offset = (pos: number) => {
    let raw = 0;
    for (let i = 0; i < pos && raw < before.length; i++, raw++) {
      if (before[raw] === "\r" && before[raw + 1] === "\n") raw++;
    }
    return raw;
  };
  const from = offset(start), to = offset(end);
  const header = markdownBodyOffset(before);
  if (header === null || (header > 0 && from <= header)) return;
  if (!source || /[\[\]|#%]/.test(source) || start >= end || !clean.slice(start, end).trim() ||
      before.slice(from, to).replace(/\r\n?/g, "\n") !== clean.slice(start, end)) return;
  return { source, before, from, to };
}

export function extractedNote(p: Passage, name: string, board?: { path: string; config: string }, paths: string[] = []) {
  const { source, before, from, to } = p;
  const title = name.trim().replace(/\.md$/i, "");
  const path = (board ? board.path.replace(/\.board$/i, "") + "/" : "") + title + ".md";
  if (!title || (board && title.includes("/")) || !validDestination(path) || path.toLowerCase() === source.toLowerCase()) return;
  const heading = [...indexNote({ relativePath: source, content: before }).headings]
    .filter(([at]) => at < from).pop()?.[1];
  const back = "[[/" + source + (heading ? "#" + encodeURIComponent(heading) : "") + "]]";
  let moved = before.slice(from, to);
  if (/!\[|\]\[/.test(moved)) return;
  for (const link of noteLinks(before).reverse()) {
    if (link.end <= from || link.start >= to) continue;
    if (link.start < from || link.end > to) return;
    if (/^(?:[a-z][\w+.-]*:|\/\/|\/)/i.test(link.target)) continue;
    const matches = matchNotePaths(link.target, source, paths, link.wiki);
    if (matches.length !== 1) return;
    const qualified = "/" + matches[0]!.split("/").map(part =>
      encodeURIComponent(part).replace(/\(/g, "%28").replace(/\)/g, "%29")).join("/");
    const at = link.destination - from;
    moved = moved.slice(0, at) + qualified + moved.slice(at + link.target.split("#")[0]!.length);
  }
  let content = moved + "\n\n↩ " + back + "\n";
  if (board) {
    const config = parseBoardDocumentConfig(board.config);
    content = writeFrontmatter("", { title, board: config.id, status: config.columns[0]?.key ?? "todo", position: "0" }) + "\n" + content;
  }
  const after = before.slice(0, from) + "[[/" + path + "|" + title.split("/").pop() + "]]" +
    (before.slice(from, to).match(/\r?\n$/)?.[0] ?? "") + before.slice(to);
  return { path, content, after };
}

export function revisionDiff(current: string, version: string) {
  const a = current.split("\n"), b = version.split("\n");
  let start = 0, end = 0;
  while (start < a.length && a[start] === b[start]) start++;
  while (end + start < Math.min(a.length, b.length) && a[a.length - end - 1] === b[b.length - end - 1]) end++;
  return { line: start + 1, removed: a.slice(start, a.length - end), added: b.slice(start, b.length - end) };
}

// Keep the newest entry even when a duplicate is promoted during recovery.
export function retainHistory(old: Revision[], item: Revision) {
  let bytes = 0;
  const rows: Revision[] = [];
  for (const row of [item, ...old]) {
    if (rows.length === 20) break;
    if (row !== item && row.content === item.content) continue;
    bytes += row.content.length * 2;
    if (bytes > 4 * 1024 * 1024) break;
    rows.push(row);
  }
  return rows;
}
