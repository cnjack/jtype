import { useCallback, useLayoutEffect, useRef } from "react";

/** Keep memoized tree rows independent of editor updates. An event must
 * still use the last committed selection, permissions and save callbacks. */
export function useRowAction<Args extends unknown[]>(action: (...args: Args) => void) {
  const latest = useRef(action);
  useLayoutEffect(() => { latest.current = action; }, [action]);
  return useCallback((...args: Args) => latest.current(...args), []);
}
