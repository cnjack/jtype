import { expect, test } from "@playwright/test";
import { editorSource, listEdit, taskMarkers, toggleTask } from "../../shared/lib/markdownTasks";

test("task offsets survive CRLF, repeated labels, nesting and fenced examples", () => {
  const text = "---\r\n- [ ] sample\r\n---\r\n- [ ] repeat\r\n  - [X] repeat\r\n\r\n```\r\n- [ ] literal\r\n```";
  const markers = taskMarkers(text);
  expect(markers).toHaveLength(2);
  expect(toggleTask(text, markers[1])).toBe(text.replace("[X]", "[ ]"));
  expect(toggleTask(text, markers[0])).toBe(text.replace("[ ] repeat", "[x] repeat"));
  expect(toggleTask(text, 0)).toBeNull();
});

test("list continuation, numbered tasks, quotes, exits, selections and literal exclusions", () => {
  const enter = (s: string) => listEdit(s, s.length, s.length, "Enter", false);
  expect(enter("- [x] ready")?.insert).toBe("\n- [ ] ");
  expect(enter("> 9. [x] ready")?.insert).toBe("\n> 10. [ ] ");
  expect(enter("- [ ] ")).toMatchObject({ from: 0, to: 6, insert: "" });
  expect(enter("- line\n  - child")?.insert).toBe("\n  - ");
  expect(enter("```md\n- [ ] literal")).toBeNull();
  expect(listEdit("---\n- item\n---\nhello", 10, 10, "Enter", false)).toBeNull();
  expect(listEdit("- a\n- b", 0, 7, "Tab", false)?.insert).toBe("  - a\n  - b");
  expect(listEdit("  - a\n  - b", 2, 11, "Tab", true)?.insert).toBe("- a\n- b");
  expect(listEdit("- a", 3, 3, "Enter", true)).toBeNull();
});

test("protect extended YAML delimiters, CRLF edits and variable-width ordered lists", () => {
  const header = "\uFEFF---  \r\ndescription: |\r\n  - [ ] private\r\n...\r\n";
  expect(taskMarkers(header + "- [ ] public")).toEqual([header.length + 2]);
  expect(taskMarkers("---\n- [ ] unclosed")).toEqual([]);
  expect(listEdit(header, 32, 32, "Tab", false)).toBeNull();
  expect(editorSource("# H\r\n\r\n- [ ] one\r\ntext", "# H\n\n- [ ] one\n- [ ] \ntext"))
    .toBe("# H\r\n\r\n- [ ] one\r\n- [ ] \r\ntext");
  const input = "10. parent\n11. child";
  const tab = (s: string, out = false) => listEdit(s, s.length, s.length, "Tab", out)?.insert;
  expect(tab(input)).toBe("    11. child");
  expect(tab("10. parent\n    11. child", true)).toBe("11. child");
});

test("Tab ignores an ordered list example inside the preceding code block", () => {
  const s = "~~~\n10. fake\n~~~\n\n- [ ] real";
  expect(listEdit(s, s.length, s.length, "Tab", false)?.insert).toBe("  - [ ] real");
  const indented = s.replace("- [ ] real", "  - [ ] real");
  expect(listEdit(indented, indented.length, indented.length, "Tab", false)).toBeNull();
  expect(listEdit(indented, indented.length, indented.length, "Tab", true)?.insert).toBe("- [ ] real");
});
