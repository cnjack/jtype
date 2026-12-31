import { flushSync } from "react-dom";

// Each app window owns its own mounted editors. Commit debounced scene changes
// before the host reads its latest state to decide whether navigation is safe.
const pending = new Set<() => void>();

export function registerCanvas(commit: () => void) {
  pending.add(commit);
  return () => { pending.delete(commit); };
}

export function flushCanvas() {
  if (pending.size) flushSync(() => pending.forEach(commit => commit()));
}
