import { flushCanvas } from "@shared/lib/pendingCanvas";
import { useEffect, useRef } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { ask } from "@tauri-apps/plugin-dialog";
import { t } from "@lingui/core/macro";
import { useAppState, useAppDispatch } from "../app/AppState";
import { hasPendingWrite } from "./useFileSystem";
import { tauri } from "../lib/tauri";

/**
 * Intercept the main window's close button while an in-memory draft with real
 * content is open. Drafts are never persisted, so without this guard a user
 * could lose their work by accidentally closing the window.
 *
 * Uses Tauri's native `onCloseRequested` (synchronous close cycle) + the native
 * `ask()` dialog — the React `useConfirm` provider can't survive the close
 * event, so we rely on the OS dialog instead.
 */
export function useDraftCloseGuard(flushNote: () => Promise<boolean>, persistReading: () => void, onTabClose: React.MutableRefObject<(() => void) | null>) {
  const state = useAppState();
  const dispatch = useAppDispatch();

  const latest = useRef(state);
  latest.current = state;

  useEffect(() => {
    if (!tauri.isAvailable) return;
    const win = getCurrentWindow();

    let cancelled = false;
    // Registration can fail in non-desktop (browser/E2E-mock) environments
    // where the window plugin isn't fully wired. The guard is best-effort:
    // if we can't hook the close event, we fall back to normal behaviour.
    const unlistenPromise: Promise<() => void> = win
      .onCloseRequested(async (event) => {
        if (cancelled) return;
        const commit = onTabClose.current;
        onTabClose.current = null;
        persistReading();
        flushCanvas();
        const current = latest.current;
        if ((current.isDirty || hasPendingWrite(current.currentPath)) && current.currentPath && (current.currentKind === "markdown" || current.currentKind === "diagram") && !current.isDraft) {
          event.preventDefault();
          if (await flushNote() && !cancelled) {
            commit?.();
            await win.destroy();
          }
          return;
        }
        const hasUnsavedDraft = current.isDraft && current.editorContent.trim() !== "";
        if (!hasUnsavedDraft) { commit?.(); return; }

        event.preventDefault();
        const confirmed = await ask(
          t`You have an unsaved draft. Discard it and close?`,
          { title: t`Unsaved draft`, kind: "warning" },
        );
        if (cancelled) return;
        if (confirmed) {
          commit?.();
          dispatch({ type: "DISCARD_DRAFT" });
          // Use destroy() rather than close(): close() re-emits CloseRequested,
          // which re-enters this same handler with stale (still-draft) state and
          // prevents the close again — an infinite loop the user can't escape.
          // destroy() forces the window shut without firing the event.
          await win.destroy();
        }
      })
      .then((unlisten) => unlisten)
      .catch(() => () => {}); // Window plugin unavailable — close guard disabled silently.

    return () => {
      cancelled = true;
      void unlistenPromise.then((unlisten) => unlisten());
    };
  }, [flushNote, dispatch, persistReading, onTabClose]);
}
