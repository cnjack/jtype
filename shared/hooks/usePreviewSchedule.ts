import { useCallback, useRef } from "react";

/** A new note should not wait for an editing pause. Preserve the debounce for
 * typing, and ignore stale async completions after navigation or an edit. */
export function usePreviewSchedule() {
  const last = useRef(new WeakMap<HTMLElement, string>());
  return useCallback((container: HTMLElement, id: string, render: (current: () => boolean) => Promise<void>) => {
    const editing = last.current.get(container) === id;
    last.current.set(container, id);
    let disposed = false;
    const run = () => void render(() => !disposed);
    const timer = editing ? setTimeout(run, 120) : undefined;
    if (!editing) run();
    return () => {
      disposed = true;
      clearTimeout(timer);
    };
  }, []);
}
