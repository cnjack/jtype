import { expect, test } from "@playwright/test";
import { blankTrail, currentVisit, decodeReading, initialReading, neighbor, openTab, pair, removeTab, visit, visitKey } from "../../shared/lib/reading";

test("reading trails branch independently and don't keep content", () => {
  const a = { path: "A.md", id: "1", content: "private" };
  const b = { path: "B.md", id: "2" };
  const c = { path: "C.md", id: "3" };
  const key = visitKey("main", a);
  let state = openTab(openTab(initialReading(), a), b);
  state = pair(state, key, visit(blankTrail(), c));
  state = openTab(state, a, 0);
  expect(state.main.visits).toHaveLength(2);
  state = openTab(state, c);
  expect(state.main.visits.map(n => n.id)).toEqual(["1", "3"]);
  expect(state.tabs).toHaveLength(3);
  state = removeTab(state, a);
  expect(currentVisit(state.main)).toEqual(c);
  expect(currentVisit(state.pairs[0][1])).toEqual(c);
  expect(JSON.stringify(state)).not.toContain("private");
  expect(decodeReading(JSON.stringify(state))).toEqual(state);
});

test("reading storage rejects malformed data and bounds tabs and history", () => {
  expect(decodeReading("{")).toEqual(initialReading());
  let state = initialReading();
  for (let i = 0; i < 80; i++) {
    const file = { id: String(i), path: i + ".md" };
    state = openTab(state, file);
    state = pair(state, visitKey("main", file), visit(blankTrail(), file));
  }
  expect(state.tabs.length).toBe(10);
  expect(state.main.visits.length).toBe(24);
  expect(state.pairs.length).toBe(10);
  expect(currentVisit(state.main)?.path).toBe("79.md");
  expect(decodeReading(JSON.stringify(state))).toEqual(state);
});

test("closing chooses the right neighbor then the left and removes stale history entries", () => {
  const a = { id: "1", path: "a/note.md" };
  const b = { id: "2", path: "b/note.md" };
  const c = { id: "3", path: "chart.pdf" };
  const tabs = [a, b, c];
  expect(neighbor(tabs, b)).toEqual(c);
  expect(neighbor(tabs, c)).toEqual(b);
  expect(neighbor([c], c)).toBeUndefined();
  const state = [a, b, a, c, b].reduce((s, v) => openTab(s, v), initialReading());
  const closed = removeTab(openTab(state, c), b);
  expect(currentVisit(closed.main)).toEqual(c);
  expect(closed.tabs).toEqual([a, c]);
  expect(closed.main.visits).not.toContainEqual(b);
});
