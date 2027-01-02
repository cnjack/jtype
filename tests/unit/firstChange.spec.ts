import { expect, test } from "@playwright/test";
import { firstChange } from "../../shared/lib/firstChange";

test("the first differing line distinguishes empty content, newlines and insertions", () => {
  expect(firstChange("same", "same")).toBeNull();
  expect(firstChange("", "first")).toMatchObject({ line: 1, prefix: "", saved: null, edits: "first" });
  expect(firstChange("A\nB\nC", "A\n\nB\nC")).toMatchObject({ line: 2, saved: "B", edits: "↵ LF" });
  expect(firstChange("A\r\nB\r\nC", "A\r\nB\r\n")).toMatchObject({ line: 3, prefix: "", saved: "C", edits: null });
  expect(firstChange("A\r\nB", "A\nB")).toMatchObject({ line: 1, prefix: "A", saved: "↵ CRLF", edits: "↵ LF" });
  expect(firstChange("A\r\n", "A\r")).toMatchObject({ line: 1, saved: "↵ CRLF", edits: "↵ CR" });
  expect(firstChange("A\rB", "A\rC")).toMatchObject({ line: 2, saved: "B", edits: "C" });
});

test("large lines expose the changed characters without splitting surrogate pairs", () => {
  const prefix = "无变化\n".repeat(85) + "x".repeat(100_000) + "🍊" + "y".repeat(31);
  const diff = firstChange(prefix + "😀" + "x".repeat(77) + "🌲!", prefix + "😁");
  expect(diff).toMatchObject({ line: 86, prefix: "…🍊" + "y".repeat(31), saved: "😀" + "x".repeat(77) + "…", edits: "😁" });
});
