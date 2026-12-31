import { test, expect } from "@playwright/test";
import { buildGraph, neighborhood, wikiChoices, wikiInput, nodeName, pdfPage } from "../../shared/lib/relations";
import { indexNote } from "../../shared/lib/vaultSearch";
import { matchNotePaths, rewriteNoteLinks } from "../../shared/lib/noteLinks";

const files = [
  ["Atlas/Check.md", "# Atlas"],
  ["Phoenix/Check.md", "# Flight\n\n[[../Result]] #research"],
  ["Phoenix/Interview.md", "# Interview\n\n[[Check|sibling]]\n\n[guide](../Guide.pdf#page=2)\n\n`[[Note]]`"],
  ["Result.md", "---\naliases: [归档]\n---\n# 结论\n\n## 第九节"],
  ["Other.md", "# Another\n\n[[Check]] #research"],
].map(([relativePath, content]) => indexNote({ relativePath, content }));

test("backlinks identify actual source spans and graph traversal respects depth, ambiguity and tags", async () => {
  const graph = (await buildGraph(files, ["Guide.pdf"], () => false))!;
  const root = "Phoenix/Interview.md";
  expect(graph.edges.map(e => [e.from, e.to])).toEqual([
    ["Phoenix/Check.md", "Result.md"], [root, "Phoenix/Check.md"], [root, "Guide.pdf"],
  ]);
  const first = neighborhood(graph, root, 1, false);
  expect(first.paths).toEqual([root, "Phoenix/Check.md", "Guide.pdf"]);
  expect(first.edges[0].hit?.match).toBe("[[Check|sibling]]");
  expect(first.edges[0].hit?.line).toBe(3);
  expect(neighborhood(graph, root, 2, false).paths).toContain("Result.md");
  expect(neighborhood(graph, root, 3, true).paths.map(nodeName)).toContain("#research");
  expect(neighborhood(graph, root, 3, true).paths).toContain("Other.md");
  expect(neighborhood(graph, "Other.md", 1, false).edges).toHaveLength(0);
  expect(neighborhood(graph, root, 0, false).paths).toHaveLength(6);
  expect(await buildGraph(files, [], () => true)).toBeUndefined();
});

test("completion preserves aliases, excludes examples and generates unambiguous root and PDF links", () => {
  const choose = (text: string, pos = text.length) => wikiChoices(wikiInput(text, pos)!, "Phoenix/Interview.md", files, ["Guide.pdf"]);
  expect(choose("[[归档")[0].insert).toBe("[[/Result.md]]");
  expect(choose("[[Result#第|go]]", "[[Result#第".length)[0].insert).toBe("[[/Result.md#第九节|go]]");
  expect(choose("[[Guide#2")[0].insert).toBe("[[/Guide.pdf#page=2]]");
  expect(pdfPage("page=2")).toBe(2);
  expect(pdfPage("0")).toBe(1);
  expect(matchNotePaths("/Result.md", "Phoenix/Interview.md", ["Result.md", "Phoenix/Result.md"])).toEqual(["Result.md"]);
  expect(wikiInput("```\n[[", 6)).toBeUndefined();
  expect(wikiInput("---\nx: [[", 9)).toBeUndefined();
  expect(wikiInput("`[[`", 3)).toBeUndefined();
});

test("a matching sibling precedes partial names, with formatted headings normalized", () => {
  const folders = Array.from({ length: 45 }, (_, i) => indexNote({ relativePath: "B/Guide-" + i + ".md", content: "..." }));
  folders.unshift(indexNote({ relativePath: "A/Guide.md", content: "# Different" }));
  folders.push(indexNote({ relativePath: "Z/Guide.md", content: "## **Section** `nine`" }));
  const choices = (s: string) => wikiChoices(wikiInput(s, s.length)!, "Z/Trip.md", folders, ["Guide.pdf"]);
  expect(choices("[[Guide")[0].path).toBe("Z/Guide.md");
  expect(choices("[[Guide#")[0].insert).toBe("[[Z/Guide.md#Section nine]]");
});

test("explicit paths select dot folders and PDFs even with a name collision", () => {
  const hidden = indexNote({ relativePath: ".notes/X.md", content: "## Body" });
  expect(wikiChoices(wikiInput("[[X", 3)!, "Trip/Note.md", [hidden], [])[0].insert).toBe("[[/.notes/X.md]]");
  expect(matchNotePaths("/Guide.pdf", "Trip.md", ["Guide.pdf", "Guide.pdf.md"])).toEqual(["Guide.pdf"]);
});

test("root and relative heading picks do not offer a different directory", () => {
  const list = ["B.md", "Trip/B.md"].map(relativePath => indexNote({ relativePath, content: "# B" }));
  for (const [term, path] of [["/B.md#", "B.md"], ["../B#", "B.md"], ["./B#", "Trip/B.md"]]) {
    const input = wikiInput("[[" + term, term.length + 2)!;
    expect(wikiChoices(input, "Trip/Note.md", list, []).map(row => row.path)).toEqual([path]);
  }
});

test("renaming Guide.pdf.md leaves the actual Guide.pdf target and its page untouched", () => {
  const input = "[[/Guide.pdf#page=2]] [[Guide.pdf|PDF]] [p](Guide.pdf#page=2) [[Guide.pdf.md]]";
  expect(rewriteNoteLinks(input, "Trip.md", "Guide.pdf.md", "Manual.md", ["Trip.md", "Guide.pdf.md"])).toEqual({
    count: 1, content: input.replace("[[Guide.pdf.md]]", "[[Manual.md]]"),
  });
  expect(matchNotePaths("/Guide.pdf", "Trip.md", ["Guide.pdf.md"])).toEqual([]);
});
