/** A small window around the first differing character, even on a very long
 * line. Do not split the entire file into lines or alter the full copy. */
export function firstChange(saved: string, edits: string) {
  if (saved === edits) return null;
  let offset = 0, line = 1, start = 0;
  while (offset < saved.length && saved[offset] === edits[offset]) {
    if (saved[offset] === "\n" || (saved[offset] === "\r" && saved[offset + 1] !== "\n" && edits[offset + 1] !== "\n")) {
      line++;
      start = offset + 1;
    }
    offset++;
  }
  // Include a complete surrogate pair and a complete CRLF at the boundary.
  if (offset > start && /[\uD800-\uDBFF\r]/.test(saved.charAt(offset - 1))) offset--;
  let from = Math.max(start, offset - 32);
  if (from > start && /[\uDC00-\uDFFF]/.test(saved.charAt(from))) from--;
  const prefix = (from > start ? "…" : "") + saved.slice(from, offset);
  function excerpt(text: string) {
    if (offset === text.length) return null;
    if (text.startsWith("\r\n", offset)) return "↵ CRLF";
    if (text[offset] === "\n") return "↵ LF";
    if (text[offset] === "\r") return "↵ CR";
    const tail = text.slice(offset, offset + 81).split(/[\r\n]/, 1)[0] ?? "";
    if (tail.length <= 80) return tail;
    return tail.slice(0, /[\uD800-\uDBFF]/.test(tail.charAt(79)) ? 79 : 80) + "…";
  }
  return {
    line, prefix, saved: excerpt(saved), edits: excerpt(edits),
    savedMarker: /[\r\n]/.test(saved.charAt(offset)),
    editsMarker: /[\r\n]/.test(edits.charAt(offset)),
  };
}
