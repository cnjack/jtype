import { expect, test } from "@playwright/test";
import { checkedRenameRequest, planCloudRename } from "../../shared/lib/cloudRename";

const note = (documentId: string, relativePath: string, content: string) =>
  ({ documentId, relativePath, content, contentHash: "sha-" + documentId, updatedClock: 5 });

test("checks all revisions but only sends the changed reference body", () => {
  const notes = [note("a", "Trip.md", "text"), note("b", "Plans.md", "[[Trip]]"), note("c", "Other.md", "`[[Trip]]`")];
  const plan = planCloudRename(notes, "Trip.md", "Field Visit.md")!;
  expect(plan.request.documentId).toBe("a");
  expect(plan.request.snapshot.map(s => s.content)).toEqual([undefined, "[[Field Visit]]", undefined]);
  expect(checkedRenameRequest(plan.edits, plan, false)).toEqual(plan.request);
  expect(checkedRenameRequest(plan.edits.slice(0, 1), plan, false)).toBeNull();
  expect(planCloudRename(notes, "Trip.md", "Other.md")).toBeNull();
  expect(planCloudRename(notes, "Missing.md", "New.md")).toBeNull();
});

test("undo restores the confirmed original bytes even when URLs would be re-encoded", () => {
  for (const [file, body] of [["中文.md","[a](中文.md)"], ["Old name.md","[a](<Old name.md>)"]]) {
    const notes = [note("a", file!, "text"), note("b", "Plans.md", body!)];
    const plan = planCloudRename(notes, file!, "B.md")!;
    const undo = plan.edits.map(e => ({ ...e, relativePath: e.relativePath === file ? "B.md" : e.relativePath, before: e.after, after: e.before }));
    const remote = planCloudRename(undo.map(e => note(e.relativePath, e.relativePath, e.before)), "B.md", file!)!;
    expect(checkedRenameRequest(undo, remote, true)?.snapshot[1]?.content).toEqual(body);
    undo[1]!.before += "unexpected";
    expect(checkedRenameRequest(undo, remote, true)).toBeNull();
  }
});
