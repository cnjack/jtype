import { expect, test } from "@playwright/test";
import { inspectProperties, setProperty } from "../../shared/lib/noteProperties";

for (const newline of ["\n", "\r\n"]) {
  test("only the edited scalar changes, including comments and nested fields " + JSON.stringify(newline), () => {
    const doc = ["---", "# comment", "title: old # inline", "tags:", "  - first", "  - next", "extra:",
      "  title: nested", "aliases: [a, b]", "hidden: |", "  ---", "---", "", "    code", "---", ""].join(newline);
    expect(setProperty(doc, "title", "New title")).toBe(doc.replace("old", "New title"));
    expect(setProperty(doc, "tags", "oops")).toBe(doc);
    expect(setProperty(doc, "slug", "home")).toBe(doc.replace("  ---" + newline + "---", "  ---" + newline + "slug: home" + newline + "---"));
    expect(setProperty(doc, "description", "")).toBe(doc);
  });
}
test("no header, BOM, empty header and empty value can be edited", () => {
  for (const doc of ["    code", "\ufeff# Title", "---\n---\n\n# Title", "---\ntitle:\n---\n# Title", "---\ntitle: # note\n---\n# Title"]) {
    const next = setProperty(doc, "title", 'a: b # note\n"quote"');
    expect(inspectProperties(next)?.fields.title?.text).toBe('a: b # note\n"quote"');
    expect(next.endsWith(doc.split("\n").pop()!.replace("\ufeff", ""))).toBe(true);
    expect(setProperty(next, "title", "")).toContain('title: ""');
  }
});
test("declines malformed YAML, duplicate keys, aliases and complex values", () => {
  for (const src of ["title: [broken", "title: a\ntitle: b", "title: |\n  text", "title: &t a\nname: *t", "name: &t value\ntitle: *t", "title: {a: b}"]) {
    const doc = "---\n" + src + "\n---\nbody";
    expect(setProperty(doc, "title", "change")).toBe(doc);
  }
  expect(inspectProperties("---\ntitle: x\n---no\n")).toBeNull();
});

test("matches root indentation and reads the actual title without comments", () => {
  const source = "---\n  owner: Lin\n  extra:\n    title: nested\n---\nBody";
  const next = setProperty(source, "title", "Spring");
  expect(next).toContain("    title: nested\n  title: Spring\n");
  const withComment = setProperty("---\ntitle: old # keep\nextra:\n  title: nested\n---\nBody", "title", 'a "quote"');
  expect(inspectProperties(withComment)?.fields.title?.text).toBe('a "quote"');
  expect(withComment).toContain(" # keep\nextra:");
});
