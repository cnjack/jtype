import { useEffect, useState, type MouseEvent, type KeyboardEvent } from "react";
import { taskBindings, toggleTask } from "../lib/markdownTasks";

export function useTaskEditing(note: string | undefined, source: string, change: (next: string) => void) {
  const [last, remember] = useState<{ note: string; before: string; after: string } | null>(null);
  const canUndo = last && last.note === note && last.after === source;
  useEffect(() => { if (last && !canUndo) remember(null); }, [canUndo, last]);
  function undo() {
    if (!canUndo) return;
    change(last.before);
    remember(null);
  }
  function click(event: MouseEvent<HTMLElement>) {
    const box = event.target;
    if (!(box instanceof HTMLInputElement) || box.type !== "checkbox") return;
    event.stopPropagation();
    const bound = taskBindings.get(box);
    const next = bound && bound.note === note && bound.source === source && toggleTask(source, bound.offset);
    if (!next || !note) { event.preventDefault(); return; }
    remember({ note, before: source, after: next });
    change(next);
  }
  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (canUndo && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z" && !event.shiftKey) {
      event.preventDefault();
      event.stopPropagation();
      undo();
    }
  }
  return { undo: canUndo ? undo : null, click, keyDown };
}
