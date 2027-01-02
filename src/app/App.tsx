import { warmPdf } from "@shared/lib/warmPdf";
import { msg, t } from "@lingui/core/macro";
import { ArrowUturnLeftIcon } from "@heroicons/react/24/outline";
import { useLingui } from "@lingui/react";
import { useAppearance, useDocumentZoom, adjustZoom, changeAppearance } from "@shared/hooks/useAppearance";
import { ZoomControls } from "@shared/components/ZoomControls";
import { openPreferences, useDesktopPreferences } from "../components/DesktopSettings";
import React, { useReducer, useCallback, useEffect, useRef, useState, createContext, useContext } from "react";
import { LatestStateContext, appReducer, initialState, restoreAppState, AppStateContext, AppDispatchContext } from "./AppState";
import { useFileSystem, useCloudSync, useKeyboardShortcuts, useCommands, useDraftCloseGuard } from "../hooks";
import { usePeriodicSync } from "../hooks/usePeriodicSync";
import { useCloudEvents } from "../hooks/useCloudEvents";
import { useFileWatcher } from "../hooks/useFileWatcher";
import type { CommandDef } from "../hooks/useCommands";
import { Header } from "../components/layout/Header";
import { UpdateBanner } from "../components/layout/UpdateBanner";
import { WelcomeScreen } from "../components/layout/WelcomeScreen";
import { VaultHome } from "../components/layout/VaultHome";
import { Sidebar } from "../components/sidebar/Sidebar";
import { EditorShell } from "../components/editor/EditorShell";
import { CommandPalette } from "../components/modals/CommandPalette";
import { QuickSwitcher } from "../components/modals/QuickSwitcher";
import { NewResourceDialog } from "../components/modals/NewResourceDialog";
import { AccountDialog } from "../components/modals/AccountDialog";
import { useNoteDraft } from "@shared/hooks/useNoteDraft";
import { DraftNotice } from "@shared/components/DraftNotice";
import { draftKey } from "@shared/lib/noteDraft";
import { DiskConflictDialog } from "../components/modals/DiskConflictDialog";
import { ConflictDialog } from "../components/modals/ConflictDialog";
import { ExclamationTriangleIcon, SignalSlashIcon } from "@heroicons/react/24/outline";
import { ChooseNote } from "@shared/components/NoteRelations";
import { flattenNodes } from "../lib/utils";
import { useWritingTools } from "@shared/hooks/useWritingTools";
import { WritingDialog } from "@shared/components/WritingTools";
import { historyFor, protectedWrite } from "../lib/noteHistory";
import { hasPendingWrite } from "../hooks/useFileSystem";
import { useVaultSearch } from "@shared/hooks/useVaultSearch";
import { useReading } from "@shared/hooks/useReading";
import { tauri as vaultFiles } from "../lib/tauri";
import { PromptDialogProvider, usePrompt } from "@shared/components/PromptDialogContext";
import { AppVersion } from "@shared/components";
import { basename, isTauriRuntime } from "../lib/utils";
import { isBinaryDocumentPath, isDiagramTextPath } from "@shared/lib/fileTypes";
import { invoke } from "@tauri-apps/api/core";
import { nativeMenuLabels } from "../i18n/nativeMenu";
import { appStorage } from "../lib/storage";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { listen } from "@tauri-apps/api/event";

const CommandsContext = createContext<CommandDef[]>([]);

export function useCommandsList() {
  return useContext(CommandsContext);
}

