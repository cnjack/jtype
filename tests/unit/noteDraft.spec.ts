import { expect, test } from "@playwright/test";
import { draftKey, forgetDraft, keepDraft, readDraft } from "../../shared/lib/noteDraft";

test("recovery keys cannot collide across accounts, workspaces or delimiter-containing IDs", () => {
  const keys = [["web", "a:b", "c", "d"], ["web", "a", "b:c", "d"], ["web", "a", "b", "c:d"],
    ["web", "a", "b", "d"], ["web", "other", "b", "d"], ["desktop", "a:b:c:d"]].map(scope => draftKey(...scope));
  expect(new Set(keys).size).toBe(keys.length);
});

test("corrupt, unavailable or superseded recovery storage cannot erase a newer draft", () => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const key = draftKey("desktop", "scratch.md");
  const map = new Map<string, string>([[key, "invalid"]]);
  try {
    Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
      getItem: (k: string) => map.get(k),
      removeItem: (k: string) => map.delete(k),
      setItem: (k: string, v: string) => map.set(k, v),
    } });
    expect(readDraft(key)).toBeNull();
    expect(keepDraft(key, { base: "A", content: "C" })).toBeTruthy();
    forgetDraft(key, "B");
    expect(readDraft(key)).toEqual({ base: "A", content: "C" });
    forgetDraft(key, "C");
    expect(readDraft(key)).toBeNull();
    Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new Error("blocked"); } });
    expect(keepDraft(key, { base: "A", content: "C" })).toBeFalsy();
  } finally {
    if (prior) Object.defineProperty(globalThis, "localStorage", prior);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});
