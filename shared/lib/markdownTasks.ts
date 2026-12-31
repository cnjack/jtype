import { parser, TaskList } from "@lezer/markdown";
import { markdownBodyOffset } from "./frontmatter";

const syntax = parser.configure(TaskList);
function bodyStart(source: string) {
  const start = markdownBodyOffset(source) ?? source.length;
  return start && source[start] === "\n" ? start + 1 : start;
}

/** Textareas expose LF even when the file uses CRLF. Keep line endings
 * outside the changed range intact, including mixed-line-ending notes. */
export function editorSource(previous: string, value: string) {
  if (!previous.includes("\r\n")) return value;
  const old = previous.replace(/\r\n/g, "\n");
  let begin = 0;
  while (begin < old.length && old[begin] === value[begin]) begin++;
  let suffix = 0;
  while (suffix < old.length - begin && suffix < value.length - begin &&
    old[old.length - 1 - suffix] === value[value.length - 1 - suffix]) suffix++;
  const toRaw = (n: number) => {
    let position = 0;
    for (let i = 0; i < n; i++) position += previous.startsWith("\r\n", position) ? 2 : 1;
    return position;
  };
  const inserted = value.slice(begin, value.length - suffix).replace(/\n/g, "\r\n");
  return previous.slice(0, toRaw(begin)) + inserted + previous.slice(toRaw(old.length - suffix));
}

export function taskMarkers(source: string) {
  const start = bodyStart(source);
  const markers: number[] = [];
  syntax.parse(source.slice(start)).iterate({
    enter(node) {
      if (node.name === "TaskMarker") markers.push(start + node.from);
    },
  });
  return markers;
}

export function toggleTask(source: string, offset: number) {
  if (!/^\[[ xX]\]$/.test(source.slice(offset, offset + 3))) return null;
  return source.slice(0, offset + 1) + (source[offset + 1] === " " ? "x" : " ") + source.slice(offset + 2);
}

// Stamp each parsed task before math and Wiki transformations change offsets.
// A per-render key prevents raw HTML from supplying its own editable offsets.
export function markTasks(source: string, key: string) {
  let result = "";
  if (markdownBodyOffset(source) === null) return source;
  let from = bodyStart(source);
  for (const offset of taskMarkers(source)) {
    if (!/[ \t]/.test(source[offset + 3] ?? "")) continue;
    const end = offset + 4;
    result += source.slice(from, end) + `<span data-task-key="${key}" data-task-start="${offset}"></span>`;
    from = end;
  }
  return result + source.slice(from);
}

type TaskBinding = { source: string; note: string; offset: number };
export const taskBindings = new WeakMap<HTMLInputElement, TaskBinding>();

export function bindTasks(container: HTMLElement, key: string, source: string, note?: string) {
  for (const box of container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')) {
    box.disabled = true;
    taskBindings.delete(box);
  }
  if (!key || !note) return;
  for (const tag of container.querySelectorAll<HTMLElement>(`span[data-task-key="${key}"]`)) {
    const box = tag.previousElementSibling;
    const offset = Number(tag.dataset.taskStart);
    tag.remove();
    if (!(box instanceof HTMLInputElement) || box.type !== "checkbox" || !box.closest("li")) continue;
    box.disabled = false;
    box.checked = source[offset + 1] !== " ";
    box.setAttribute("aria-label", box.closest("li")?.textContent?.trim().split("\n")[0] || source.slice(offset, offset + 3));
    taskBindings.set(box, { source, note, offset });
  }
}

type ListEdit = { from: number; to: number; insert: string; start: number; end: number };
const prefix = /^((?:[ \t]*>[ \t]?)*)([ \t]*)([-+*]|\d{1,9}[.)])([ \t]+)(\[[ xX]\][ \t]+)?(.*)$/;