export function App() {
  const [model, dispatch] = useReducer(appReducer, initialState, restoreAppState);
  const state = model.opening ? { ...model, isLoading: true } : model;
  const latest = useRef(state);
  React.useLayoutEffect(() => { latest.current = state; }, [state]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        <LatestStateContext.Provider value={latest}>
          <PromptDialogProvider>
            <AppContent />
          </PromptDialogProvider>
        </LatestStateContext.Provider>
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

/** Thin drag strip on the sidebar's right edge — drag to resize its width.
 * Invisible until hovered; updates the width live and clamps to 200–480px. */
function SidebarResizeHandle({ width, onResize }: { width: number; onResize: (w: number) => void }) {
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const move = (ev: MouseEvent) => onResize(Math.min(480, Math.max(200, ev.clientX)));
    const up = () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  };
  return (
    <div
      className="group absolute bottom-0 top-0 z-20 w-2.5 -translate-x-1/2 cursor-col-resize"
      style={{ left: `${width}px` }}
      onMouseDown={onMouseDown}
      role="separator"
      aria-orientation="vertical"
      aria-label={t`Resize sidebar`}
    >
      <div className="mx-auto h-full w-px bg-transparent transition-colors group-hover:bg-black/10" />
    </div>
  );
}

function AppContent() {
  // Refresh macro-based labels when the separate preferences window changes language.
  const { i18n } = useLingui();
  useEffect(() => {
    if (isTauriRuntime()) {
      void invoke("update_settings_language", { label: t`Settings`, labels: nativeMenuLabels() }).catch(console.warn);
    }
  }, [i18n.locale]);
  const { state, dispatch } = useApp();
  const sync = useCloudSync();
  const active = useRef(state);
  active.current = state;
  // Editing or closing a search invalidates its navigation before IPC settles.
  useEffect(() => {
    if (state.opening && !state.opening.valid()) {
      dispatch({ type: "END_OPEN", id: state.opening.id });
    }
  });
  const autoSync = useCallback(async (base: string) => {
    const vaultSettings = state.workspace ? state.vaultSettings[state.workspace.rootPath] : undefined;
    const binding = state.vaultBindings.find((b) => b.localVaultPath === state.workspace?.rootPath);
    if (state.workspace && state.syncToken && binding && vaultSettings?.cloudSyncEnabled !== false) {
      const merged = await sync.syncWorkspaceToWeb({ silent: true, skipRelativePath: state.currentRelativePath || undefined });
      const unchanged = () => active.current.currentPath === state.currentPath && !active.current.isDirty &&
        active.current.originalContent === base && active.current.editorContent === base &&
        active.current.workspace?.rootPath === state.workspace?.rootPath && active.current.syncToken === state.syncToken;
      if (merged && merged.mergeStatus === "merged" && merged.relativePath === state.currentRelativePath && unchanged()) {
        const { tauri } = await import("../lib/tauri");
        if (!unchanged()) return;
        if (await tauri.writeFile(state.currentPath, merged.content, base) === false) return;
        if (!unchanged()) return;
        await tauri.saveSyncBases(state.workspace.rootPath, [{ relativePath: merged.relativePath, content: merged.content }]);
        if (!unchanged()) return;
        dispatch({ type: "OPEN_FILE", path: state.currentPath, relativePath: state.currentRelativePath, content: merged.content, kind: state.currentKind as import("../lib/types").EntryKind });
        dispatch({ type: "SET_STATUS", message: msg`Saved & merged with cloud changes.` });
      }
    }
  }, [state.workspace, state.syncToken, state.vaultBindings, state.vaultSettings, state.currentRelativePath, state.currentPath, state.currentKind, state.isDirty, sync, dispatch]);
  const fs = useFileSystem(autoSync);
  const recovery = useNoteDraft({
    identity: state.currentPath && state.currentKind === "markdown" && !state.isDraft && !fs.isCloudViewer
      ? draftKey("desktop", state.currentPath) : null,
    base: state.originalContent,
    content: state.editorContent,
    dirty: state.isDirty,
    paused: Boolean(state.diskConflict),
    restore: content => dispatch({ type: "SET_EDITOR_CONTENT", content, sync: true }),
    save: fs.saveCurrentFile,
  });
  const openMarkdownFileRef = useRef(fs.openMarkdownFile);
  openMarkdownFileRef.current = fs.openMarkdownFile;
  const prompt = usePrompt();
  const root = state.workspace?.rootPath;
  const files = React.useMemo(() => flattenNodes(state.workspace?.entries), [state.workspace?.entries]);
  const pdfFiles = React.useMemo(() => files
    .filter(node => node.kind === "asset" && isBinaryDocumentPath(node.relativePath)), [files]);
  const hasPdf = pdfFiles.length > 0;
  useEffect(() => {
    if (!hasPdf) return;
    // The module is bundled locally. Let the restored editor paint first.
    const timer = setTimeout(warmPdf, 250);
    return () => clearTimeout(timer);
  }, [root, hasPdf]);
  const [pdfTarget, setPdfTarget] = useState<{ path: string; page: number }>();
  useEffect(() => {
    if (state.currentPath !== pdfTarget?.path) setPdfTarget(undefined);
  }, [state.currentPath]);
  const search = useVaultSearch({
    pdfs: React.useMemo(() => pdfFiles.map(node => node.relativePath), [pdfFiles]),
    currentPdf: state.currentKind === "asset" ? state.currentRelativePath : undefined,
    openPdf: async (path, page, valid) => {
      const node = pdfFiles.find(file => file.relativePath === path);
      if (!node || !await fs.leaveNote() || !valid() || active.current.workspace?.rootPath !== root) return;
      setPdfTarget({ path: node.path, page });
      dispatch({ type: "SELECT_TREE_NODE", node });
      return true;
    },
    scope: root ? "vault:" + root : "",
    revision: React.useMemo(() => [state.workspace?.entries, state.vaultSaveVersion], [state.workspace?.entries, state.vaultSaveVersion]),
    current: state.currentKind === "markdown" && state.currentRelativePath && !state.isDraft
      ? { relativePath: state.currentRelativePath, content: state.editorContent } : undefined,
    prompt,
    load: async () => ({ rows: await vaultFiles.collectSyncDocuments(root!) }),
    reveal: () => {
      if (state.focusMode) dispatch({ type: "TOGGLE_FOCUS_MODE" });
      if (!prefs.showSidebar) changeAppearance({ showSidebar: true });
    },
    openFile: async (path, valid) => {
      if (!root) return false;
      if (state.currentRelativePath !== path || state.isDraft) {
        if (!await fs.openMarkdownFile(root + "/" + path, path, false, valid)) return false;
      }
      if (state.editorMode === "preview") dispatch({ type: "SET_EDITOR_MODE", mode: "write" });
      return true;
    },
  });
  const named = state.currentKind === "markdown" && !state.isDraft && !!state.currentPath;
  const inVault = () => !!root && active.current.workspace?.rootPath === root && active.current.syncToken === state.syncToken;
  const allowWrite = () => {
    const now = active.current;
    const before = state.vaultBindings.find(b => b.localVaultPath === root);
    const after = now.vaultBindings.find(b => b.localVaultPath === root);
    return !fs.isCloudViewer && now.workspace?.rootPath === root && now.syncToken === state.syncToken &&
      before?.workspaceId === after?.workspaceId && before?.workspaceRole === after?.workspaceRole &&
      (!root || now.vaultSettings[root]?.cloudSyncEnabled === state.vaultSettings[root]?.cloudSyncEnabled);
  };
  async function addNote(path: string, content: string, allowExisting: boolean) {
    if (!inVault() || (!allowExisting && !allowWrite())) throw new Error(t`Viewer access is read-only.`);
    await vaultFiles.createVaultNote(root!, path, content, allowExisting, !allowWrite());
    const workspace = await vaultFiles.openWorkspace(root!);
    if (inVault()) dispatch({ type: "UPDATE_WORKSPACE", workspace });
  }
  const tools = useWritingTools({
    scope: root ? "vault:" + root : "",
    identity: named ? state.currentPath : "",
    path: named ? state.currentRelativePath : "",
    content: state.editorContent,
    clean: !state.isDirty && !state.diskConflict,
    writable: !fs.isCloudViewer,
    paths: files.filter(f => f.kind === "markdown" || f.kind === "asset").map(f => f.relativePath),
    boards: files.filter(f => f.kind === "board").map(f => f.relativePath),
    loadBoard: path => vaultFiles.readBoardFile(files.find(f => f.relativePath === path)!.path),
    versions: () => historyFor(state.currentPath),
    prepare: fs.flushNote,
    create: (path, content) => addNote(path, content, false),
    openDay: async (path, content) => {
      if (!await fs.leaveNote() || !inVault()) return false;
      const start = active.current;
      await addNote(path, content, true);
      const valid = () => inVault() && active.current.currentPath === start.currentPath &&
        active.current.editorContent === start.editorContent;
      if (!await fs.openMarkdownFile(root + "/" + path, path, true, valid)) return false;
      if (state.editorMode === "preview") dispatch({ type: "SET_EDITOR_MODE", mode: "write" });
      return true;
    },
    replace: async next => {
      const path = state.currentPath, base = state.originalContent;
      const valid = () => named && allowWrite() && active.current.currentPath === path &&
        !active.current.isDirty && !active.current.diskConflict && active.current.originalContent === base && !hasPendingWrite(path);
      if (!valid()) return false;
      if (!await protectedWrite(path, base, () => valid() ? vaultFiles.writeFile(path, next, base) : Promise.resolve(false)) || !valid()) return false;
      dispatch({ type: "SET_EDITOR_CONTENT", content: next, sync: true });
      dispatch({ type: "SAVE_FILE", path, content: next, base });
      void autoSync(next).catch(error => dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` }));
      return true;
    },
  });
  const onTabClose = useRef<(() => void) | null>(null);
  const reader = useReading({
    scope: root ? "vault:" + root : "",
    active: !state.isDraft && state.currentRelativePath ? { id: state.currentRelativePath, path: state.currentRelativePath } : undefined,
    files: React.useMemo(() => files.filter(f => f.kind !== "folder").map(f => ({
      id: f.relativePath, path: f.relativePath, pdf: f.kind === "asset" && isBinaryDocumentPath(f.relativePath),
      tabOnly: f.kind !== "markdown" && !(f.kind === "asset" && isBinaryDocumentPath(f.relativePath)),
    })), [files]),
    draft: state.isDraft,
    closeLast: async (valid, commit) => {
      if (!valid() || onTabClose.current) return;
      if (root && (state.currentPath || state.isDraft)) {
        // Keep the vault mounted. A cancelled draft or a failed write keeps its tab too.
        if (!await fs.leaveNote("home") || !valid() || !inVault()) return;
        const now = active.current;
        if (now.currentPath !== state.currentPath || now.isDraft !== state.isDraft ||
            now.diskConflict || (!now.isDraft && (now.isDirty || hasPendingWrite(now.currentPath)))) return;
        commit();
        dispatch({ type: "CLEAR_DOCUMENT" });
        return;
      }
      // With no vault document (home or standalone), use the native window guard.
      if (!vaultFiles.isAvailable) return;
      onTabClose.current = () => {
        if (valid()) {
          appStorage.set("lastFilePath", "");
          commit();
        }
      };
      try {
        await getCurrentWindow().close();
      } catch {
        onTabClose.current = null;
        dispatch({ type: "SET_STATUS", message: msg`Could not close window.` });
      }
    },
    navigate: async (f, valid) => {
      const node = files.find(file => file.relativePath === f.path && file.kind !== "folder");
      const allowed = () => valid() && inVault();
      if (!node || !allowed()) return false;
      if (node.kind === "markdown") return !!await fs.openMarkdownFile(node.path, f.path, false, allowed);
      if (node.kind === "diagram") return !!await fs.openDiagramFile(node.path, f.path, false, allowed);
      if (!await fs.leaveNote() || !allowed()) return false;
      dispatch({ type: "SELECT_TREE_NODE", node });
      return true;
    },
    read: async f => {
      const node = files.find(file => file.relativePath === f.path && file.kind === (f.pdf ? "asset" : "markdown"));
      if (!node || !inVault()) throw new Error();
      return f.pdf ? vaultFiles.readBinaryFile(node.path, root!) : vaultFiles.readFile(node.path, root!);
    },
    mode: state.editorMode,
    focused: state.focusMode && state.currentKind === "markdown",
    exitFocus: () => dispatch({ type: "TOGGLE_FOCUS_MODE" }),
  });
  useEffect(() => {
    if (state.focusMode) dispatch({ type: "TOGGLE_FOCUS_MODE" });
  }, [state.currentKind, state.mode, root]);
  const { commands, findCommand } = useCommands(fs, sync, () => search.show(), tools, reader);

  const isSyncEnabledRef = useRef(false);
  const syncWorkspaceToWebRef = useRef(sync.syncWorkspaceToWeb);
  syncWorkspaceToWebRef.current = sync.syncWorkspaceToWeb;
  const onExternalFileChange = useCallback(async (_changedPaths: string[]) => {
    if (!isSyncEnabledRef.current) return;
    sync.syncWorkspaceToWeb({ silent: true }).catch(() => {});
  }, [sync]);

  useFileWatcher(onExternalFileChange);

  // The chrome-vs-content `user-select` split (styles.css) lets a click on a
  // non-selectable control (e.g. a dropdown over the preview) bleed a stray text
  // selection into the nearest selectable region. Only allow a selection that
  // actually *starts* inside a selectable region; cancel ones that begin on
  // chrome. Keyboard selection in fields is unaffected (handled by the field).
  useEffect(() => {
    const SELECTABLE =
      "#editor, #preview, .preview, .textLayer, input, textarea, [contenteditable], [data-selectable]";
    let pressInSelectable = true;
    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      pressInSelectable = !!(target && target.closest(SELECTABLE));
    };
    const onSelectStart = (e: Event) => {
      if (pressInSelectable) return;
      const target = e.target as Element | null;
      // Always allow editable fields (covers keyboard/focus-driven selection).
      if (target && target.closest("input, textarea, [contenteditable]")) return;
      e.preventDefault();
    };
    document.addEventListener("mousedown", onMouseDown, true);
    document.addEventListener("selectstart", onSelectStart, true);
    return () => {
      document.removeEventListener("mousedown", onMouseDown, true);
      document.removeEventListener("selectstart", onSelectStart, true);
    };
  }, []);

  const handleAction = useCallback((action: string) => {
    const cmd = findCommand(action);
    if (cmd && cmd.isEnabled()) {
      cmd.run();
    }
  }, [findCommand]);

  useKeyboardShortcuts(handleAction);
  useDraftCloseGuard(fs.flushNote, reader.persist, onTabClose);
  const closeCurrent = useRef(reader.closeTab);
  closeCurrent.current = reader.closeTab;
  useEffect(() => {
    const close = () => {
      if (!document.querySelector('[role="dialog"], [role="menu"]')) void closeCurrent.current();
    };
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey ||
          !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "w") return;
      event.preventDefault();
      if (!event.repeat) close();
    };
    const native = vaultFiles.isAvailable ? listen("close-current-tab", close).catch(() => undefined) : undefined;
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      void native?.then(stop => stop?.());
    };
  }, []);
  useDesktopPreferences();
  const { prefs, temporary } = useAppearance();
  const target = state.currentKind === "markdown" ? "markdownZoom"
    : state.currentKind === "asset" && isBinaryDocumentPath(state.currentPath) ? "pdfZoom" : null;
  const zoom = useDocumentZoom(target, state.currentPath);

  const currentBinding = state.vaultBindings.find(
    (b) => b.localVaultPath === state.workspace?.rootPath
  );
  const currentVaultSettings = state.workspace ? state.vaultSettings[state.workspace.rootPath] : undefined;
  const isSyncEnabled = !!(
    state.workspace &&
    state.syncToken &&
    currentBinding &&
    currentVaultSettings?.cloudSyncEnabled !== false
  );
  isSyncEnabledRef.current = isSyncEnabled;
  const openedVaultPullKeyRef = useRef<string | null>(null);
  const currentVaultSettingsLoaded = state.workspace
    ? Object.prototype.hasOwnProperty.call(state.vaultSettings, state.workspace.rootPath)
    : false;

  useCloudEvents(sync.pullOnly);

  // Anti-entropy: after a normal pull, diff the server document manifest against
  // local files and repair any drift (also recovers files stranded by a poisoned
  // sync-base). Throttled so frequent ws reconnects don't spam the manifest.
  const lastReconcileAtRef = useRef(0);
  const maybeReconcile = useCallback(async () => {
    if (!state.workspace || !state.syncToken || !currentBinding) return;
    if (currentVaultSettings?.cloudSyncEnabled === false) return;
    const now = Date.now();
    if (now - lastReconcileAtRef.current < 60_000) return;
    lastReconcileAtRef.current = now;
    try { await sync.reconcileDocuments(currentBinding); } catch { /* best-effort */ }
  }, [state.workspace, state.syncToken, currentBinding, currentVaultSettings?.cloudSyncEnabled, sync]);
  const maybeReconcileRef = useRef(maybeReconcile);
  maybeReconcileRef.current = maybeReconcile;

  useEffect(() => {
    const rootPath = state.workspace?.rootPath;
    if (!rootPath || !state.syncToken || !currentBinding) {
      openedVaultPullKeyRef.current = null;
      return;
    }
    if (!currentVaultSettingsLoaded) return;
    if (currentVaultSettings?.cloudSyncEnabled === false) {
      openedVaultPullKeyRef.current = null;
      return;
    }

    const pullKey = `${rootPath}:${currentBinding.workspaceId}`;
    if (openedVaultPullKeyRef.current === pullKey) return;
    openedVaultPullKeyRef.current = pullKey;
    sync.pullOnly({ full: true, reason: "open-vault" })
      .then(() => maybeReconcileRef.current())
      .catch((error) => {
        dispatch({ type: "SET_STATUS", message: msg`Cloud update failed: ${String(error)}` });
      });
  }, [
    state.workspace?.rootPath,
    state.syncToken,
    currentBinding?.workspaceId,
    currentVaultSettingsLoaded,
    currentVaultSettings?.cloudSyncEnabled,
    sync,
    dispatch,
  ]);

  usePeriodicSync(
    useCallback(async () => {
      if (state.workspace && state.syncToken && currentBinding && currentVaultSettings?.cloudSyncEnabled !== false) {
        await sync.syncWorkspaceToWeb({ silent: true });
      }
    }, [state.workspace, state.syncToken, currentBinding, currentVaultSettings?.cloudSyncEnabled, sync]),
    useCallback(async () => {
      if (state.workspace && state.syncToken && currentBinding && currentVaultSettings?.cloudSyncEnabled !== false) {
        await sync.pullOnly();
      }
    }, [state.workspace, state.syncToken, currentBinding, currentVaultSettings?.cloudSyncEnabled, sync]),
    30_000,
    isSyncEnabled,
    state.wsConnected,
  );

  useEffect(() => {
    // Coalesce bursty vault mutations (e.g. dragging several files, rapid
    // folder ops) into a single trailing sync instead of one per operation.
    let debounceTimer: number | undefined;
    const syncAfterTrashChange = () => {
      if (!isSyncEnabledRef.current) return;
      if (debounceTimer !== undefined) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        debounceTimer = undefined;
        void syncWorkspaceToWebRef.current({ silent: true });
      }, 600);
    };
    window.addEventListener("jtype:vault-deleted", syncAfterTrashChange);
    window.addEventListener("jtype:vault-restored", syncAfterTrashChange);
    window.addEventListener("jtype:vault-folder-changed", syncAfterTrashChange);
    return () => {
      if (debounceTimer !== undefined) window.clearTimeout(debounceTimer);
      window.removeEventListener("jtype:vault-deleted", syncAfterTrashChange);
      window.removeEventListener("jtype:vault-restored", syncAfterTrashChange);
      window.removeEventListener("jtype:vault-folder-changed", syncAfterTrashChange);
    };
  }, []);

  useEffect(() => {
    if (!isTauriRuntime()) return;
    if (!state.cloudProfile?.token || !currentBinding?.workspaceId || !state.cloudProfile?.deviceId || currentVaultSettings?.cloudSyncEnabled === false) return;

    invoke("start_cloud_listener", {
      serverUrl: state.cloudProfile.serverUrl,
      token: state.cloudProfile.token,
      workspaceId: currentBinding.workspaceId,
      deviceId: state.cloudProfile.deviceId,
    }).catch(() => {});
    return () => {
      invoke("stop_cloud_listener").catch(() => {});
    };
  }, [state.cloudProfile?.token, currentBinding?.workspaceId, state.cloudProfile?.deviceId, state.cloudProfile?.serverUrl, currentVaultSettings?.cloudSyncEnabled]);

  const workspaceRef = useRef(state.workspace);
  workspaceRef.current = state.workspace;
  const syncRef = useRef(sync);
  syncRef.current = sync;
  // Tracks whether the websocket has connected at least once, so a *reconnect*
  // (vs. the very first connect) can reconcile changes missed while offline.
  const hasConnectedOnceRef = useRef(false);

  useEffect(() => {
    if (!isTauriRuntime()) return;
    const unlistenConnected = listen("cloud:ws-connected", () => {
      dispatch({ type: "SET_WS_CONNECTED", connected: true });
      // The server has no replay queue, so document:changed messages broadcast
      // while we were disconnected are gone. Pull once on reconnect to catch up.
      // (The first connect is skipped — the open-vault full pull covers it.)
      if (hasConnectedOnceRef.current) {
        syncRef.current.pullOnly({ reason: "ws-reconnect" })
          .then(() => maybeReconcileRef.current())
          .catch(() => {});
      }
      hasConnectedOnceRef.current = true;
    });
    const unlistenDisconnected = listen("cloud:ws-disconnected", () => dispatch({ type: "SET_WS_CONNECTED", connected: false }));
    const unlistenSession = listen<string>("cloud:ws-session", (e) => dispatch({ type: "SET_WS_SESSION", sessionId: e.payload }));
    const unlistenActivity = listen<{ msgType: string }>("cloud:ws-activity", (e) =>
      dispatch({ type: "SET_WS_ACTIVITY", msgType: e.payload.msgType })
    );
    const unlistenWorkspaceGone = listen<string>("cloud:workspace-gone", async (e) => {
      const goneWorkspaceId = e.payload;
      console.warn(`[cloud] workspace ${goneWorkspaceId} no longer exists on server`);
      dispatch({ type: "SET_WS_CONNECTED", connected: false });
      try {
        await invoke("unbind_cloud_workspace", {
          workspaceId: goneWorkspaceId,
          vaultPath: workspaceRef.current?.rootPath ?? "",
        });
        if (workspaceRef.current?.rootPath) {
          const settings = {
            cloudSyncEnabled: false,
            syncPromptDismissedAt: null,
            syncDisabledPermanently: false,
          };
          await invoke("save_vault_settings", {
            vaultPath: workspaceRef.current.rootPath,
            settings,
          });
          dispatch({ type: "DISCONNECT_WORKSPACE", workspaceId: goneWorkspaceId, vaultPath: workspaceRef.current.rootPath, settings });
        }
        await syncRef.current.loadVaultBindings();
        dispatch({ type: "SET_STATUS", message: msg`Cloud workspace was deleted. Local files were kept and this vault is now local-only.` });
      } catch (err) {
        console.error("[cloud] failed to unbind gone workspace:", err);
      }
    });
    const unlistenMemberKicked = listen<string>("cloud:member-kicked", async (e) => {
      const kickedWorkspaceId = e.payload;
      console.warn(`[cloud] removed from workspace ${kickedWorkspaceId}`);
      dispatch({ type: "SET_WS_CONNECTED", connected: false });
      try {
        await invoke("unbind_cloud_workspace", {
          workspaceId: kickedWorkspaceId,
          vaultPath: workspaceRef.current?.rootPath ?? "",
        });
        if (workspaceRef.current?.rootPath) {
          const settings = {
            cloudSyncEnabled: false,
            syncPromptDismissedAt: null,
            syncDisabledPermanently: false,
          };
          await invoke("save_vault_settings", {
            vaultPath: workspaceRef.current.rootPath,
            settings,
          });
          dispatch({ type: "DISCONNECT_WORKSPACE", workspaceId: kickedWorkspaceId, vaultPath: workspaceRef.current.rootPath, settings });
        }
        await syncRef.current.loadVaultBindings();
        dispatch({ type: "SET_STATUS", message: msg`You have been removed from this cloud workspace. Local files were kept.` });
      } catch (err) {
        console.error("[cloud] failed to unbind after member removal:", err);
      }
    });
    return () => {
      unlistenConnected.then((fn) => fn());
      unlistenDisconnected.then((fn) => fn());
      unlistenSession.then((fn) => fn());
      unlistenActivity.then((fn) => fn());
      unlistenWorkspaceGone.then((fn) => fn());
      unlistenMemberKicked.then((fn) => fn());
    };
  }, []);

  useEffect(() => {
    if (!isTauriRuntime()) return;
    const unlistenOpenMarkdown = listen<string[]>("open-markdown-files", (event) => {
      const targetFile = event.payload.find((path) => /\.(md|markdown|mdown|mkd)$/i.test(path));
      if (targetFile) void openMarkdownFileRef.current(targetFile);
    });
    return () => {
      unlistenOpenMarkdown.then((fn) => fn());
    };
  }, []);

  useEffect(() => {
    if (!isTauriRuntime() || !state.workspace) return;
    const rootPath = state.workspace.rootPath;
    let cancelled = false;
    (async () => {
      try {
        const { tauri } = await import("../lib/tauri");
        const settings = await tauri.loadVaultSettings(rootPath);
        if (!cancelled) dispatch({ type: "SET_VAULT_SETTINGS", vaultPath: rootPath, settings });
      } catch {
        if (!cancelled) dispatch({ type: "SET_VAULT_SETTINGS", vaultPath: rootPath, settings: null });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [state.workspace?.rootPath, dispatch]);

  useEffect(() => {
    if (isTauriRuntime()) {
      (async () => {
        const { tauri } = await import("../lib/tauri");
        sync.loadCloudProfile();
        sync.loadVaultBindings();
        fs.registerDragDrop();

        let targetFile: string | null = null;
        try {
          const paths = await tauri.initialOpenPaths();
          targetFile = paths.find((p: string) => /\.(md|markdown|mdown|mkd)$/i.test(p)) ?? null;
        } catch { /* no initial paths */ }

        if (active.current.mode !== "empty" || active.current.opening) return;
        if (targetFile) {
          fs.openMarkdownFile(targetFile);
        } else if (state.lastWorkspacePath) {
          await fs.restoreWorkspace(state.lastWorkspacePath, state.lastFilePath);
        } else if (state.lastFilePath) {
          // Restore previous single-file session
          if (isDiagramTextPath(state.lastFilePath)) fs.openDiagramFile(state.lastFilePath);
          else fs.openMarkdownFile(state.lastFilePath);
        }
      })();
    } else {
      dispatch({ type: "SET_STATUS", message: msg`Browser preview mode. Run \`npm run tauri dev\` for desktop file access.` });
    }
  }, []);

  const status = state.statusMessage;
  const statusText = typeof status === "string" ? status :
    Array.isArray(status) ? status.map(part => i18n._(part)).join("") : i18n._(status);

  const showWelcome = state.mode === "empty";
  const showVaultHome = state.mode === "workspace" && !state.currentPath;
  // Sidebar shows whenever a vault is open — including draft mode, so the user
  // can browse/reference notes while writing an untitled draft.
  const sidebarVisible = prefs.showSidebar && Boolean(state.workspace) && state.mode !== "empty" && !state.focusMode;
  // Draft mode renders the editor for an in-memory untitled document (no
  // currentPath yet). Must be checked before the currentPath fallback.
  const showEditor = state.mode === "draft" || Boolean(state.currentPath);

  // Resizable sidebar width (drag the right edge), persisted across launches.
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = Number(localStorage.getItem("jtype.sidebarWidth"));
    return saved >= 200 && saved <= 480 ? saved : 272;
  });
  useEffect(() => {
    localStorage.setItem("jtype.sidebarWidth", String(sidebarWidth));
  }, [sidebarWidth]);

  return (
    <CommandsContext.Provider value={commands}>
      <div className={`${state.mode === "empty" && !state.workspace ? "app-empty" : state.workspace ? "workspace-mode" : "single-file-mode"} ${state.focusMode ? "focus-mode" : ""} h-screen overflow-hidden bg-[#f5f8f6] text-stone-950 antialiased`}>
        <main className="grid h-screen grid-rows-[auto_1fr_auto]">
          <Header />
          <section
            className="relative grid min-h-0"
            style={{ gridTemplateColumns: sidebarVisible ? `${sidebarWidth}px minmax(0,1fr)` : "minmax(0,1fr)" }}
          >
            {sidebarVisible && <Sidebar search={search} tools={tools} />}
            {sidebarVisible && <SidebarResizeHandle width={sidebarWidth} onResize={setSidebarWidth} />}
            {/* The content floats as a single rounded panel that the shell (header,
                sidebar, status bar) wraps around — no divider lines, just a soft
                tinted lift. */}
            <div className="m-2.5 grid min-h-0 grid-cols-1 overflow-hidden rounded-2xl bg-[#fbfdfb] shadow-[0_1px_2px_rgba(20,45,38,0.04),0_16px_38px_-24px_rgba(20,45,38,0.22)] ring-1 ring-black/[0.035]">
              {showWelcome ? <WelcomeScreen /> : showVaultHome ? <VaultHome /> : showEditor ? <EditorShell reader={reader} pdfZoom={prefs.pdfZoom} tools={tools} zoom={zoom} links={search.links} pdfPage={pdfTarget?.path === state.currentPath ? pdfTarget.page : 1} /> : <WelcomeScreen />}
            </div>
          </section>
          <div id="operation-log" className="flex items-center justify-between bg-transparent px-5 pb-1.5 pt-1 text-xs text-[#6b7773]">
            <span className="min-w-0 truncate">{state.opening ? t`Opening...` :
              statusText ||
              (state.currentPath ? t`Opened ${state.currentRelativePath || basename(state.currentPath)}.` :
                state.workspace ? t`Vault opened.` : t`Local-first mode. Files remain on disk.`)}</span>
            <span className="flex shrink-0 items-center gap-3">
              {state.lastRename && state.lastRename.root === state.workspace?.rootPath && !fs.isCloudViewer && (
                <button type="button" className="subtle-button" title={t`Undo rename`} aria-label={t`Undo rename`} onClick={() => void fs.undoRename()}>
                  <ArrowUturnLeftIcon className="size-4" />
                </button>
              )}
              {target && (prefs.showZoom || temporary) && (
                <ZoomControls target={target} value={zoom} onAdjust={delta => adjustZoom(target, delta)}
                  onOpen={() => void openPreferences(dispatch)} />
              )}
              {isSyncEnabled && (
                state.wsConnected ? (
                  <span className="flex items-center gap-1.5 font-medium text-green-600" title={t`Connected`}>
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    {t`Connected`}
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 font-medium text-stone-500" title={t`Cloud workspace connection is offline`}>
                    <SignalSlashIcon className="h-3.5 w-3.5" />
                    {t`Offline`}
                  </span>
                )
              )}
              <AppVersion />
              {state.activeConflicts.length > 0 && (
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 transition hover:bg-amber-200"
                  onClick={() => dispatch({ type: "SET_CONFLICT_DIALOG", open: true })}
                >
                  <ExclamationTriangleIcon className="h-3 w-3" />
                  {state.activeConflicts.length} conflict{state.activeConflicts.length > 1 ? "s" : ""}
                </button>
              )}
            </span>
          </div>
        </main>
        <CommandPalette />
        <QuickSwitcher />
        <ChooseNote links={search.links} />
        <WritingDialog tools={tools} />
        <NewResourceDialog onViewNotes={() => search.show("table")} />
        <AccountDialog />
        <ConflictDialog />
        <DraftNotice {...recovery} />
        <DiskConflictDialog key={state.currentPath} onSavedCopy={recovery.savedCopy} />
        <UpdateBanner />
      </div>
    </CommandsContext.Provider>
  );
}

function useApp() {
  const state = React.useContext(AppStateContext);
  const dispatch = React.useContext(AppDispatchContext);
  return { state, dispatch };
}
