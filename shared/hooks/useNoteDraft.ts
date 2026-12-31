import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { forgetDraft, keepDraft, readDraft } from "../lib/noteDraft";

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
  const [other, setOther] = useState<{ key: string; text: string } | null>(null);
  const attempted = useRef<{ key: string; base: string; content: string } | null>(null);
  const previous = useRef<{ key: string; value: string } | null>(null);

  useLayoutEffect(() => {
    previous.current = null;
    attempted.current = null;
    setWarning(false);
    setOther(null);
    if (!identity) return;
    const saved = readDraft(identity);
    const current = latest.current;
    if (!saved || current.dirty) return;
    if (saved.content === current.base) forgetDraft(identity, saved.content);
    else if (saved.base === current.base) current.restore(saved.content);
    else setOther({ key: identity, text: saved.content });
  }, [identity]);

  useLayoutEffect(() => {
    if (!identity) return;
    if (dirty) {
      const stored = keepDraft(identity, { base, content });
      if (stored) previous.current = { key: identity, value: content };
      setWarning(!stored);
    } else if (previous.current?.key === identity) {
      forgetDraft(identity, previous.current.value);
      previous.current = null;
      setWarning(false);
    }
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
    warning: warning && dirty,
    other: other?.key === identity ? other.text : null,
    dismiss: () => {
      if (other) forgetDraft(other.key, other.text);
      setOther(null);
    },
  };
}