export function listEdit(source: string, start: number, end: number, key: string, shift: boolean): ListEdit | null {
  if (key !== "Tab" && (key !== "Enter" || shift || start !== end)) return null;
  const from = source.lastIndexOf("\n", start - 1) + 1;
  const stop = end > start && source[end - 1] === "\n" ? end - 1 : end;
  let to = source.indexOf("\n", stop);
  if (to < 0) to = source.length;
  const header = bodyStart(source);
  if (from < header || markdownBodyOffset(source) === null) return null;
  const lines = source.slice(from, to).split("\n");
  const parts = lines.map(line => line.match(prefix));
  if (parts.some(p => !p)) return null;
  const tree = syntax.parse(source.slice(header));
  let pos = from;
  for (const [i, line] of lines.entries()) {
    const match = parts[i]!;
    const mark = pos + match[1]!.length + match[2]!.length - header;
    if (tree.resolveInner(mark, 1).name !== "ListMark") return null;
    pos += line.length + 1;
  }
  const [, quote = "", indent = "", bullet = "", gap = "", task, text = ""] = parts[0]!;
  if (key === "Tab") {
    let width = 2;
    let previousStart = Math.max(header, from - 1);
    for (const previous of source.slice(header, previousStart).split("\n").reverse()) {
      previousStart -= previous.length;
      const parent = previous.match(prefix);
      if (!parent || parent[1] !== quote) break;
      const mark = previousStart + quote.length + parent[2]!.length - header;
      if (tree.resolveInner(mark, 1).name !== "ListMark") break;
      previousStart--;
      const depth = parent[2]!.length;
      if (shift ? depth >= indent.length : depth > indent.length) continue;
      width = shift ? indent.length - depth : parent[3]!.length + parent[4]!.length;
      break;
    }
    const replacements = lines.map((line, i) => {
      const quote = parts[i]![1]!;
      const rest = line.slice(quote.length);
      const remove = Math.min(parts[i]![2]!.length, width);
      return quote + (shift ? rest.slice(remove) : " ".repeat(width) + rest);
    });
    const insert = replacements.join("\n");
    if (insert === source.slice(from, to)) return null;
    // A first item can't be nested under a nonexistent parent. Do not
    // indent it far enough to silently turn a list into example code.
    const changed = syntax.parse(source.slice(header, from) + insert + source.slice(to));
    let cursor = from - header;
    for (const line of replacements) {
      const parts = line.match(prefix)!;
      const mark = cursor + parts[1]!.length + parts[2]!.length;
      if (changed.resolveInner(mark, 1).name !== "ListMark") return null;
      cursor += line.length + 1;
    }
    return { from, to, insert, start: Math.max(from, start + replacements[0]!.length - lines[0]!.length),
      end: Math.max(from, end + insert.length - (to - from)) };
  }
  if (start < from + lines[0]!.length - text.length) return null;
  if (!text.trim()) {
    const caret = from + quote.length;
    return { from: caret, to, insert: "", start: caret, end: caret };
  }
  const next = bullet.replace(/^\d+/, n => String(Number(n) + 1));
  const insert = "\n" + quote + indent + next + gap + (task ? "[ ] " : "");
  return { from: start, to: end, insert, start: start + insert.length, end: start + insert.length };
}

export function applyListKey(event: import("react").KeyboardEvent<HTMLTextAreaElement>) {
  if (event.defaultPrevented || event.nativeEvent.isComposing || event.ctrlKey || event.metaKey || event.altKey) return false;
  const el = event.currentTarget;
  if (el.readOnly || el.disabled) return false;
  const edit = listEdit(el.value, el.selectionStart, el.selectionEnd, event.key, event.shiftKey);
  if (!edit) return false;
  event.preventDefault();
  el.setSelectionRange(edit.from, edit.to);
  // Native text insertion preserves the system undo stack where supported.
  if (!document.execCommand?.(edit.insert ? "insertText" : "delete", false, edit.insert)) {
    el.setRangeText(edit.insert, edit.from, edit.to);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
  el.setSelectionRange(edit.start, edit.end);
  return true;
}
