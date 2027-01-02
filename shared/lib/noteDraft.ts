/** A recovery copy is never a successful save. Keep the original revision so
 * stale recovery data cannot be replayed over another editor's changes. */
export type NoteDraft = { base: string; content: string };
export type StoredDraft = NoteDraft & { slot: string };

export function draftKey(...scope: string[]) {
  return "jtype.note-recovery.v1:" + JSON.stringify(scope);
}

function readSlot(slot: string): StoredDraft | null {
  const raw = localStorage.getItem(slot);
  if (raw === null) return null;
  const value = JSON.parse(raw);
  if (typeof value?.base !== "string" || typeof value?.content !== "string") {
    throw new Error("Invalid recovery data");
  }
  return { slot, base: value.base, content: value.content };
}

/** Scan only on open or explicit review, never on each keystroke. The
 * unsuffixed key is a pre-versioning draft, still readable in place. */
export function readDrafts(key: string) {
  const drafts: StoredDraft[] = [];
  let incomplete = false;
  const slots = [key];
  try {
    for (const slot of Object.keys(localStorage)) {
      if (slot.startsWith(key + ":")) slots.push(slot);
    }
  } catch { incomplete = true; }
  for (const slot of slots) {
    try {
      const draft = readSlot(slot);
      if (draft) drafts.push(draft);
    } catch { incomplete = true; }
  }
  return { drafts, incomplete };
}

/** localStorage has no compare-and-delete. Every edit gets a fresh slot,
 * published before retiring only this editor's preceding revision. A parallel
 * writer can never put a newer draft in a slot we are about to remove. */
export function keepDraft(key: string, draft: NoteDraft, previous: StoredDraft | null): StoredDraft | null {
  try {
    const slot = key + ":" + crypto.getRandomValues(new Uint32Array(4)).join("-");
    const { base, content } = draft;
    localStorage.setItem(slot, JSON.stringify({ base, content }));
    if (previous && (previous.slot === key || previous.slot.startsWith(key + ":"))) forgetDraft(previous);
    return { slot, base, content };
  } catch { return null; }
}

const reviewKey = (slot: string) => "jtype.review-only:" + slot;

/** A restored source can belong to another editor. Keep its contents intact,
 * but never silently apply it again after an undo, Keep, or re-open. */
export function markForReview(draft: StoredDraft): "first" | "review" | "failed" {
  try {
    const key = reviewKey(draft.slot);
    if (localStorage.getItem(key)) return "review";
    localStorage.setItem(key, "1");
    return "first";
  } catch { return "failed"; }
}

function removeSlot(slot: string) {
  localStorage.removeItem(slot);
  try { localStorage.removeItem(reviewKey(slot)); } catch { /* The text is gone. */ }
}

function removeReviewed(reviewed: StoredDraft) {
  const current = readSlot(reviewed.slot);
  if (current && current.content === reviewed.content && current.base === reviewed.base) {
    removeSlot(reviewed.slot);
  }
}

export function forgetDraft(reviewed: StoredDraft) {
  try {
    // The editor owns its unique slot. Legacy unsuffixed keys need rechecking.
    if (reviewed.slot.endsWith("]")) removeReviewed(reviewed);
    else removeSlot(reviewed.slot);
  } catch { /* Prefer an extra copy to losing a draft. */ }
}

export function discardReviewedDraft(key: string, reviewed: StoredDraft) {
  if (reviewed.slot !== key && !reviewed.slot.startsWith(key + ":")) return false;
  try {
    removeReviewed(reviewed);
    return true;
  } catch { return false; }
}
