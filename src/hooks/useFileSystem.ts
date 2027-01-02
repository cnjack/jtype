import { historyFor } from "../lib/noteHistory";
import { flushSync } from "react-dom";
import { useContext, useCallback, useRef } from "react";
import { open, save } from "@tauri-apps/plugin-dialog";
import { openPath } from "@tauri-apps/plugin-opener";
import { getCurrentWebview } from "@tauri-apps/api/webview";
import { msg, t } from "@lingui/core/macro";
import { LatestStateContext, useAppDispatch, useAppState } from "../app/AppState";
import { usePrompt, useConfirm } from "@shared/components/PromptDialogContext";
import { tauri } from "../lib/tauri";
import { flushCanvas } from "@shared/lib/pendingCanvas";
import { httpRequest } from "@shared/lib/http";
import { basename, isMarkdownPath, relativePathFromWorkspace, normalizePath } from "../lib/utils";
import { isEditableResourcePath, isDiagramTextPath, isViewableAssetPath } from "@shared/lib/fileTypes";
import { writeFrontmatter, titleFromMarkdown } from "@shared/lib/frontmatter";
import type { RecentItem, FileTreeNode, BoardConfig } from "../lib/types";
import { markdownNodes } from "../lib/utils";
import { keepNoteExtension, rewriteNoteLinks } from "@shared/lib/noteLinks";
import type { NoteRename, CloudDocument } from "../lib/types";
import { syncsAsDocument } from "@shared/lib/fileTypes";
import { checkedRenameRequest, planCloudRename } from "@shared/lib/cloudRename";
import { movedPaths, syncIdentities, withVaultSync } from "../lib/vaultMoves";
import { appStorage } from "../lib/storage";
import type { AICommandProposal } from "../lib/aiCommands";

// Editor, autosave and navigation instantiate separate hooks in one window.
// Wait for the preceding write to publish its actual disk revision before
// deciding whether an undo back to the original text needs a second write.
const pendingNoteWrites = new Map<string, Promise<unknown>>();
export function hasPendingWrite(path: string) { return pendingNoteWrites.has(path); }

