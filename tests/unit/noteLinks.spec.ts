import { expect, test } from "@playwright/test";
import { keepNoteExtension, matchNotePaths, noteLinks, rewriteNoteLinks } from "../../shared/lib/noteLinks";

const refs = ["[[Ledger]]", "[[Ledger.md]]", "[[Ledger|账本]]", "[[Ledger#Batches]]", "[费用](Ledger.md)"];
test("rename touches all five references and leaves code and frontmatter byte-identical", () => {
  const sample = refs.join("\r\n");
  const prefix = "---\r\nexample: '[[Ledger]]'\r\n---\r\n";
  const suffix = "\r\n`[[Ledger.md]]`\r\n```md\r\n" + sample + "\r\n```\r\n<!-- [[Ledger]] -->";
  expect(rewriteNoteLinks(prefix + sample + suffix, "Links.md", "Ledger.md", "Finance.md", ["Links.md", "Ledger.md"]))
    .toEqual({ count: 5, content: prefix + sample.replaceAll("Ledger", "Finance") + suffix });
  expect(keepNoteExtension("Ledger.md", "Finance")).toBe("Finance.md");
  expect(keepNoteExtension("X.mdown", "Y.md")).toBe("Y.md");
});

test("distinguishes sibling paths, explicit paths, ambiguous short names, escaped examples and external URLs", () => {
  const files = ["a/Checklist.md", "b/Checklist.md", "a/Plan.md", "Intro.md"];
  expect(matchNotePaths("Checklist", "a/Plan.md", files)).toEqual(["a/Checklist.md"]);
  expect(matchNotePaths("Checklist", "Intro.md", files)).toHaveLength(2);
  expect(matchNotePaths("b/Checklist#Q", "a/Plan.md", files)).toEqual(["b/Checklist.md"]);
  expect(matchNotePaths("../b/Checklist.md", "a/Plan.md", files, false)).toEqual(["b/Checklist.md"]);
  const sample = "[[Checklist]] [a](https://a/Checklist.md) \\[[a/Checklist]]";
  expect(rewriteNoteLinks(sample, "Intro.md", files[0], "a/Review.md", files).count).toBe(0);
  expect(noteLinks("~~~\n[[Checklist]]\n~~~\n``[[never]]``")).toHaveLength(0);
});

test("retains alias, percent encoding, fragments and relative paths", () => {
  const before = "[[Rename Target|正文]] [link](../Rename%20Target.md#title) [[Rename Target#Notes]]";
  const after = "[[Field Visit|正文]] [link](../Field%20Visit.md#title) [[Field Visit#Notes]]";
  expect(rewriteNoteLinks(before, "a/Source.md", "Rename Target.md", "Field Visit.md", ["Rename Target.md"]).content).toBe(after);
  expect(rewriteNoteLinks("[link](Other.md)", "Old.md", "Old.md", "Dir/New.md", ["Old.md","Other.md"]).content).toBe("[link](../Other.md)");
});

test("protects multi-line code examples inside lists, HTML and blockquotes", () => {
  for (const text of ["- ```md\n  [[Ledger]]\n  ```", "`line\n[[Ledger]]\nend`", "<code>[[Ledger]]</code>", ">     [[Ledger]]", "<pre>\n[[Ledger]]\n</pre>"]) {
    expect(noteLinks(text), text).toHaveLength(0);
  }
});

test("renaming cannot steal existing short links", () => {
  const result = rewriteNoteLinks("[[Finance]] and [[X]]", "Links.md", "X.md", "Finance.md", ["X.md", "A/Finance.md", "Links.md"]);
  expect(result.content).toBe("[[A/Finance]] and [[Finance]]");
});

test("uses CommonMark's code boundaries, even around other backticks or list markers", () => {
  for (const text of ["```md\n- ```\n[[Ledger]]\n```", "Example ```line\n[[Ledger]]\nend```",
    "``x ``` [[Ledger]] x``", "<code>[[Ledger]]</code>", "prefix <!-- [[Ledger]] -->",
    "    [[Ledger]]", "~~~md\r\n[[Ledger]]\r\n~~~"]) {
    expect(noteLinks(text), text).toHaveLength(0);
  }
  const example = "<code>[[Ledger]]</code> [[Ledger]]\r\n[ref](<Ledger.md> \"Title\")";
  expect(rewriteNoteLinks(example, "Links.md", "Ledger.md", "Finance.md", ["Links.md", "Ledger.md"]))
    .toEqual({ count: 2, content: "<code>[[Ledger]]</code> [[Finance]]\r\n[ref](<Finance.md> \"Title\")" });
});
