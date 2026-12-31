import { test, expect } from "@playwright/test";
import { dailyNote, localDay, stepDay, passage, extractedNote, retainHistory, revisionDiff } from "../../shared/lib/writingTools";

test("daily uses local time and walks calendar boundaries without UTC conversion", () => {
  expect(localDay(new Date(2026, 0, 1, 0, 2))).toBe("2026-01-01");
  expect(stepDay("2026-01-01", -1)).toBe("2025-12-31");
  const template = "{{yesterday}} {{date}} {{tomorrow}}";
  expect(dailyNote("2024-02-29", {folder: "Notes/Days", template})).toEqual({
    path: "Notes/Days/2024-02-29.md", content: "2024-02-28 2024-02-29 2024-03-01",
  });
  for (const folder of ["..", ".git", "/root", "temp/target", "A\\B", "d:/external", "x//y", "notes/.jtype"]) {
    expect(dailyNote("2024-02-29", {folder, template})).toBeUndefined();
  }
  expect(dailyNote("2025-02-29", {folder: "", template})).toBeUndefined();
});

test("extract a CRLF paragraph into an existing board with stable reciprocal links", () => {
  const before = "---\r\ntitle: sample\r\n---\r\n# Interview\r\n日本語\nsample\r\nAfter";
  const text = before.replace(/\r\n/g, "\n");
  expect(passage("A.md", before, 4, 8)).toBeUndefined();
  const p = passage("Meet/A.md", before, text.indexOf("日本"), text.indexOf("After"))!;
  const extracted = extractedNote(p, "Record", {path: "Blue.board", config: '{"id":"a1","columns":[{"key":"start","name":"Start"}]}'})!;
  expect(extracted.content).toContain("board: a1\nstatus: start");
  expect(extracted.content).toContain("日本語\nsample\r\n");
  expect(extracted.content).toContain("[[/Meet/A.md#Interview]]");
  expect(extracted.after).toBe(before.replace("日本語\nsample", "[[/Blue/Record.md|Record]]"));
  expect(extractedNote(p, "Meet/A.md")).toBeUndefined();
  expect(extractedNote(p, "../neighbor")).toBeUndefined();
});

test("history discards duplicates and bounds both count and size", () => {
  const item = (n: number) => ({id:String(n), createdAt: String(n), content:String(n)});
  const rows = retainHistory(Array.from({length:24}, (_, i) => item(i)), item(5));
  expect(rows).toHaveLength(20);
  expect(rows.filter(row => row.id === "5")).toHaveLength(1);
  expect(retainHistory(rows, {...item(8), content:"a".repeat(2097153)})).toEqual([]);
  expect(revisionDiff("A\nB\nC", "A\nD\nC")).toEqual({ line:2, removed:["B"], added:["D"] });
});

test("preserve the YAML closing newline", () => {
  for (const eol of ["\n", "\r\n"]) {
    const text = "---\ntitle: Trip\n---\nSome text\ntrailing";
    const raw = text.split("\n").join(eol);
    expect(passage("A.md", raw, text.indexOf("Some") - 1, text.indexOf("trailing"))).toBeUndefined();
    expect(passage("A.md", raw, text.indexOf("Some"), text.indexOf("trailing"))).toBeTruthy();
  }
});

test("moved passages keep the original sibling and reject partial links", () => {
  const text = "[规格](Spec.md)";
  const selection = passage("Projects/A.md", text, 0, text.length)!;
  const paths = ["Projects/A.md", "Spec.md", "Projects/Spec.md"];
  expect(extractedNote(selection, "B", undefined, paths)?.content).toContain("[规格](/Projects/Spec.md)");
  expect(extractedNote({...selection, from:2}, "B", undefined, paths)).toBeUndefined();
});
