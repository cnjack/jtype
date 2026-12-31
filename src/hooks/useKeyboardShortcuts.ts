import { useEffect } from "react";
import { desktopKeys, shortcutCommand } from "@shared/lib/commandCatalog";
import { useAppDispatch, useAppState } from "../app/AppState";

export function useKeyboardShortcuts(onAction: (action: string) => void) {
  const dispatch = useAppDispatch();
  const state = useAppState();
  useEffect(() => {
    function handler(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || state.accountDialogOpen) return;
      if (event.key === "Escape") {
        dispatch({ type: "SET_CONTEXT_MENU", menu: null });
        return;
      }
      const action = shortcutCommand(event, desktopKeys);
      if (!action || action === "view.find") return;
      if (event.target instanceof Element && event.target.closest("input, textarea, [contenteditable]") &&
          !event.target.closest("#editor") && /^(editor|insert)\./.test(action)) return;
      event.preventDefault();
      onAction(action);
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [dispatch, onAction, state.accountDialogOpen]);
}
