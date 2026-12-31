/** A recovery copy is never a successful save. Keep the original revision so
 * stale recovery data cannot be replayed over another editor's changes. */
export type NoteDraft = { base: string; content: string };

export function draftKey(...scope: string[]) {
  return "jtype.note-recovery.v1:" + JSON.stringify(scope);
}

export function readDraft(key: string): NoteDraft | null {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "null");
    if (typeof value?.base === "string" && typeof value?.content === "string") return value;
  } catch { /* Unavailable or malformed storage must not prevent opening the note. */ }
  return null;
}

export function keepDraft(key: string, draft: NoteDraft): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(draft));
    return true;
  } catch { return false; }
}

/** A late response for A must never evict B. */
export function forgetDraft(key: string, content: string) {
  try {
    if (readDraft(key)?.content === content) localStorage.removeItem(key);
  } catch { /* Loading an already saved revision is harmless. */ }
}
