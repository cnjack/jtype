import { markdownBodyOffset } from "./frontmatter";
import { parser } from "@lezer/markdown";
import { isMarkdownPath } from "./fileTypes";

export type NoteLink = {
  target: string;
  wiki: boolean;
  start: number;
  end: number;
  destination: number;
  label?: string;
};

const extension = /\.(?:md|markdown|mdown|mkd)$/i;
const folder = (path: string) => path.split("/").slice(0, -1);
const leaf = (path: string) => path.split("/").pop() ?? "";
const decode = (value: string) => {
  try { return decodeURIComponent(value); } catch { return value; }
};

export function keepNoteExtension(from: string, to: string) {
  const suffix = from.match(extension)?.[0];
  return suffix && !isMarkdownPath(to) ? to + suffix : to;
}

/** Use syntax-tree source ranges. Editing a destination must not reserialize
 * its label, Markdown, CRLF endings or YAML. Offsets are UTF-16 throughout. */
export function noteLinks(source: string): NoteLink[] {
  if (!source.includes("[") || !source.includes("]")) return [];
  const links: NoteLink[] = [];
  const base = markdownBodyOffset(source);
  if (base === null) return [];
  const markdown = source.slice(base);
  let next = 0;
  const wikiUntil = (limit: number) => {
    for (const match of markdown.slice(next, limit).matchAll(/\[\[([^\]|\r\n]+)(?:\|([^\]\r\n]+))?\]\]/g)) {
      const target = match[1]!.trim();
      if (!target) continue;
      const start = base + next + match.index!;
      links.push({ target, wiki: true, start, end: start + match[0].length,
        destination: start + 2 + match[1]!.length - match[1]!.trimStart().length, label: match[2] });
    }
  };
  // CommonMark treats inline raw HTML as a pair of independent tags. Keep
  // their literal contents protected as well, including nested code tags.
  const literalTags: string[] = [];
  parser.parse(markdown).iterate({
    enter({ name, from, to, node }) {
      if (name === "HTMLTag") {
        if (!literalTags.length) wikiUntil(from);
        const tag = /^<(\/?)(code|pre|script|style|textarea|kbd|samp)\b/i.exec(markdown.slice(from, to));
        if (tag) {
          const key = tag[2]!.toLowerCase();
          if (!tag[1] && !markdown.slice(from, to).endsWith("/>")) literalTags.push(key);
          else if (literalTags[literalTags.length - 1] === key) literalTags.pop();
        }
        next = to;
        return false;
      }
      if (literalTags.length) return;
      if (["CodeBlock", "FencedCode", "InlineCode", "HTMLBlock", "CommentBlock",
        "Comment", "Escape", "Image", "LinkReference", "Autolink"].includes(name)) {
        wikiUntil(from);
        next = to;
        return false;
      }
      if (name !== "Link") return;
      const url = node.getChild("URL");
      if (!url) return;
      wikiUntil(from);
      const angle = markdown[url.from] === "<" ? 1 : 0;
      const target = markdown.slice(url.from + angle, url.to - angle);
      if (target) links.push({ target, wiki: false, start: base + from, end: base + to,
        destination: base + url.from + angle });
      next = to;
      return false;
    },
  });
  if (!literalTags.length) wikiUntil(markdown.length);
  return links;
}

function normalized(parts: string[]) {
  const out: string[] = [];
  for (const part of parts) {
    if (part === "..") { if (!out.length) return null; out.pop(); }
    else if (part && part !== ".") out.push(part);
  }
  return out.join("/");
}

export function linkParts(target: string) {
  const [path = "", ...rest] = target.split("#");
  return { path: decode(path), fragment: decode(rest.join("#")) };
}

export function matchNotePaths(target: string, source: string, paths: string[], wiki = true): string[] {
  const { path } = linkParts(target);
  if (!path) return target.startsWith("#") ? [source] : [];
  if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(path)) return [];
  // Renames receive a Markdown-only file list. An explicit PDF must not
  // become a reference to an unrelated note such as Guide.pdf.md.
  const omitExtension = wiki && !extension.test(path) && !/\.pdf$/i.test(path);
  const named = (p: string) => p === path || (omitExtension && p.replace(extension, "") === path);
  const at = (p: string | null) => {
    if (!p) return [];
    if (paths.includes(p)) return [p];
    return omitExtension ? paths.filter(file => file.replace(extension, "") === p) : [];
  };
  if (path.startsWith("/") || (wiki && path.includes("/") && !path.startsWith("."))) return at(normalized(path.split("/")));
  const local = at(normalized([...folder(source), ...path.split("/")]));
  if (local.length || !wiki || path.includes("/")) return local;
  const exact = paths.filter(p => leaf(p) === path);
  return exact.length ? exact : paths.filter(p => named(leaf(p)));
}

function relative(source: string, dest: string) {
  const left = folder(source);
  const right = dest.split("/");
  while (left.length && left[0] === right[0]) { left.shift(); right.shift(); }
  return [...left.map(() => ".."), ...right].join("/");
}

export function rewriteNoteLinks(body: string, source: string, from: string, to: string, paths: string[]) {
  const nextPaths = paths.map(p => p === from ? to : p);
  const newSource = source === from ? to : source;
  let count = 0;
  let content = body;
  for (const link of noteLinks(body).reverse()) {
    const rawPath = link.target.split("#")[0];
    if (!rawPath) continue;
    const hits = matchNotePaths(link.target, source, paths, link.wiki);
    if (hits.length !== 1) continue;
    const dest = hits[0] === from ? to : hits[0]!;
    const existing = matchNotePaths(link.target, newSource, nextPaths, link.wiki);
    if (existing.length === 1 && existing[0] === dest) continue;
    const decoded = decode(rawPath);
    const short = link.wiki && !decoded.includes("/");
    let next = decoded.startsWith("/") ? "/" + dest
      : link.wiki && !decoded.startsWith(".") ? dest : relative(newSource, dest);
    if (short) {
      const candidates = matchNotePaths(leaf(dest), newSource, nextPaths);
      if (candidates.length === 1 && candidates[0] === dest) next = leaf(dest);
      else if (!dest.includes("/")) next = "/" + dest;
    }
    if (link.wiki && !extension.test(decoded)) next = next.replace(extension, "");
    if (decoded.startsWith("./") && !next.startsWith(".")) next = "./" + next;
    if (!link.wiki || /%[\da-f]{2}/i.test(rawPath)) {
      next = next.split("/").map(s => encodeURIComponent(s).replace(/\(/g, "%28").replace(/\)/g, "%29")).join("/");
    } else next = next.replace(/%/g, "%25").replace(/#/g, "%23").replace(/\|/g, "%7C").replace(/\]/g, "%5D");
    if (link.wiki) {
      const resolved = matchNotePaths(next, newSource, nextPaths);
      if (resolved.length !== 1 || resolved[0] !== dest) {
        next = "/" + dest.split("/").map(encodeURIComponent).join("/");
      }
    }
    const start = link.destination;
    content = content.slice(0, start) + next + content.slice(start + rawPath.length);
    count++;
  }
  return { content, count };
}

export function revealHeading(container: HTMLElement, fragment: string) {
  if (!fragment) return;
  const key = (text: string) => text.trim().toLowerCase().replace(/[\s-]+/g, "-");
  const heading = Array.from(container.querySelectorAll("h1,h2,h3,h4,h5,h6"))
    .find(h => key(h.textContent ?? "") === key(fragment));
  if (!heading) return;
  heading.scrollIntoView({ block: "start" });
  container.dispatchEvent(new Event("jtype:heading-jump"));
}
