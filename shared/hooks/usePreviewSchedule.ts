import { useCallback, useEffect, useRef } from "react";
import { cancelPreview } from "../lib/markdown";

/** On navigation, let a long split-view note accept input before parsing its
 * preview. Short notes and read-only previews need no extra frame. */
export function usePreviewSchedule(showingResource: boolean) {
  const visited = useRef(false);
  useEffect(() => {
    if (showingResource) visited.current = true;
  }, [showingResource]);
  const last = useRef(new WeakMap<HTMLElement, string>());
  return useCallback((
    container: HTMLElement, id: string, splitLength: number,
    render: (current: () => boolean) => Promise<void>,
  ) => {
    const editing = last.current.get(container) === id;
    const first = !visited.current;
    visited.current = true;
    last.current.set(container, id);
    let disposed = false;
    let frame: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => {
      if (!disposed) void render(() => !disposed);
    };
    if (editing) {
      timer = setTimeout(run, 120);
    } else {
      // No links, task bindings or pending math from the previous document.
      container.replaceChildren();
      // Paint the first note in one pass on startup. Coming back from a
      // PDF is a switch, even though the preview element was remounted.
      if (!first && splitLength >= 16_384 && !document.hidden) {
        frame = requestAnimationFrame(() => { timer = setTimeout(run, 0); });
      } else run();
    }
    return () => {
      disposed = true;
      if (frame !== undefined) cancelAnimationFrame(frame);
      clearTimeout(timer);
      cancelPreview(container);
    };
  }, []);
}
