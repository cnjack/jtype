import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { discardReviewedDraft, forgetDraft, keepDraft, markForReview, readDrafts, type StoredDraft } from "../lib/noteDraft";

/** One active named Markdown document. Storage and autosave have separate
 * lifetimes so a quick switch or refresh before the idle timer is recoverable. */
export function useNoteDraft(options: {
  identity: string | null;
  base: string;
  content: string;
  dirty: boolean;
  paused: boolean;
  restore: (text: string) => void;
  save: () => Promise<unknown>;
}) {
  const { identity, base, content, dirty, paused } = options;
  const latest = useRef(options);
  latest.current = options;
  const [warning, setWarning] = useState(false);
  const [other, setOther] = useState<{
    key: string; pending: StoredDraft[]; kept: string[]; revision: number;
  } | null>(null);
  const attempted = useRef<{ key: string; base: string; content: string } | null>(null);
  // Auto-restoring may be reading another live window. Only rotate slots
  // written by this instance. Retire a source only when its text is saved.
  const source = useRef<StoredDraft | null>(null);
  const previous = useRef<StoredDraft | null>(null);
  const initialized = useRef<string | null>(null);
  const wasDirty = useRef(false);
  useLayoutEffect(() => {
    if (initialized.current === identity) return;
    initialized.current = identity;
    wasDirty.current = false;
    source.current = null;
    previous.current = null;
    attempted.current = null;
    setWarning(false);
    setOther(null);
    if (!identity) return;
    const { drafts, incomplete } = readDrafts(identity);
    setWarning(incomplete);
    const current = latest.current;
    if (current.dirty) return;
    const pending = drafts.filter(draft => {
      if (draft.content !== current.base) return true;
      forgetDraft(draft);
      return false;
    });
    const saved = pending[0];
    if (!saved) return;
    const reviews = pending.map(markForReview);
    if (!incomplete && pending.length === 1 && saved.base === current.base && reviews[0] === "first") {
      source.current = saved;
      current.restore(saved.content);
    } else setOther({ key: identity, pending, kept: [], revision: 0 });
  }, [identity]);

  useLayoutEffect(() => {
    if (!identity) return;
    if (dirty) {
      if (source.current?.content === content && !previous.current) {
        wasDirty.current = true;
        return;
      }
      const stored = keepDraft(identity, { base, content }, previous.current);
      if (stored) previous.current = stored;
      setWarning(!stored);
    } else if (wasDirty.current) {
      if (source.current?.content === base) forgetDraft(source.current);
      source.current = null;
      if (previous.current) forgetDraft(previous.current);
      previous.current = null;
      setWarning(false);
    }
    wasDirty.current = dirty;
  }, [identity, dirty, base, content]);

  useEffect(() => {
    if (!identity || !dirty) { attempted.current = null; return; }
    if (paused || other) return;
    const last = attempted.current;
    if (last?.key === identity && last.content === content && last.base === base) return;
    const timer = window.setTimeout(() => {
      const current = latest.current;
      if (current.identity === identity && current.content === content && current.dirty && !current.paused) {
        attempted.current = { key: identity, base, content };
        void current.save();
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [identity, base, content, dirty, paused, other]);

  useEffect(() => {
    if (!warning || !dirty) return;
    const guard = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = true; };
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [warning, dirty]);

  return {
    warning,
    retain: () => {
      if (!other || other.key !== latest.current.identity) return false;
      const [draft, ...pending] = other.pending;
      if (!draft || markForReview(draft) === "failed") return false;
      if (!pending.length) setOther(null);
      else setOther({ ...other, pending, kept: [...other.kept, draft.slot], revision: other.revision + 1 });
      return true;
    },
    savedCopy: () => {
      if (!identity || latest.current.identity !== identity) return;
      if (source.current?.content === content) {
        forgetDraft(source.current);
        source.current = null;
      }
      if (previous.current?.content === content) {
        forgetDraft(previous.current);
        previous.current = null;
      }
    },
    other: other?.key === identity && other.pending[0]
      ? { key: other.key, revision: other.revision, draft: other.pending[0], saved: base, count: other.pending.length }
      : null,
    dismiss: (): "changed" | "removed" | "failed" => {
      if (!other || other.key !== latest.current.identity) return "failed";
      const reviewed = other.pending[0];
      if (!reviewed || !discardReviewedDraft(other.key, reviewed)) return "failed";
      const { drafts, incomplete } = readDrafts(other.key);
      const pending = drafts.filter(d => !other.kept.includes(d.slot));
      pending.forEach(markForReview);
      setWarning(incomplete);
      if (!pending.length) {
        setOther(null);
        return "removed";
      }
      setOther({ ...other, pending, revision: other.revision + 1 });
      return "changed";
    },
  };
}
