import { isMap, isScalar, parseDocument } from "yaml";

export const basicProperties = ["title", "description", "tags", "slug"] as const;
export const advancedProperties = ["createdAt", "updatedAt"] as const;
const properties = [...basicProperties, ...advancedProperties];
export type NoteProperty = typeof properties[number];
type Field = { text: string; range?: [number, number]; locked?: boolean };
type Header = {
  fields: Partial<Record<NoteProperty, Field>>;
  insert: number;
  newline: string;
  hasHeader: boolean;
  indent: string;
};

function literal(value: string) {
  // Plain strings keep the common case readable. Quote ambiguous YAML types,
  // punctuation, multiline text and leading/trailing whitespace.
  return /^[\p{L}][\p{L}\p{N} _./-]*$/u.test(value) && value.trim() === value &&
    !/^(?:null|true|false|yes|no|on|off)$/i.test(value) ? value : JSON.stringify(value);
}

/** Preserve bytes outside one value, including the frontmatter delimiters. */
export function inspectProperties(content: string): Header | null {
  const bom = content.startsWith("\uFEFF") ? 1 : 0;
  const start = /^---[ \t]*(\r?\n)/.exec(content.slice(bom));
  const newline = content.includes("\r\n") ? "\r\n" : "\n";
  const fields: Header["fields"] = {};
  if (!start) return { fields, insert: bom, newline, hasHeader: false, indent: "" };
  const offset = bom + start[0].length;
  const end = /^---[ \t]*(?=\r?$)/m.exec(content.slice(offset));
  if (!end) return null;
  const insert = offset + end.index;
  const source = content.slice(offset, insert);
  try {
    const doc = parseDocument(source, { schema: "failsafe", prettyErrors: false });
    const map = doc.contents;
    if (doc.errors.length || (map && (!isMap(map) || map.flow))) return null;
    let indent = "";
    if (isMap(map)) {
      const first = map.range?.[0] ?? 0;
      indent = source.slice(source.lastIndexOf("\n", first - 1) + 1, first);
      if (!/^ *$/.test(indent)) return null;
      for (const { key, value } of map.items) {
        if (!isScalar(key) || typeof key.value !== "string") return null;
        const name = properties.find(prop => prop === key.value);
        if (!name) continue;
        if (!isScalar(value) || !value.range || value.anchor || value.tag ||
            value.type === "BLOCK_FOLDED" || value.type === "BLOCK_LITERAL" ||
            /[\r\n]/.test(source.slice(value.range[0], value.range[1]))) {
          fields[name] = { text: "", locked: true };
          continue;
        }
        const [from, to] = value.range;
        fields[name] = { text: String(value.value ?? ""), range: [offset + from, offset + to] };
      }
    }
    return { fields, insert, newline: start[1]!, hasHeader: true, indent };
  } catch {
    return null;
  }
}

export function setProperty(content: string, name: NoteProperty, value: string): string {
  const header = inspectProperties(content);
  if (!header || !properties.includes(name)) return content;
  const { fields, insert, newline, hasHeader } = header;
  const field = fields[name];
  if (field?.locked || (field?.text ?? "") === value) return content;
  const text = literal(value);
  let next: string;
  if (field?.range) {
    const [from, to] = field.range;
    const space = content[from - 1] === ":" ? " " : "";
    next = content.slice(0, from) + space + text + (content[to] === "#" ? " " : "") + content.slice(to);
  } else {
    const line = header.indent + name + ": " + text + newline;
    const patch = hasHeader ? line : ["---", line + "---", "", ""].join(newline);
    next = content.slice(0, insert) + patch + content.slice(insert);
  }
  // A syntactically exotic key must never leave an invalid document on disk.
  return inspectProperties(next)?.fields[name]?.text === value ? next : content;
}
