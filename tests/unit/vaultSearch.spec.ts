import { test, expect } from "@playwright/test";
import { headingQuery, indexNote, parseSearch, searchNotes, viewsKey } from "../../shared/lib/vaultSearch";

const first = indexNote({
  relativePath: 'Field "Notes"/7.md',
  content: "---\r\nowner: Lin\r\ntags: [research/field, 春天]\r\n---\r\n## 雨燕回声\r\n- [ ] 再访 雨燕回声 #计划\r\n- [x] 跳过\r\n\n`#忽略`\n```\n- [ ] #ignored\n```",
});
const second = indexNote({ relativePath: "Home/7.md", content: "# 家\n🚲 雨燕回声 [a+b] #research/field" });
const notes = [first, second];
const search = (query: string) => searchNotes(notes, query, "lines").results;

test("literal line results retain CRLF-normalized offsets, Unicode, paths, tags and open tasks", () => {
  expect(search("雨燕回声").map(hit => hit.line)).toEqual([5, 6, 2]);
  for (const hit of search("雨燕回声")) expect(hit.note.content.slice(hit.offset, hit.offset + hit.length)).toBe("雨燕回声");
  expect(search('path:"Home/" [a+b]')).toHaveLength(1);
  expect(search("tag:#research/field")).toHaveLength(2);
  expect(search('[owner:lin] tag:#春天 task-todo:"雨燕回声"').map(v => v.line)).toEqual([6]);
  expect(search('task-todo:""')).toHaveLength(1);
  for (const tag of ["#ignored", "#忽略"]) expect(search("tag:" + tag)).toEqual([]);
  expect(search("tag:#计划")).toHaveLength(1);
  expect(search("雨燕")[0].heading).toBe("雨燕回声");
  expect(search(headingQuery(first.relativePath, "雨燕回声")).map(r => r.line)).toEqual([5]);
  expect(parseSearch('path:"Field Notes" [owner:]').path).toBe("field notes");
});

test("projections are per note, source-independent and bounded even on long notes", () => {
  const before = first.content;
  expect(searchNotes(notes, "雨燕回声", "table").count).toBe(2);
  expect(searchNotes(notes, "[owner:Lin]", "cards").results.map(r => r.note)).toEqual([first]);
  expect(searchNotes(notes, "", "cards").count).toBe(2);
  const many = searchNotes([{ ...first, lines: Array(5000).fill("find") }], "find", "lines", 30);
  expect(many.count).toBe(5000);
  expect(many.results).toHaveLength(30);
  expect(first.content).toBe(before);
  expect(viewsKey("cloud:alice")).not.toBe(viewsKey("cloud:bob"));
});

test("keeps filters inside quoted literals intact and locates indented or quoted headings", () => {
  const note = indexNote({ relativePath: "B.md", content: "  ## Bird\n> ### Flight\n说明 tag:#field\n甲 乙 #field" });
  expect(searchNotes([note], '"说明 tag:#field"', "lines").count).toBe(1);
  expect(searchNotes([note], "甲 tag:#field 乙", "lines").count).toBe(1);
  expect(searchNotes([note], "heading:Bird", "lines").results[0].line).toBe(1);
  expect(searchNotes([note], "heading:Flight", "lines").results[0].line).toBe(2);
});
