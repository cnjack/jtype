import { expect, test } from "@playwright/test";
import { noteNames, quickName, quickResults } from "../../shared/lib/quickOpen";

const files = ["A/Guide.md", "B/Guide.md", "A/Guide.pdf", "Guide.md", "Field.board"].map(relativePath => ({ id: relativePath, relativePath }));
const names = noteNames([
  { relativePath: files[0].id, content: "---\r\naliases: [春季发布, Spring]\r\ntitle: 旅行\r\n---\r\n# 文档" },
  { relativePath: files[1].id, content: "---\nalias: Release\n---\n# Setup" },
  { relativePath: files[3].id, content: "---\ninvalid: [a\n---\n" },
]);
const matches = (query: string) => quickResults(files, names, query, ["missing", files[1].id]);
test("path and alias lookup respects duplicate filenames, folders and recent scope", () => {
  expect(matches("").items[0]).toBe(files[1]);
  expect(matches("Guide.md").items.slice(0, 3)).toEqual([files[3], files[1], files[0]]);
  expect(matches("Guide").create).toBeNull();
  for (const query of ["旅行", "SPRING", "春季发布", "a/GUIDE.md"]) expect(matches(query).items[0]).toBe(files[0]);
  expect(noteNames([{ relativePath: "a.md", content: "# 财务会议" }]).get("a.md")).toEqual(["财务会议"]);
  expect(matches("Release").items[0]).toBe(files[1]);
  expect(matches("folder:b").items).toEqual([files[1]]);
  expect(matches("Guide.pdf").items[0]).toBe(files[2]);
  expect(matches("Field.board").items).toEqual([files[4]]);
});

test("quick creation never appends a second extension, traverses parent paths or converts PDFs", () => {
  for (const item of ["", "a//b", "../Guide", "a/../file", "/root", "a/.git/foo", "A/guide.PDF", "x.board", "folder:A"])
    expect(quickName(item)).toBeNull();
  for (const suffix of [".md", ".MD", ".markdown", ".mkd", ".mdown"]) expect(quickName("Receipt" + suffix)).toBe("Receipt" + suffix);
  expect(quickName("Notes/中文")).toBe("Notes/中文.md");
});
