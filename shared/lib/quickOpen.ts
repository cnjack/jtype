import { parseDocument, isScalar, isSeq } from "yaml";
import { isMarkdownPath } from "./fileTypes";
import { markdownBodyOffset, titleFromMarkdown } from "./frontmatter";
import { fuzzyMatch } from "./utils";

export type OpenItem = { id: string; relativePath: string; title?: string };
export type IndexedNote = { relativePath: string; content: string; title?: string };
export type NoteNames = Map<string, string[]>;
export function noteNames(notes: IndexedNote[]): NoteNames {
  const result: NoteNames = new Map();
  for (const note of notes) {
    if (!isMarkdownPath(note.relativePath)) continue;
    const end = markdownBodyOffset(note.content);
    const title = note.title?.trim() || titleFromMarkdown(note.content, "");
    const names: string[] = title && title !== note.relativePath.split("/").pop()?.replace(/\.[^.]+$/, "") ? [title] : [];
    if (names.length) result.set(note.relativePath, names);
    if (!end) continue;
    const header = note.content.slice(0, end).replace(/^\uFEFF?---[^\n]*\n/, "").replace(/^(?:---|\.\.\.)[ \t]*\r?$/m, "");
    const doc = parseDocument(header, { schema: "failsafe", prettyErrors: false });
    if (doc.errors.length) continue;
    for (const key of ["title", "alias", "aliases"]) {
      const value = doc.get(key, true);
      for (const item of isSeq(value) ? value.items : [value]) {
        if (isScalar(item) && typeof item.value === "string" && item.value.trim()) names.push(item.value.trim());
      }
    }
    if (names.length) result.set(note.relativePath, [...new Set(names)]);
  }
  return result;
}

export function quickName(input: string) {
  const name = input.trim();
  if (!name || name.startsWith("folder:") || /[\\:*?"<>|\x00-\x1f]/.test(name) ||
    name.split("/").some(x => !x || x.trim() !== x || x.endsWith(".") || /^(?:\.jtype|\.git|node_modules|target)$/i.test(x))) return null;
  if (isMarkdownPath(name)) return name;
  if (/\.(?:pdf|board|mmd|mermaid|excalidraw|drawio|png|jpe?g|gif|webp|svg|mp[34]|docx?|xlsx?|json)$/i.test(name)) return null;
  return name + ".md";
}

const key = (text: string) => text.normalize("NFC").toLowerCase();
export function quickResults(items: OpenItem[], names: NoteNames, query: string, recent: string[]) {
  const q = key(query.trim());
  const folder = q.startsWith("folder:") ? q.slice(7).trim() : null;
  const ranked = [];
  let exists = false;
  const candidate = quickName(query);
  for (const item of items) {
    const path = key(item.relativePath);
    const filename = path.slice(path.lastIndexOf("/") + 1);
    const stem = filename.replace(/\.(md|markdown|mkd|mdown)$/, "");
    const other = [item.title ?? "", ...(names.get(item.relativePath) ?? [])].map(key);
    if (path === q || filename === q || stem === q || other.includes(q) || (candidate && path === key(candidate))) exists = true;
    let rank: number;
    if (folder !== null) {
      if (!path.slice(0, path.lastIndexOf("/") + 1).includes(folder)) continue;
      rank = 0;
    } else if (!q) rank = 0;
    else if (path === q || (candidate && path === key(candidate))) rank = 0;
    else if (filename === q || stem === q) rank = 1;
    else if (other.includes(q)) rank = 2;
    else if (filename.startsWith(q)) rank = 3;
    else if ([path, ...other].some(s => s.includes(q))) rank = 4;
    else if ([path, ...other].some(s => fuzzyMatch(s, q))) rank = 5;
    else continue;
    const when = recent.indexOf(item.id);
    ranked.push({ item, rank, when: when < 0 ? Infinity : when });
  }
  ranked.sort((a, b) => a.rank - b.rank || a.when - b.when);
  return { items: ranked.slice(0, 60).map(row => row.item), create: exists ? null : candidate };
}

export function recentItems(scope: string) {
  try {
    const ids = JSON.parse(localStorage.getItem("jtype.recent.v1:" + scope) ?? "[]");
    return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string").slice(0, 20) : [];
  } catch { return []; }
}

export function rememberItem(scope: string, id: string) {
  if (!scope || !id) return;
  try {
    const list = [id, ...recentItems(scope).filter(value => value !== id)].slice(0, 20);
    localStorage.setItem("jtype.recent.v1:" + scope, JSON.stringify(list));
  } catch { /* Navigation is still usable with storage disabled. */ }
}