export function useFileSystem(onAfterSave?: (content: string) => Promise<void> | void) {
  const dispatch = useAppDispatch();
  const state = useAppState();
  const prompt = usePrompt();
  const confirm = useConfirm();
  const onAfterSaveRef = useRef(onAfterSave);
  onAfterSaveRef.current = onAfterSave;
  const currentVaultSettings = state.workspace ? state.vaultSettings[state.workspace.rootPath] : undefined;
  const currentVaultBinding = state.workspace
    ? state.vaultBindings.find((binding) => binding.localVaultPath === state.workspace?.rootPath)
    : null;
  const isCloudViewer = Boolean(currentVaultBinding?.workspaceRole === "viewer" && currentVaultSettings?.cloudSyncEnabled !== false);

  /** Returns cloud REST context for the current vault, or null if sync is not active. */
  const getCloudContext = useCallback(() => {
    if (!state.workspace || !state.syncToken) return null;
    const vaultSettings = state.vaultSettings[state.workspace.rootPath];
    if (vaultSettings?.cloudSyncEnabled === false) return null;
    const binding = state.vaultBindings.find((item) => item.localVaultPath === state.workspace?.rootPath);
    if (!binding || !state.cloudProfile?.token) return null;
    const serviceUrl = (state.serviceUrl || state.cloudProfile?.serverUrl || "http://localhost:13345").trim().replace(/\/$/, "");
    return {
      serviceUrl,
      token: state.syncToken,
      workspaceId: binding.workspaceId,
      deviceId: state.cloudProfile?.deviceId ?? "desktop",
    };
  }, [state.workspace, state.syncToken, state.vaultBindings, state.vaultSettings, state.cloudProfile, state.serviceUrl]);

  const latest = useContext(LatestStateContext);
  const cloudRest = useCallback(async (path: string, method: string, body?: Record<string, unknown>) => {
    const ctx = getCloudContext();
    if (!ctx) return;
    const response = await httpRequest(`${ctx.serviceUrl}/api/v1/workspaces/${ctx.workspaceId}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ctx.token}`,
        "x-device-id": ctx.deviceId,
        "x-client-type": "desktop",
        ...(state.wsSessionId ? { "x-session-id": state.wsSessionId } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!response.ok) throw new Error(t`Cloud request failed` + " (" + response.status + ")");
    return response;
  }, [getCloudContext, state.wsSessionId]);

  const uploadCreation = useCallback((relativePath: string, content: string) => withVaultSync(async () => {
    const root = state.workspace?.rootPath;
    const binding = currentVaultBinding;
    const stillBound = () => root && binding && latest.current.workspace?.rootPath === root &&
      latest.current.syncToken === state.syncToken && latest.current.vaultSettings[root]?.cloudSyncEnabled !== false &&
      latest.current.vaultBindings.some(b => b.workspaceId === binding.workspaceId && b.localVaultPath === root);
    if (!root || !binding || !stillBound()) return;
    const reply = await cloudRest("/documents/save", "POST", { relativePath, title: "", content, createOnly: true });
    if (!reply) return;
    const stored = await reply.json();
    if (!stillBound() || !stored.documentId || stored.relativePath !== relativePath || stored.content !== content) return;
    await tauri.saveSyncBases(root, [{ relativePath, content }]);
    syncIdentities(binding).update([stored]);
  }), [cloudRest, currentVaultBinding, state.workspace, state.syncToken]);

  const saveActive = useRef<(contentOverride?: string) => Promise<unknown>>(async () => false);
  const flushNote = useCallback(async () => {
    flushCanvas();
    const before = latest.current;
    if (before.isDraft || !before.currentPath || (before.currentKind !== "markdown" && before.currentKind !== "diagram") || (!before.isDirty && !hasPendingWrite(before.currentPath))) return true;
    if (before.diskConflict || !(await saveActive.current())) return false;
    flushCanvas();
    return latest.current.currentPath === before.currentPath && latest.current.editorContent === before.editorContent;
  }, []);

  function stillEditing(start: typeof state) {
    flushCanvas();
    const now = latest.current;
    return start.workspace?.rootPath === now.workspace?.rootPath && start.currentPath === now.currentPath &&
      start.isDraft === now.isDraft && start.editorContent === now.editorContent;
  }

  const leaveNote = useCallback(async (destination: "file" | "home" = "file") => {
    if (!(await flushNote())) return false;
    const before = latest.current;
    if (before.isDraft && before.editorContent.trim() !== "") {
      const message = destination === "home" ? t`Discard this untitled document?` : t`Discard this untitled document and open another file?`;
      const ok = await confirm(message, {
        title: t`Discard draft`,
        destructive: true,
      });
      if (!ok || !latest.current.isDraft || before.editorContent !== latest.current.editorContent) return false;
    }
    return true;
  }, [confirm, flushNote]);

  // The provider owns the active read across hooks. Check both its identity
  // and the editor snapshot before committing a result or surfacing a failure.
  const runOpen = useCallback(async <T,>(
    read: () => Promise<T>, commit: (value: T) => void,
    approved = false, valid: () => boolean = () => true,
  ) => {
    if ((!approved && !(await leaveNote())) || !valid()) return;
    const id = Symbol();
    const start = latest.current;
    const isCurrent = () => valid() && stillEditing(start) && latest.current.opening?.id === id;
    try {
      // Let the disk read overlap the loading-state render.
      const pending = read();
      flushSync(() => dispatch({ type: "BEGIN_OPEN", id, valid }));
      const value = await pending;
      if (!isCurrent()) return;
      // Startup may immediately restore a document in the newly committed vault.
      flushSync(() => commit(value));
      return value;
    } catch (error) {
      if (isCurrent()) dispatch({ type: "SET_STATUS", message: msg`Could not open: ${String(error)}` });
    } finally {
      dispatch({ type: "END_OPEN", id });
    }
  }, [dispatch, leaveNote, latest]);

  const openTextFile = useCallback(async (kind: "markdown" | "diagram", path: string, relativePath: string, approved: boolean, valid?: () => boolean) => {
    const result = await runOpen(
      () => kind === "markdown" ? tauri.readFile(path) : tauri.readDiagramFile(path),
      content => {
        const root = latest.current.workspace?.rootPath;
        const relative = relativePath || (root ? relativePathFromWorkspace(path, root) : "");
        if (root && !relative) dispatch({ type: "CLOSE_WORKSPACE" });
        dispatch({ type: "OPEN_FILE", path, relativePath: relative, content, kind });
        addRecent({ kind: "file", name: basename(path), path });
      }, approved, valid,
    );
    return result !== undefined;
  }, [dispatch, latest, runOpen]);

  const openMarkdownFile = useCallback(async (path: string, relativePath = "", approved = false, valid?: () => boolean) =>
    isMarkdownPath(path) && openTextFile("markdown", path, relativePath, approved, valid), [openTextFile]);

  const openDiagramFile = useCallback(async (path: string, relativePath = "", approved = false, valid?: () => boolean) =>
    openTextFile("diagram", path, relativePath, approved, valid), [openTextFile]);

  const chooseMarkdownFile = useCallback(async () => {
    if (!tauri.isAvailable) return;
    try {
      const selected = await open({
        multiple: false,
        directory: false,
        filters: [{ name: "Markdown", extensions: ["md", "markdown", "mdown", "mkd"] }],
      });
      if (!selected) return;
      const selectedPath = Array.isArray(selected) ? selected[0] : selected;
      if (selectedPath) await openMarkdownFile(selectedPath);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    }
  }, [dispatch, openMarkdownFile]);

  const chooseWorkspaceFolder = useCallback(async () => {
    if (!tauri.isAvailable) return;
    try {
      const selected = await open({ multiple: false, directory: true });
      if (!selected) return;
      const selectedPath = Array.isArray(selected) ? selected[0] : selected;
      if (selectedPath) await openWorkspace(selectedPath);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    }
  }, [dispatch]);

  const loadVault = useCallback(async (path?: string, restorePath?: string) => {
    const result = await runOpen(async () => {
      const workspace = await (path === undefined ? tauri.openDefaultVault() : tauri.openWorkspace(path));
      // Restore only after the vault has opened and supplied its actual root.
      // A missing note must still leave the vault accessible.
      if (typeof restorePath !== "string" || !restorePath) return { workspace };
      const relativePath = relativePathFromWorkspace(restorePath, workspace.rootPath);
      const kind = isDiagramTextPath(restorePath) ? "diagram" : isMarkdownPath(restorePath) ? "markdown" : null;
      if (!kind || !relativePath || relativePath.split("/").includes("..")) return { workspace };
      try {
        const content = await (kind === "markdown" ? tauri.readFile(restorePath) : tauri.readDiagramFile(restorePath));
        const note = { type: "OPEN_FILE", path: restorePath, relativePath, kind, content } as const;
        return { workspace, note };
      } catch (error) {
        return { workspace, error: String(error) };
      }
    }, ({ workspace, note, error }) => {
      dispatch({ type: "OPEN_WORKSPACE", workspace });
      addRecent({ kind: "workspace", name: workspace.name, path: workspace.rootPath });
      if (note) {
        dispatch(note);
        addRecent({ kind: "file", name: basename(note.path), path: note.path });
      } else if (error !== undefined) {
        dispatch({ type: "SET_STATUS", message: msg`Could not open: ${String(error)}` });
      } else {
        dispatch({ type: "SET_STATUS", message: path === undefined
          ? (workspace.metadataCreated ? msg`Default vault created.` : msg`Default vault opened.`)
          : (workspace.metadataCreated ? msg`Vault opened and .jtype metadata created.` : msg`Vault opened.`) });
      }
    });
    return result?.workspace;
  }, [dispatch, runOpen]);
  const openWorkspace = useCallback((path: string) => loadVault(path), [loadVault]);
  const openDefaultVault = useCallback(async () => {
    if (tauri.isAvailable) await loadVault();
  }, [loadVault]);

  // Promote a draft into a file inside the current workspace. Mirrors
  // createDocument() but writes the draft's existing content and dispatches
  // COMMIT_DRAFT (not OPEN_FILE) so we don't re-read the file from disk.
  const commitDraftToWorkspace = useCallback(async (relativePath: string, baseDir = "") => {
    if (!state.workspace) return;
    if (!state.isDraft) return;
    let trimmed = relativePath.trim();
    if (!trimmed) return;
    if (!isMarkdownPath(trimmed)) {
      trimmed = `${trimmed}.md`;
    }
    // Bare names are created in the active folder (where the user is), not the root.
    if (baseDir && !trimmed.includes("/")) {
      trimmed = `${baseDir.replace(/\/+$/, "")}/${trimmed}`;
    }
    const content = state.editorContent;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      dispatch({ type: "SET_STATUS", message: msg`Saving...` });
      // createEntry writes an empty placeholder + guards against name collisions.
      const workspace = await tauri.createEntry(state.workspace.rootPath, trimmed, "markdown");
      const saved = await tauri.writeFile(`${workspace.rootPath}/${trimmed}`, content, "");
      if (latest.current.workspace?.rootPath !== workspace.rootPath) return;
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      if (saved === false || !latest.current.isDraft || latest.current.editorContent !== content) {
        dispatch({ type: "SET_STATUS", message: saved === false ? msg`File changed on disk` : msg`Draft changed during save. Check the new file.` });
        return;
      }
      dispatch({ type: "COMMIT_DRAFT", path: `${workspace.rootPath}/${trimmed}`, relativePath: trimmed });
      addRecent({ kind: "file", name: basename(`${workspace.rootPath}/${trimmed}`), path: `${workspace.rootPath}/${trimmed}` });
      dispatch({ type: "SET_STATUS", message: msg`Saved ${trimmed}.` });
      // Notify cloud so web clients see the new document immediately.
      if (tauri.isAvailable && getCloudContext()) {
        try {
          await uploadCreation(trimmed, content);
        } catch (e) {
          dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(e)}` });
          return;
        }
      }
      await onAfterSaveRef.current?.(content);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, state.workspace, state.isDraft, state.editorContent, getCloudContext, uploadCreation]);

  // "Save as" for a draft. Inside a workspace, open the NewResourceDialog so
  // the user picks a name/folder with the familiar vault UX. Outside any
  // workspace (empty/single-file origin), fall back to the OS save() dialog.
  const saveDraftAs = useCallback(async () => {
    if (!state.isDraft) return;
    if (state.workspace) {
      dispatch({ type: "SET_CREATE_NOTE_DIALOG", open: true, fromDraft: true });
      return;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const selected = await save({
        defaultPath: "Untitled.md",
        filters: [{ name: "Markdown", extensions: ["md", "markdown", "mdown", "mkd"] }],
      });
      if (!selected) {
        dispatch({ type: "SET_LOADING", isLoading: false });
        return;
      }
      dispatch({ type: "SET_STATUS", message: msg`Saving...` });
      await tauri.writeFile(selected, state.editorContent);
      // No workspace is open in this branch (the workspace branch returns early
      // above), so the saved file is a standalone single file with no relative path.
      dispatch({ type: "COMMIT_DRAFT", path: selected, relativePath: "" });
      addRecent({ kind: "file", name: basename(selected), path: selected });
      dispatch({ type: "SET_STATUS", message: msg`Saved ${basename(selected)}.` });
      await onAfterSaveRef.current?.(state.editorContent);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, state.isDraft, state.workspace, state.editorContent]);

  // `contentOverride` lets a canvas editor (Excalidraw) hand us the latest
  // serialized scene synchronously on Ctrl+S, bypassing its onChange debounce so
  // we never persist a stale snapshot.
  const writeCurrentFile = useCallback(async (contentOverride?: string) => {
    // A draft has no disk path yet — route to the "save as" flow instead of
    // silently no-op'ing (which the old `if (!state.currentPath) return` did).
    if (state.isDraft) return saveDraftAs();
    if (!state.currentPath) return;
    const isMarkdownDoc = state.currentKind === "markdown";
    // Editable diagram resources (Mermaid `.mmd`, Excalidraw) save as text too.
    const isEditableDiagram = state.currentKind === "diagram" && isEditableResourcePath(state.currentPath);
    if (!isMarkdownDoc && !isEditableDiagram) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    const content = contentOverride ?? state.editorContent;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      dispatch({ type: "SET_STATUS", message: msg`Saving...` });
      // Sync the override into state first so SAVE_FILE clears the dirty flag
      // against the content we're actually writing to disk.
      if (contentOverride !== undefined && contentOverride !== state.editorContent) {
        dispatch({ type: "SET_EDITOR_CONTENT", content });
      }
      if (isMarkdownDoc) {
        const written = await tauri.writeFile(state.currentPath, content, state.originalContent);
        if (written === false) {
          const disk = await tauri.readFile(state.currentPath);
          dispatch({ type: "DISK_CONFLICT", conflict: { path: state.currentPath, disk } });
          dispatch({ type: "SET_STATUS", message: msg`File changed on disk` });
          return false;
        }
        if (content !== state.originalContent) {
          await historyFor(state.currentPath, state.originalContent).catch(error => console.warn("History unavailable", error));
        }
      } else {
        await tauri.writeDiagramFile(state.currentPath, content);
      }
      flushSync(() => dispatch({ type: "SAVE_FILE", path: state.currentPath, content, base: state.originalContent }));
      dispatch({ type: "SET_STATUS", message: msg`Saved ${state.currentRelativePath || basename(state.currentPath)}.` });
      // Local success must not be undone by an offline cloud.
      void Promise.resolve(onAfterSaveRef.current?.(content)).catch(error => {
        dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
      });
      return true;
    } catch (error) {
      if (isMarkdownDoc) {
        const disk = await tauri.readFile(state.currentPath).catch(() => null);
        dispatch({ type: "DISK_CONFLICT", conflict: { path: state.currentPath, disk, error: String(error) } });
      }
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.originalContent, saveDraftAs, state.isDraft, state.currentPath, state.currentKind, state.editorContent, state.currentRelativePath]);

  const saveCurrentFile = useCallback(async (override?: string): Promise<unknown> => {
    const { currentPath: path, currentKind, isDraft, editorContent } = state;
    if (!path || currentKind !== "markdown" || isDraft) return writeCurrentFile(override);
    const existing = pendingNoteWrites.get(path);
    if (existing) {
      if (!(await existing)) return false;
      const now = latest.current;
      if (now.currentPath !== path || now.editorContent !== editorContent || now.diskConflict) return false;
      if (!now.isDirty && (override === undefined || override === now.originalContent)) return true;
      return saveActive.current(override);
    }
    const writing = writeCurrentFile(override);
    pendingNoteWrites.set(path, writing);
    try {
      return await writing;
    } finally {
      if (pendingNoteWrites.get(path) === writing) pendingNoteWrites.delete(path);
    }
  }, [state.currentPath, state.currentKind, state.editorContent, state.isDraft, writeCurrentFile]);

  saveActive.current = saveCurrentFile;

  const exportCurrentMarkdown = useCallback(async () => {
    if (!state.currentPath || state.currentKind !== "markdown") return;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const defaultName = basename(state.currentPath).replace(/\.(md|markdown|mdown|mkd)$/i, ".md");
      const selected = await save({
        defaultPath: defaultName,
        filters: [{ name: "Markdown", extensions: ["md", "markdown", "mdown", "mkd"] }],
      });
      if (!selected) return;
      await tauri.writeFile(selected, state.editorContent);
      dispatch({ type: "SET_STATUS", message: msg`Exported Markdown to ${selected}.` });
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, state.currentPath, state.currentKind, state.editorContent]);

  const createDocument = useCallback(async (relativePath: string, baseDir = "") => {
    if (!state.workspace || !relativePath.trim()) return;
    if (isCloudViewer || !(await leaveNote())) return;
    const before = latest.current;
    if (before.workspace?.rootPath !== state.workspace.rootPath) return;
    let trimmed = relativePath.trim();
    if (!trimmed) return;
    if (!isMarkdownPath(trimmed)) {
      trimmed = `${trimmed}.md`;
    }
    // Bare names are created in the active folder (where the user is), not the root.
    if (baseDir && !trimmed.includes("/")) {
      trimmed = `${baseDir.replace(/\/+$/, "")}/${trimmed}`;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const workspace = await tauri.createEntry(state.workspace.rootPath, trimmed, "markdown");
      if (latest.current.workspace?.rootPath !== workspace.rootPath) return;
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      if (stillEditing(before) &&
          await openMarkdownFile(`${workspace.rootPath}/${trimmed}`, trimmed, true)) {
        if (before.editorMode === "preview") dispatch({ type: "SET_EDITOR_MODE", mode: "write" });
        requestAnimationFrame(() => document.getElementById("editor")?.focus());
      }
      // Notify cloud via REST so web clients see the new document immediately.
      if (tauri.isAvailable && getCloudContext()) {
        try {
          const content = await tauri.readFile(`${workspace.rootPath}/${trimmed}`);
          console.log("[createDoc] calling /documents/save for:", trimmed);
          await uploadCreation(trimmed, content);
          console.log("[createDoc] /documents/save completed for:", trimmed);
        } catch (e) {
          dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(e)}` });
        }
      }
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace, openMarkdownFile, leaveNote, getCloudContext, uploadCreation]);

  /**
   * Create a new diagram resource (Mermaid `.mmd`, Excalidraw `.excalidraw`, …)
   * with starter content and open it in-pane. `relativePath` must already carry
   * the correct extension.
   */
  const createDiagram = useCallback(async (relativePath: string, starter = "", baseDir = "") => {
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    let trimmed = relativePath.trim();
    if (!trimmed) return;
    if (baseDir && !trimmed.includes("/")) {
      trimmed = `${baseDir.replace(/\/+$/, "")}/${trimmed}`;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      if (!(await leaveNote())) return;
      const start = latest.current;
      if (start.workspace?.rootPath !== state.workspace.rootPath) return;
      const workspace = await tauri.createEntry(state.workspace.rootPath, trimmed, "diagram");
      const fullPath = `${workspace.rootPath}/${trimmed}`;
      if (starter) await tauri.writeDiagramFile(fullPath, starter);
      if (latest.current.workspace?.rootPath !== workspace.rootPath) return;
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      if (stillEditing(start)) await openDiagramFile(fullPath, trimmed, true);
      // Notify cloud so web clients see the new file immediately.
      if (tauri.isAvailable && getCloudContext()) {
        try {
          const content = await tauri.readDiagramFile(fullPath);
          await uploadCreation(trimmed, content);
        } catch (error) { dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` }); }
      }
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace, openDiagramFile, getCloudContext, uploadCreation]);

  /**
   * Create a new `.board` view file (kanban over card-notes) and open it in-pane.
   * The board's cards are ordinary `.md` notes with `board: <id>` frontmatter.
   */
  const createBoard = useCallback(async (name: string, baseDir = "") => {
    if (!(await leaveNote())) return;
    const start = latest.current;
    if (start.workspace?.rootPath !== state.workspace?.rootPath) return;
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    const trimmed = name.trim();
    if (!trimmed) return;
    const dir = baseDir ? `${baseDir.replace(/\/+$/, "")}/` : "";
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const id = `b_${Math.random().toString(36).slice(2, 10)}`;
      const config: BoardConfig = {
        id,
        title: trimmed,
        groupBy: "status",
        columns: [
          { key: "todo", name: t`To do` },
          { key: "doing", name: t`Doing` },
          { key: "done", name: t`Done` },
        ],
      };
      const relativePath = `${dir}${trimmed}.board`;
      const workspace = await tauri.createBoard(
        state.workspace.rootPath,
        relativePath,
        JSON.stringify(config, null, 2),
      );
      if (latest.current.workspace?.rootPath !== workspace.rootPath) return;
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      if (!stillEditing(start)) return;
      const node: FileTreeNode = {
        name: `${trimmed}.board`,
        path: `${workspace.rootPath}/${relativePath}`,
        relativePath,
        kind: "board",
        children: [],
      };
      dispatch({ type: "SELECT_TREE_NODE", node });
      dispatch({ type: "SET_STATUS", message: msg`Created board ${trimmed}.` });
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace]);

  /**
   * Import a binary asset (image, PDF) from disk into the current vault and open
   * it in the read-only resource viewer. Local-only for now (no cloud upload).
   */
  const importAsset = useCallback(async (targetFolder = "") => {
    if (!tauri.isAvailable || !state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    try {
      const selected = await open({
        multiple: false,
        directory: false,
        filters: [
          {
            name: t`Files`,
            extensions: [
              "png", "jpg", "jpeg", "gif", "webp", "svg", "pdf",
              "drawio", "excalidraw", "mmd", "mermaid", "json", "yaml", "yml",
            ],
          },
        ],
      });
      if (!selected) return;
      const sourcePath = Array.isArray(selected) ? selected[0] : selected;
      if (!sourcePath) return;
      const fileName = basename(sourcePath);
      const relativePath = targetFolder ? `${targetFolder.replace(/\/+$/, "")}/${fileName}` : fileName;
      // Diagram resources (Mermaid/Draw.io/Excalidraw/Swagger) are text files with
      // their own viewer; recognized images/PDFs are binary assets. Anything else
      // (e.g. a non-Swagger .json/.yaml) wouldn't appear in the tree, so reject it
      // rather than copy an invisible orphan into the vault.
      const isDiagram = isDiagramTextPath(relativePath);
      if (!isDiagram && !isViewableAssetPath(relativePath)) {
        dispatch({ type: "SET_STATUS", message: msg`Can not import ${fileName}: unsupported file type.` });
        return;
      }
      dispatch({ type: "SET_LOADING", isLoading: true });
      if (!(await leaveNote())) return;
      const start = latest.current;
      if (start.workspace?.rootPath !== state.workspace.rootPath) return;
      const bytes = await tauri.readBinaryFile(sourcePath);
      await tauri.createEntry(state.workspace.rootPath, relativePath, isDiagram ? "diagram" : "asset");
      const destPath = `${state.workspace.rootPath}/${relativePath}`;
      await tauri.writeBinaryFile(destPath, Array.from(bytes));
      const workspace = await tauri.openWorkspace(state.workspace.rootPath);
      if (latest.current.workspace?.rootPath !== workspace.rootPath) return;
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      if (!stillEditing(start)) return;
      if (isDiagram) {
        await openDiagramFile(destPath, relativePath, true);
      } else {
        const node: FileTreeNode = { name: fileName, path: destPath, relativePath, kind: "asset", children: [] };
        dispatch({ type: "SELECT_TREE_NODE", node });
      }
      dispatch({ type: "SET_STATUS", message: msg`Imported ${relativePath}.` });
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace, openDiagramFile]);

  const applyRename = useCallback((plan: NoteRename, undo: boolean) => withVaultSync(async () => {
    const { root, from, to, edits } = plan;
    const before = latest.current;
    if (before.workspace?.rootPath !== root || isCloudViewer || before.isDirty) return;
    const binding = before.vaultBindings.find(b => b.localVaultPath === root);
    const linked = binding && before.vaultSettings[root]?.cloudSyncEnabled !== false && syncsAsDocument(from);
    let accepted: CloudDocument[] | undefined;
    if (linked) {
      const ctx = getCloudContext();
      const retry = t`Sync changes before renaming this note.`;
      const active = () => latest.current.workspace?.rootPath === root && !latest.current.isDirty &&
        latest.current.syncToken === ctx?.token && latest.current.vaultSettings[root]?.cloudSyncEnabled !== false &&
        latest.current.vaultBindings.some(b => b.localVaultPath === root && b.workspaceId === binding.workspaceId && b.workspaceRole !== "viewer");
      if (!ctx || ctx.workspaceId !== binding.workspaceId || !active()) throw new Error(retry);
      const post = async (path: string, body: unknown) => {
        const response = await httpRequest(ctx.serviceUrl + "/api/v1/workspaces/" + ctx.workspaceId + path, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + ctx.token,
            "x-device-id": ctx.deviceId, "x-client-type": "desktop",
            ...(before.wsSessionId ? { "x-session-id": before.wsSessionId } : {}) },
          body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(retry + " (" + response.status + ")");
        return response.json();
      };
      const snapshot = await post("/sync/pull", { sinceClock: 0 }) as { documents: CloudDocument[] };
      const remote = planCloudRename(snapshot.documents, from, to);
      const ids = syncIdentities(binding);
      const request = remote && checkedRenameRequest(edits, remote, undo);
      if (!request || (ids.id(from) && ids.id(from) !== request.documentId) ||
          request.snapshot.some(item => (item.content !== undefined && ids.id(item.relativePath) &&
            ids.id(item.relativePath) !== item.documentId))) throw new Error(retry);
      if (!isMarkdownPath(from)) {
        const source = snapshot.documents.find(d => d.relativePath === from);
        if (!source || source.content !== await tauri.readFile(root + "/" + from)) throw new Error(retry);
      }
      await tauri.renameEntry(root, from, to, edits, true);
      if (!active()) throw new Error(retry);
      accepted = await post("/documents/rename", request) as CloudDocument[];
      if (!Array.isArray(accepted) || !accepted.some(d => d.documentId === request.documentId && d.relativePath === to) ||
          !active()) throw new Error(retry);
    }
    const workspace = await tauri.renameEntry(root, from, to, edits);
    movedPaths(root, from, to);
    if (latest.current.workspace?.rootPath !== root) return;
    dispatch({ type: "UPDATE_WORKSPACE", workspace });
    dispatch({ type: "RENAME_COMPLETED", plan, undo });
    if (accepted && binding) {
      syncIdentities(binding).update(accepted, [from]);
      await tauri.saveSyncBases(root, accepted.map(({ relativePath, content }) => ({ relativePath, content })));
      await tauri.deleteSyncBases(root, [from]);
    }
    dispatch({ type: "SET_STATUS", message: msg`Renamed ${from} → ${to}` });
    window.dispatchEvent(new CustomEvent("jtype:vault-folder-changed"));
  }), [dispatch, isCloudViewer, getCloudContext]);

  const undoRename = useCallback(async () => {
    if (!state.lastRename || isCloudViewer || !(await flushNote())) return;
    const { root, from, to, edits } = state.lastRename;
    if (root !== latest.current.workspace?.rootPath) return;
    try {
      await applyRename({ root, from: to, to: from, edits: edits.map(e => ({
        ...e, relativePath: e.relativePath === from ? to : e.relativePath, before: e.after, after: e.before,
      })) }, true);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    }
  }, [state.lastRename, isCloudViewer, flushNote, applyRename, dispatch]);

  const renameEntry = useCallback(async (from: string, requested: string) => {
    if (!state.workspace || isCloudViewer || !(await flushNote())) return;
    const root = state.workspace.rootPath;
    if (!requested.trim()) return;
    const to = keepNoteExtension(from, requested.trim());
    if (to === from) return;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const edits: NoteRename["edits"] = [];
      if (isMarkdownPath(from)) {
        const nodes = markdownNodes(state.workspace.entries);
        const paths = nodes.map(n => n.relativePath);
        if (paths.includes(to)) throw new Error(t`A note already exists at this path.`);
        for (const node of nodes) {
          const before = await tauri.readFile(node.path);
          const { content, count } = rewriteNoteLinks(before, node.relativePath, from, to, paths);
          if (count || node.relativePath === from) edits.push({ relativePath: node.relativePath, before, after: content, count });
        }
        if (!edits.some(e => e.relativePath === from)) throw new Error(t`File changed on disk`);
        const linked = edits.filter(e => e.count > 0);
        if (linked.length) {
          const count = linked.reduce((sum, e) => sum + e.count, 0);
          const files = linked.length;
          const list = linked.map(e => e.relativePath + "  ·  " + e.count).join("\n");
          const ok = await confirm(from + " → " + to + "\n\n" + t`Links: ${count} · Files: ${files}` + "\n" + list, {
            title: t`Review linked notes`, confirmLabel: t`Rename and update links`,
          });
          if (!ok) return;
        }
      }
      await applyRename({ root, from, to, edits }, false);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, state.workspace, isCloudViewer, flushNote, applyRename, confirm]);

  const renameCurrentEntry = useCallback(async () => {
    if (!state.workspace || !state.currentRelativePath) return;
    const from = state.currentRelativePath;
    const next = (await prompt(t`Move or rename path`, from))?.trim();
    if (next && next !== from) await renameEntry(from, next);
  }, [state.workspace, state.currentRelativePath, renameEntry, prompt]);

  const deleteEntry = useCallback(async (relativePath: string) => {
    if (!(await flushNote())) return;
    if (!state.workspace || !relativePath) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    const confirmed = await confirm(t`Move ${relativePath} to trash?`, { title: t`Move to trash` });
    if (!confirmed) return;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const workspace = await tauri.trashEntry(state.workspace.rootPath, relativePath);
      removeRecentEntry(state.workspace.rootPath, relativePath);
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      if (state.currentRelativePath === relativePath || state.currentRelativePath.startsWith(`${relativePath}/`)) {
        dispatch({ type: "CLEAR_DOCUMENT" });
      }
      dispatch({ type: "SET_STATUS", message: msg`Moved to trash.` });
      window.dispatchEvent(new CustomEvent("jtype:vault-deleted", { detail: { relativePath } }));
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace, state.currentRelativePath]);

  const deleteCurrentEntry = useCallback(async () => {
    if (!state.currentRelativePath) return;
    await deleteEntry(state.currentRelativePath);
  }, [state.currentRelativePath, deleteEntry]);

  const listTrash = useCallback(async () => {
    if (!state.workspace) return [];
    try {
      return await tauri.listTrash(state.workspace.rootPath);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
      return [];
    }
  }, [dispatch, state.workspace]);

  const restoreTrashItem = useCallback(async (trashId: string) => {
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      // Find the cloud trash ID and relativePath before restoring.
      // Metadata stores cloud items with trashId = `cloud_${id}`, so we must
      // look up via relativePath from the local trash list first.
      let cloudTrashId: string | undefined;
      let relPath: string | undefined;
      if (tauri.isAvailable) {
        try {
          const localItems = await tauri.listTrash(state.workspace.rootPath);
          const localItem = localItems.find((i) => i.trashId === trashId);
          relPath = localItem?.relativePath;
          if (relPath) {
            const meta = await tauri.loadTrashMetadata(state.workspace.rootPath);
            const cloudItem = meta.items.find(
              (i) => i.relativePath === relPath && i.source === "cloud"
            );
            cloudTrashId = cloudItem?.cloudTrashId;
          }
        } catch { /* ignore */ }
      }
      const workspace = await tauri.restoreFromTrash(state.workspace.rootPath, trashId);
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      dispatch({ type: "SET_STATUS", message: msg`Restored from trash.` });
      // Notify cloud via REST for real-time sync across clients
      if (tauri.isAvailable && cloudTrashId) {
        try {
          await cloudRest(`/trash/${cloudTrashId}/restore`, "POST", {});
        } catch { /* non-critical */ }
      }
      // Clean up local trash metadata (match by relativePath so cloud entries are removed too)
      if (tauri.isAvailable) {
        try {
          const meta = await tauri.loadTrashMetadata(state.workspace.rootPath);
          if (relPath) {
            meta.items = meta.items.filter(
              (i) => !(i.relativePath === relPath && (i.trashId === trashId || i.source === "cloud")),
            );
          } else {
            meta.items = meta.items.filter((i) => i.trashId !== trashId);
          }
          await tauri.saveTrashMetadata(state.workspace.rootPath, meta);
        } catch { /* non-critical */ }
      }
      window.dispatchEvent(new CustomEvent("jtype:vault-restored"));
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace]);

  const emptyTrash = useCallback(async () => {
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    const confirmed = await confirm(t`Empty trash permanently?`, { title: t`Empty trash`, destructive: true });
    if (!confirmed) return;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      await tauri.emptyTrash(state.workspace.rootPath);
      dispatch({ type: "SET_STATUS", message: msg`Trash emptied.` });
      // Notify cloud via REST for real-time sync across clients
      if (tauri.isAvailable) {
        try {
          await cloudRest("/trash", "DELETE");
        } catch { /* non-critical */ }
      }
      // Clean up local trash metadata and refresh workspace
      if (tauri.isAvailable) {
        try {
          const meta = await tauri.loadTrashMetadata(state.workspace.rootPath);
          meta.pendingTrashOps = [];
          meta.items = [];
          await tauri.saveTrashMetadata(state.workspace.rootPath, meta);
          const workspace = await tauri.openWorkspace(state.workspace.rootPath);
          dispatch({ type: "UPDATE_WORKSPACE", workspace });
        } catch { /* non-critical */ }
      }
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace]);

  const permanentDeleteTrash = useCallback(async (trashId: string) => {
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    try {
      // Find the cloud trash ID and relativePath before deleting.
      // Metadata stores cloud items with trashId = `cloud_${id}`, so we must
      // look up via relativePath from the local trash list first.
      let cloudTrashId: string | undefined;
      let relPath: string | undefined;
      if (tauri.isAvailable) {
        try {
          const localItems = await tauri.listTrash(state.workspace.rootPath);
          const localItem = localItems.find((i) => i.trashId === trashId);
          relPath = localItem?.relativePath;
          if (relPath) {
            const meta = await tauri.loadTrashMetadata(state.workspace.rootPath);
            const cloudItem = meta.items.find(
              (i) => i.relativePath === relPath && i.source === "cloud"
            );
            cloudTrashId = cloudItem?.cloudTrashId;
          }
        } catch { /* ignore */ }
      }
      await tauri.permanentDeleteTrash(state.workspace.rootPath, trashId);
      dispatch({ type: "SET_STATUS", message: msg`Item permanently deleted.` });
      // Notify cloud via REST for real-time sync across clients
      if (tauri.isAvailable && cloudTrashId) {
        try {
          await cloudRest(`/trash/${cloudTrashId}`, "DELETE");
        } catch { /* non-critical */ }
      }
      // Clean up local trash metadata (match by relativePath so cloud entries are removed too)
      if (tauri.isAvailable) {
        try {
          const meta = await tauri.loadTrashMetadata(state.workspace.rootPath);
          if (relPath) {
            meta.items = meta.items.filter(
              (i) => !(i.relativePath === relPath && (i.trashId === trashId || i.source === "cloud")),
            );
          } else {
            meta.items = meta.items.filter((i) => i.trashId !== trashId);
          }
          await tauri.saveTrashMetadata(state.workspace.rootPath, meta);
          const workspace = await tauri.openWorkspace(state.workspace.rootPath);
          dispatch({ type: "UPDATE_WORKSPACE", workspace });
        } catch { /* non-critical */ }
      }
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    }
  }, [dispatch, isCloudViewer, state.workspace]);

  const exportSite = useCallback(async () => {
    if (!state.workspace) return;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const validation = await tauri.validateWorkspace(state.workspace.rootPath);
      if (validation.errors.length > 0) {
        dispatch({ type: "SET_STATUS", message: msg`Export blocked: ${validation.errors[0]}` });
        return;
      }
      const result = await tauri.exportStaticSite(state.workspace.rootPath, ".jtype/dist");
      const warningText = validation.warnings.length > 0 ? [msg` ${validation.warnings.length} warning(s).`] : [];
      dispatch({ type: "SET_STATUS", message: [msg`Exported ${result.pages.length} page(s) to ${result.outputDir}.`, ...warningText] });
      if (result.pages.length > 0) {
        try {
          await openPath(`${result.outputDir}/${result.pages[0]}`);
        } catch {
          dispatch({ type: "SET_STATUS", message: msg`Exported to ${result.outputDir}. Could not auto-open preview.` });
        }
      }
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, state.workspace]);

  const runPublishChecks = useCallback(async () => {
    if (!state.workspace) return;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const validation = await tauri.validateWorkspace(state.workspace.rootPath);
      const issueCount = validation.errors.length + validation.warnings.length;
      dispatch({ type: "SET_STATUS", message: issueCount > 0 ? msg`Publish checks found ${issueCount} issue(s).` : msg`Publish checks passed.` });
      dispatch({ type: "SET_ACTIVITY", activity: "explorer" });
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, state.workspace]);

  const buildAiIndex = useCallback(async () => {
    if (!state.workspace) return;
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const result = await tauri.buildAiIndex(state.workspace.rootPath);
      dispatch({ type: "SET_STATUS", message: msg`AI index: ${result.documents} docs, ${result.chunks} chunks, ${result.links} links.` });
      dispatch({ type: "SET_ACTIVITY", activity: "explorer" });
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, state.workspace]);

  const proposeTitleFrontmatter = useCallback(() => {
    if (!state.currentPath || state.currentKind !== "markdown") return;
    const current = state.editorContent;
    const title = titleFromMarkdown(current, basename(state.currentPath).replace(/\.(md|markdown|mdown|mkd)$/i, ""));
    const next = writeFrontmatter(current, { title });
    const proposal: AICommandProposal = {
      id: "proposal.titleFrontmatter",
      name: t`Propose title frontmatter`,
      scope: "document",
      explanation: t`Use the document heading or filename to stage title metadata for ${state.currentRelativePath || basename(state.currentPath)}.`,
      proposedChanges: [{ path: state.currentPath, before: current, after: next }],
    };
    dispatch({ type: "SET_AI_PROPOSAL", proposal });
    dispatch({ type: "SET_INSPECTOR", tab: "ai" });
  }, [dispatch, state.currentPath, state.currentKind, state.editorContent, state.currentRelativePath]);

  /**
   * Copy externally-dropped files/folders into the current vault and reveal the
   * first one that has a viewer. The drop target is the selected folder, else
   * the folder holding the open file, else the vault root.
   */
  const importDroppedPaths = useCallback(async (sourcePaths: string[]) => {
    if (!state.workspace || sourcePaths.length === 0) return;
    if (!(await flushNote())) return;
    const start = latest.current;
    if (start.workspace?.rootPath !== state.workspace.rootPath) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    const targetFolder = state.currentKind === "folder"
      ? state.currentRelativePath
      : state.currentRelativePath.split("/").slice(0, -1).join("/");
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const [workspace, imported] = await tauri.importExternalPaths(
        state.workspace.rootPath,
        sourcePaths,
        targetFolder,
      );
      if (latest.current.workspace?.rootPath !== workspace.rootPath) return;
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      // The import succeeded even when revealing the file would interrupt editing.
      window.dispatchEvent(new CustomEvent("jtype:vault-folder-changed"));
      if (!stillEditing(start) || latest.current.opening) return;
      const firstFile = imported.find(
        (rel) => isMarkdownPath(rel) || isDiagramTextPath(rel) || isViewableAssetPath(rel),
      );
      if (firstFile && !start.isDraft) {
        const fullPath = `${workspace.rootPath}/${firstFile}`;
        if (isMarkdownPath(firstFile)) {
          if (!await openMarkdownFile(fullPath, firstFile)) return;
        } else if (isDiagramTextPath(firstFile)) {
          if (!await openDiagramFile(fullPath, firstFile)) return;
        } else {
          const node: FileTreeNode = { name: basename(firstFile), path: fullPath, relativePath: firstFile, kind: "asset", children: [] };
          dispatch({ type: "SELECT_TREE_NODE", node });
        }
      }
      dispatch({
        type: "SET_STATUS",
        message: imported.length === 1 ? msg`Imported ${imported[0]}.` : msg`Imported ${imported.length} items.`,
      });
    } catch (error) {
      if (stillEditing(start) && !latest.current.opening) {
        dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
      }
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace, state.currentKind, state.currentRelativePath, openMarkdownFile, openDiagramFile, flushNote, latest]);

  // Latest-value ref so the once-registered OS drop listener (below) always uses
  // current state instead of the values captured at mount time.
  const dropHandlerRef = useRef<(paths: string[]) => void>(() => {});
  dropHandlerRef.current = (paths: string[]) => {
    if (paths.length === 0) return;
    if (state.workspace) {
      // A vault is open: copy the dropped files/folders into it.
      void importDroppedPaths(paths);
    } else {
      // No vault yet (onboarding): open a dropped markdown file, or treat a
      // dropped folder as a vault to open.
      const firstMarkdownPath = paths.find(isMarkdownPath);
      if (firstMarkdownPath) void openMarkdownFile(firstMarkdownPath);
      else if (paths[0]) void openWorkspace(paths[0]);
    }
  };

  const registerDragDrop = useCallback(async () => {
    if (!tauri.isAvailable) return;
    const webview = getCurrentWebview();
    await webview.onDragDropEvent((event) => {
      if (event.payload.type !== "drop") return;
      dropHandlerRef.current(event.payload.paths);
    });
  }, []);

  const createFolder = useCallback(async (folderRelativePath: string) => {
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const workspace = await tauri.createFolder(state.workspace.rootPath, folderRelativePath);
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      dispatch({ type: "SET_STATUS", message: msg`Created folder ${folderRelativePath}.` });
      // Notify cloud via REST so other clients refresh their folder list.
      if (tauri.isAvailable && getCloudContext()) {
        try {
          await cloudRest("/folders", "POST", { relativePath: folderRelativePath });
        } catch { /* non-critical */ }
      }
      // Trigger full sync push so the folder reliably reaches the server.
      window.dispatchEvent(new CustomEvent("jtype:vault-folder-changed"));
      return workspace;
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace, getCloudContext, cloudRest]);

  const renameFolder = useCallback(async (fromRelativePath: string, toRelativePath: string) => {
    if (!(await flushNote())) return;
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const [workspace] = await tauri.renameFolder(state.workspace.rootPath, fromRelativePath, toRelativePath);
      dispatch({ type: "MOVE_OPEN_DOCUMENT", root: workspace.rootPath, from: fromRelativePath, to: toRelativePath });
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      dispatch({ type: "SET_STATUS", message: msg`Renamed folder to ${toRelativePath}.` });
      window.dispatchEvent(new CustomEvent("jtype:vault-folder-changed"));
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace]);

  const moveFolder = useCallback(async (fromRelativePath: string, toRelativePath: string) => {
    if (!(await flushNote())) return;
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const [workspace] = await tauri.moveFolder(state.workspace.rootPath, fromRelativePath, toRelativePath);
      dispatch({ type: "MOVE_OPEN_DOCUMENT", root: workspace.rootPath, from: fromRelativePath, to: toRelativePath });
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      dispatch({ type: "SET_STATUS", message: msg`Moved folder to ${toRelativePath}.` });
      window.dispatchEvent(new CustomEvent("jtype:vault-folder-changed"));
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace]);

  const deleteFolder = useCallback(async (folderRelativePath: string, softDelete = true, skipConfirm = false) => {
    if (!(await flushNote())) return;
    if (!state.workspace) return;
    if (isCloudViewer) {
      dispatch({ type: "SET_STATUS", message: msg`Viewer access is read-only.` });
      return;
    }
    if (!skipConfirm) {
      const confirmed = await confirm(t`Delete folder "${folderRelativePath}" and move all documents to trash?`, { title: t`Delete folder`, destructive: true });
      if (!confirmed) return;
    }
    try {
      dispatch({ type: "SET_LOADING", isLoading: true });
      const [workspace, impacted] = await tauri.deleteFolder(state.workspace.rootPath, folderRelativePath, softDelete);
      dispatch({ type: "UPDATE_WORKSPACE", workspace });
      if (state.currentRelativePath.startsWith(`${folderRelativePath}/`)) {
        dispatch({ type: "CLEAR_DOCUMENT" });
      }
      dispatch({ type: "SET_STATUS", message: msg`Deleted folder ${folderRelativePath}. ${impacted.length} document(s) moved to trash.` });
      // Trigger full sync push so the folder deletion reliably reaches the server.
      // The sync push includes deletedFolders which handles the folder deletion on the cloud.
      window.dispatchEvent(new CustomEvent("jtype:vault-folder-changed"));
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    } finally {
      dispatch({ type: "SET_LOADING", isLoading: false });
    }
  }, [dispatch, isCloudViewer, state.workspace, state.currentRelativePath]);

  const openInitialPath = useCallback(async () => {
    if (!tauri.isAvailable) return;
    try {
      const paths = await tauri.initialOpenPaths();
      const firstMarkdownPath = paths.find(isMarkdownPath);
      if (firstMarkdownPath) await openMarkdownFile(firstMarkdownPath);
    } catch (error) {
      dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    }
  }, [dispatch, openMarkdownFile]);

  // Remove a recent item (vault or Markdown file) from the list. If it had a
  // cloud binding, unbind locally (delete binding entry + .jtype/sync-base);
  // the reducer only resets sync state when this is the *current* vault, so
  // removing other entries is safe. Never touches cloud data or local files.
  const removeRecentItem = useCallback(async (path: string) => {
    const items = readRecentItems();
    const item = items.find((it) => normalizePath(it.path) === normalizePath(path));
    const name = item?.name ?? path.split("/").pop() ?? path;
    const binding = state.vaultBindings.find((it) => it.localVaultPath === path);
    const warnings: import("@lingui/core").MessageDescriptor[] = [];
    if (binding && tauri.isAvailable) {
      try {
        await tauri.unbindCloudWorkspace(binding.workspaceId, path);
      } catch (error) {
        warnings.push(msg` (cloud unbind failed: ${String(error)})`);
      }
      dispatch({
        type: "DISCONNECT_WORKSPACE",
        workspaceId: binding.workspaceId,
        vaultPath: path,
      });
    }
    removeRecentItemEntry(path);
    dispatch({
      type: "SET_STATUS",
      message: binding
        ? [msg`Removed "${name}" from the list and unbound cloud sync (local files kept).`, ...warnings]
        : msg`Removed "${name}" from the list.`,
    });
  }, [dispatch, state.vaultBindings]);
  /** @deprecated use {@link removeRecentItem} — kept for clarity of intent. */
  const removeVaultFromList = removeRecentItem;

  return {
    isCloudViewer,
    leaveNote,
    flushNote,
    openMarkdownFile,
    openDiagramFile,
    chooseMarkdownFile,
    chooseWorkspaceFolder,
    openWorkspace,
    restoreWorkspace: loadVault,
    openDefaultVault,
    saveCurrentFile,
    saveDraftAs,
    commitDraftToWorkspace,
    exportCurrentMarkdown,
    createDocument,
    createDiagram,
    createBoard,
    importAsset,
    renameCurrentEntry,
    deleteEntry,
    deleteCurrentEntry,
    listTrash,
    restoreTrashItem,
    emptyTrash,
    permanentDeleteTrash,
    exportSite,
    runPublishChecks,
    buildAiIndex,
    proposeTitleFrontmatter,
    registerDragDrop,
    openInitialPath,
    createFolder,
    renameFolder,
    moveFolder,
    deleteFolder,
    renameEntry,
    undoRename,
    removeRecentItem,
    removeVaultFromList,
  };
}

function addRecent(item: RecentItem) {
  const nextItems = [item, ...readRecentItems().filter((recent) => recent.path !== item.path)].slice(0, 12);
  appStorage.set("recent", nextItems);
}

export function readRecentItems(): RecentItem[] {
  return appStorage.get("recent", []);
}

function removeRecentEntry(rootPath: string, relativePath: string) {
  const targetPath = normalizePath(`${rootPath}/${relativePath}`);
  const nextItems = readRecentItems().filter((item) => normalizePath(item.path) !== targetPath);
  appStorage.set("recent", nextItems);
}

function removeRecentItemEntry(path: string) {
  const targetPath = normalizePath(path);
  const nextItems = readRecentItems().filter((item) => normalizePath(item.path) !== targetPath);
  appStorage.set("recent", nextItems);
}
