import { expect, test } from "@playwright/test";
import { discardReviewedDraft, draftKey, forgetDraft, keepDraft, readDrafts } from "../../shared/lib/noteDraft";

test("recovery keys cannot collide across accounts, workspaces or delimiter-containing IDs", () => {
  const keys = [["web", "a:b", "c", "d"], ["web", "a", "b:c", "d"], ["web", "a", "b", "c:d"],
    ["web", "a", "b", "d"], ["web", "other", "b", "d"], ["desktop", "a:b:c:d"]].map(scope => draftKey(...scope));
  expect(new Set(keys).size).toBe(keys.length);
});

test("deleting an old revision cannot remove a new write even between check and delete", () => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const key = draftKey("desktop", "scratch.md");
  const storage: Record<string, string> = {};
  let interleave: (() => void) | undefined;
  try {
    Object.defineProperties(storage, {
      getItem: { value: (k: string) => storage[k] ?? null },
      removeItem: { value: (k: string) => {
        const run = interleave;
        interleave = undefined;
        run?.();
        delete storage[k];
      } },
      setItem: { value: (k: string, v: string) => { storage[k] = v; } },
    });
    Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage });
    const original = { base: "A", content: "original" };
    const legacy = { ...original, slot: key };
    storage[key] = "invalid";
    expect(readDrafts(key).incomplete).toBe(true);
    expect(discardReviewedDraft(key, legacy)).toBe(false);
    expect(storage[key]).toBe("invalid");
    storage[key] = JSON.stringify({ ...original, base: "B" });
    expect(discardReviewedDraft(key, legacy)).toBe(true);
    expect(readDrafts(key).drafts).toEqual([{ ...legacy, base: "B" }]);
    const first = keepDraft(key, original, { ...legacy, base: "B" })!;
    expect(readDrafts(key).drafts).toEqual([first]);
    const second = { base: "B", content: "parallel edit" };
    interleave = () => { keepDraft(key, second, first); };
    expect(discardReviewedDraft(key, first)).toBe(true);
    const updated = readDrafts(key).drafts[0]!;
    expect(updated).toMatchObject(second);
    forgetDraft(first);
    expect(readDrafts(key).drafts).toEqual([updated]);
    expect(discardReviewedDraft("other", updated)).toBe(false);
    expect(discardReviewedDraft(key, updated)).toBe(true);
    expect(readDrafts(key).drafts).toEqual([]);
    Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new Error("blocked"); } });
    expect(discardReviewedDraft(key, legacy)).toBe(false);
    expect(keepDraft(key, original, null)).toBeNull();
    expect(readDrafts(key).incomplete).toBe(true);
  } finally {
    if (prior) Object.defineProperty(globalThis, "localStorage", prior);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});
