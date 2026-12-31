import { t } from "@lingui/core/macro";
import { commandCatalog } from "@shared/lib/commandCatalog";
import { openPreferences } from "../components/DesktopSettings";
import { useAppDispatch, useAppState } from "../app/AppState";
import { useCallback } from "react";
import { isEditableResourcePath } from "@shared/lib/fileTypes";

export interface CommandDef {
  id: string;
  title: string;
  aliases?: string[];
  scope?: string[];
  shortcut?: string;
  isEnabled: () => boolean;
  disabledReason?: () => string;
  run: () => void;
}

export function useCommands(fs: ReturnType<typeof import("./useFileSystem").useFileSystem>, sync: ReturnType<typeof import("./useCloudSync").useCloudSync>, showSearch: () => void, tools: import("@shared/hooks/useWritingTools").WritingTools, reader: import("@shared/hooks/useReading").Reading) {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const currentVaultSettings = state.workspace ? state.vaultSettings[state.workspace.rootPath] : undefined;
  const currentVaultBinding = state.workspace
    ? state.vaultBindings.find((binding) => binding.localVaultPath === state.workspace?.rootPath)
    : null;
  const isCloudViewer = Boolean(currentVaultBinding?.workspaceRole === "viewer" && currentVaultSettings?.cloudSyncEnabled !== false);

  const catalog = commandCatalog();
  const all: CommandDef[] = [
    { ...catalog["view.daily"], scope: ["workspace"], isEnabled: () => !!state.workspace, run: () => tools.show("daily") },
    { ...catalog["view.history"], scope: ["global"], isEnabled: () => !!state.currentPath && state.currentKind === "markdown" && !state.isDraft, run: () => tools.show("versions") },
    { ...catalog["editor.extract"], scope: ["editor"], isEnabled: () => tools.canExtract && state.editorMode !== "preview", run: () => tools.show("extract") },
    { ...catalog["editor.card"], scope: ["editor"], isEnabled: () => tools.canExtract && state.editorMode !== "preview", run: () => tools.show("card") },
    {
      ...catalog["file.open"],
      scope: ["global"],
      isEnabled: () => true,
      run: () => fs.chooseMarkdownFile(),
    },
    {
      ...catalog["workspace.open"],
      scope: ["global"],
      isEnabled: () => true,
      run: () => fs.chooseWorkspaceFolder(),
    },
    {
      ...catalog["file.save"],
      scope: ["file", "draft"],
      // Markdown and editable diagram resources (Mermaid/Excalidraw) are saveable.
      // Drafts (in-memory untitled docs) trigger the "save as" flow.
      isEnabled: () =>
        state.isDraft ||
        ((state.currentKind === "markdown" ||
          (state.currentKind === "diagram" && isEditableResourcePath(state.currentPath))) &&
        state.isDirty),
      disabledReason: () => isCloudViewer ? t`Viewer access is read-only` : t`No unsaved changes`,
      run: () => fs.saveCurrentFile(),
    },
    {
      ...catalog["file.newDraft"],
      scope: ["global"],
      // Works in every mode — including empty (welcome) and single-file —
      // because a draft has no disk path and no workspace dependency.
      isEnabled: () => !isCloudViewer,
      run: async () => {
        if (!(await fs.flushNote())) return;
        dispatch({ type: "NEW_DRAFT" });
        if (state.editorMode === "preview") dispatch({ type: "SET_EDITOR_MODE", mode: "write" });
        requestAnimationFrame(() => getEditor()?.focus());
      },
    },
    {
      ...catalog["file.new"], shortcut: "",
      scope: ["workspace"],
      isEnabled: () => Boolean(state.workspace) && !isCloudViewer,
      disabledReason: () => isCloudViewer ? t`Viewer access is read-only` : t`Open a vault first`,
      run: () => dispatch({ type: "SET_CREATE_NOTE_DIALOG", open: true }),
    },
    {
      ...catalog["file.rename"],
      scope: ["file"],
      isEnabled: () => Boolean(state.workspace && state.currentRelativePath) && !isCloudViewer,
      disabledReason: () => isCloudViewer ? t`Viewer access is read-only` : t`No entry selected`,
      run: () => fs.renameCurrentEntry(),
    },
    {
      ...catalog["file.undoRename"],
      scope: ["file"],
      isEnabled: () => Boolean(state.lastRename && state.workspace?.rootPath === state.lastRename.root) && !isCloudViewer,
      run: () => fs.undoRename(),
    },
    {
      ...catalog["file.delete"],
      scope: ["file"],
      isEnabled: () => Boolean(state.workspace && state.currentRelativePath) && !isCloudViewer,
      disabledReason: () => isCloudViewer ? t`Viewer access is read-only` : t`No entry selected`,
      run: () => fs.deleteCurrentEntry(),
    },
    {
      ...catalog["file.favorite"],
      scope: ["file"],
      isEnabled: () => Boolean(state.currentPath),
      disabledReason: () => t`No file open`,
      run: () => {
        if (!state.currentPath) return;
        const key = `jtype.favorites:${state.workspace?.rootPath ?? "global"}`;
        const favorites: string[] = JSON.parse(window.localStorage.getItem(key) ?? "[]");
        const next = favorites.includes(state.currentPath)
          ? favorites.filter((p) => p !== state.currentPath)
          : [state.currentPath, ...favorites];
        window.localStorage.setItem(key, JSON.stringify(next));
        dispatch({ type: "SET_STATUS", message: next.includes(state.currentPath) ? "Added to favorites." : "Removed from favorites." });
      },
    },
    {
      ...catalog["publish.export"],
      scope: ["workspace"],
      isEnabled: () => Boolean(state.workspace) && !state.isLoading,
      disabledReason: () => t`Open a vault first`,
      run: () => fs.exportSite(),
    },
    {
      ...catalog["publish.check"],
      scope: ["workspace"],
      isEnabled: () => Boolean(state.workspace) && !state.isLoading,
      disabledReason: () => t`Open a vault first`,
      run: () => fs.runPublishChecks(),
    },
    {
      ...catalog["sync.workspace"],
      scope: ["publish", "workspace"],
      isEnabled: () => Boolean(state.workspace && state.syncToken && currentVaultBinding && currentVaultSettings?.cloudSyncEnabled !== false) && !state.isLoading,
      disabledReason: () => currentVaultSettings?.cloudSyncEnabled === false ? "Enable cloud sync for this vault first" : "Bind this vault to a cloud workspace before syncing",
      run: () => sync.syncWorkspaceToWeb(),
    },
    {
      ...catalog["sync.verify"],
      scope: ["publish", "workspace"],
      isEnabled: () => Boolean(state.workspace && state.syncToken && currentVaultBinding && currentVaultSettings?.cloudSyncEnabled !== false) && !state.isLoading,
      disabledReason: () => currentVaultSettings?.cloudSyncEnabled === false ? "Enable cloud sync for this vault first" : "Bind this vault to a cloud workspace before syncing",
      run: () => {
        if (!currentVaultBinding) return;
        dispatch({ type: "SET_STATUS", message: "Verifying cloud sync…" });
        void sync.reconcileDocuments(currentVaultBinding).then((result) => {
          if (!result) {
            dispatch({ type: "SET_STATUS", message: "Could not verify cloud sync." });
            return;
          }
          const orphanNote = result.orphans > 0
            ? ` · ${result.orphans} non-syncable server row${result.orphans === 1 ? "" : "s"} ignored (delete on web)`
            : "";
          dispatch({
            type: "SET_STATUS",
            message: `Cloud sync verified — ${result.inSync} in sync, ${result.repaired} repaired, ${result.localEdits} local edit${result.localEdits === 1 ? "" : "s"} kept.${orphanNote}`,
          });
        });
      },
    },
    {
      ...catalog["ai.index"],
      scope: ["ai", "workspace"],
      isEnabled: () => Boolean(state.workspace) && !state.isLoading,
      disabledReason: () => t`Open a vault first`,
      run: () => fs.buildAiIndex(),
    },
    {
      ...catalog["view.settings"],
      scope: ["global"],
      isEnabled: () => true,
      run: () => void openPreferences(dispatch),
    },
    {
      ...catalog["view.commandPalette"],
      scope: ["global"],
      isEnabled: () => true,
      run: () => dispatch({ type: "SET_COMMAND_PALETTE", open: true }),
    },
    {
      ...catalog["view.searchNotes"],
      scope: ["workspace"],
      isEnabled: () => Boolean(state.workspace),
      disabledReason: () => t`Open a vault first`,
      run: showSearch,
    },
    {
      ...catalog["view.quickSwitcher"],
      scope: ["workspace"],
      isEnabled: () => Boolean(state.workspace),
      disabledReason: () => t`Open a vault first`,
      run: () => dispatch({ type: "SET_QUICK_SWITCHER", open: true }),
    },
    {
      ...catalog["view.beside"],
      scope: ["global"],
      isEnabled: () => reader.available && !state.focusMode,
      run: reader.show,
    },
    {
      ...catalog["view.focus"],
      scope: ["global"],
      isEnabled: () => state.currentKind === "markdown" && (!!state.currentPath || state.isDraft),
      run: () => dispatch({ type: "TOGGLE_FOCUS_MODE" }),
    },
    {
      ...catalog["view.info"],
      scope: ["global"],
      isEnabled: () => state.mode === "workspace" && state.currentKind === "markdown" && !state.focusMode && !reader.paired,
      run: () => dispatch({ type: "TOGGLE_DOCUMENT_PANEL" }),
    },
    {
      ...catalog["view.split"],
      scope: ["global"],
      isEnabled: () => true,
      run: () => dispatch({ type: "SET_EDITOR_MODE", mode: state.editorMode === "split" ? "write" : "split" }),
    },
    {
      ...catalog["view.preview"],
      scope: ["global"],
      isEnabled: () => true,
      run: () => dispatch({ type: "SET_EDITOR_MODE", mode: state.editorMode === "preview" ? "write" : "preview" }),
    },
    {
      ...catalog["view.find"],
      scope: ["file", "draft"],
      isEnabled: () => Boolean(state.currentPath) || state.isDraft,
      run: () => dispatch({ type: "SET_FINDBAR", open: true }),
    },
    {
      ...catalog["editor.bold"],
      scope: ["editor", "selection"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      disabledReason: () => isCloudViewer ? t`Viewer access is read-only` : t`Open a Markdown file`,
      run: () => wrapSelection("**", "**", "bold text"),
    },
    {
      ...catalog["editor.italic"],
      scope: ["editor", "selection"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      disabledReason: () => isCloudViewer ? t`Viewer access is read-only` : t`Open a Markdown file`,
      run: () => wrapSelection("_", "_", "italic text"),
    },
    {
      ...catalog["editor.link"],
      scope: ["editor", "selection"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      disabledReason: () => isCloudViewer ? t`Viewer access is read-only` : t`Open a Markdown file`,
      run: () => wrapSelection("[", "](url)", "link text"),
    },
    {
      ...catalog["editor.code"],
      scope: ["editor", "selection"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      run: () => wrapSelection("`", "`", "code"),
    },
    {
      ...catalog["insert.table"],
      scope: ["editor"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      run: () => insertOrEditTable(),
    },
    {
      ...catalog["insert.math"],
      scope: ["editor"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      run: () => insertBlockAtSafeCursor("\n$$\nE = mc^2\n$$\n"),
    },
    {
      ...catalog["insert.mermaid"],
      scope: ["editor"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      run: () => insertBlockAtSafeCursor("\n```mermaid\nflowchart TD\n  A[Start] --> B[Write Markdown]\n  B --> C[Preview]\n```\n"),
    },
    {
      ...catalog["insert.task"],
      scope: ["editor"],
      isEnabled: () => state.currentKind === "markdown" && state.editorMode !== "preview" && !isCloudViewer,
      run: () => insertBlockAtSafeCursor("\n- [ ] Task\n"),
    },
  ];

  const commands = all.filter(command => command.id !== "ai.index" &&
    !(reader.referenceOnly && /^(editor\.|insert\.|publish\.|file\.(rename|undoRename|delete|favorite)$|view\.(focus|history|split|preview|find)$)/.test(command.id)) && (!isCloudViewer ||
    !/^(file\.(save|newDraft|new|rename|undoRename|delete)|insert\..+|editor\..+|sync\..+)$/.test(command.id)));
  const findCommand = useCallback((id: string) => commands.find((c) => c.id === id), [commands]);

  return { commands, findCommand };
}

function getEditor(): HTMLTextAreaElement | null {
  return document.querySelector<HTMLTextAreaElement>("#editor");
}

function wrapSelection(prefix: string, suffix: string, fallback: string) {
  const editor = getEditor();
  if (!editor) return;
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const selected = editor.value.slice(start, end) || fallback;
  const next = `${prefix}${selected}${suffix}`;
  editor.setRangeText(next, start, end, "select");
  editor.dispatchEvent(new Event("input", { bubbles: true }));
  editor.focus();
}

function insertAtCursor(text: string) {
  const editor = getEditor();
  if (!editor) return;
  editor.setRangeText(text, editor.selectionStart, editor.selectionEnd, "end");
  editor.dispatchEvent(new Event("input", { bubbles: true }));
  editor.focus();
}

function currentLineIndex(): number {
  const editor = getEditor();
  if (!editor) return 0;
  return editor.value.slice(0, editor.selectionStart).split("\n").length - 1;
}

function lineStartOffset(lines: string[], lineIndex: number): number {
  if (lineIndex >= lines.length) return lines.join("\n").length;
  return lines.slice(0, lineIndex).reduce((total, line) => total + line.length + 1, 0);
}

function currentFenceRange(): { start: number; end: number; language: string } | null {
  const editor = getEditor();
  if (!editor) return null;
  const lines = editor.value.split("\n");
  const cursorLine = currentLineIndex();
  let openLine = -1;
  let language = "";
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^\s*```([\w-]*)\s*$/);
    if (!match) continue;
    if (openLine === -1) {
      openLine = i;
      language = match[1] || "";
      continue;
    }
    const closeLine = i;
    if (cursorLine >= openLine && cursorLine <= closeLine) {
      return { start: openLine, end: closeLine, language };
    }
    openLine = -1;
    language = "";
  }
  if (openLine !== -1 && cursorLine >= openLine) {
    return { start: openLine, end: lines.length - 1, language };
  }
  return null;
}

function insertBlockAtSafeCursor(text: string) {
  const editor = getEditor();
  if (!editor) return;
  const fence = currentFenceRange();
  if (!fence) {
    insertAtCursor(text);
    return;
  }
  const lines = editor.value.split("\n");
  const insertAt = lineStartOffset(lines, Math.min(fence.end + 1, lines.length));
  const normalized = text.startsWith("\n") ? text : `\n${text}`;
  editor.setRangeText(normalized, insertAt, insertAt, "end");
  editor.dispatchEvent(new Event("input", { bubbles: true }));
  editor.focus();
}

function looksLikeTableLine(line = ""): boolean {
  return line.includes("|") && line.trim().split("|").length >= 3;
}

function currentTableRange(): { start: number; end: number } | null {
  const editor = getEditor();
  if (!editor) return null;
  if (currentFenceRange()) return null;
  const lines = editor.value.split("\n");
  let cursorLine = currentLineIndex();
  if (!looksLikeTableLine(lines[cursorLine]) && looksLikeTableLine(lines[cursorLine - 1])) cursorLine -= 1;
  if (!looksLikeTableLine(lines[cursorLine])) return null;
  let start = cursorLine;
  while (start > 0 && looksLikeTableLine(lines[start - 1])) start -= 1;
  let end = cursorLine;
  while (end < lines.length - 1 && looksLikeTableLine(lines[end + 1])) end += 1;
  if (end - start < 1) return null;
  return { start, end };
}

function lastTableRange(): { start: number; end: number } | null {
  const editor = getEditor();
  if (!editor) return null;
  const lines = editor.value.split("\n");
  let range: { start: number; end: number } | null = null;
  let openFence = false;
  for (let i = 0; i < lines.length; i += 1) {
    if (/^\s*```/.test(lines[i])) {
      openFence = !openFence;
      continue;
    }
    if (openFence || !looksLikeTableLine(lines[i])) continue;
    const start = i;
    let end = i;
    while (end < lines.length - 1 && looksLikeTableLine(lines[end + 1])) end += 1;
    if (end - start >= 1) range = { start, end };
    i = end;
  }
  return range;
}

function parseTableCells(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function insertOrEditTable() {
  const range = currentTableRange();
  if (range) {
    formatMarkdownTable();
    return;
  }
  insertBlockAtSafeCursor("\n| Column | Value |\n| --- | --- |\n| Item | Detail |\n");
}

function formatMarkdownTable() {
  const range = currentTableRange();
  const editor = getEditor();
  if (!range || !editor) return;
  const lines = editor.value.split("\n");
  const tableLines = lines.slice(range.start, range.end + 1);
  const dataLines = tableLines.filter((l) => !looksLikeSeparator(l));
  if (dataLines.length === 0) return;
  const widths = parseTableCells(dataLines[0]).map(() => 4);
  for (const line of dataLines) {
    parseTableCells(line).forEach((cell, col) => {
      widths[col] = Math.max(widths[col], cell.length);
    });
  }
  const formatted = tableLines.map((line) => {
    if (looksLikeSeparator(line)) {
      return `| ${widths.map((w) => "-".repeat(w)).join(" | ")} |`;
    }
    const cells = parseTableCells(line);
    return `| ${cells.map((cell, column) => cell.padEnd(widths[column], " ")).join(" | ")} |`;
  });
  const allLines = editor.value.split("\n");
  allLines.splice(range.start, range.end - range.start + 1, ...formatted);
  editor.value = allLines.join("\n");
  editor.dispatchEvent(new Event("input", { bubbles: true }));
  editor.focus();
}

function looksLikeSeparator(line: string): boolean {
  return /^\|?\s*[-:]+/.test(line.trim());
}

export function addMarkdownTableRow() {
  const activeRange = currentTableRange();
  const range = activeRange ?? lastTableRange();
  const editor = getEditor();
  if (!range || !editor) {
    insertOrEditTable();
    return;
  }
  const lines = editor.value.split("\n");
  const cells = parseTableCells(lines[range.start]);
  const row = `| ${cells.map(() => " ").join(" | ")} |`;
  const insertIndex = activeRange ? Math.max(currentLineIndex() + 1, range.start + 2) : range.start + 2;
  lines.splice(insertIndex, 0, row);
  editor.value = lines.join("\n");
  editor.dispatchEvent(new Event("input", { bubbles: true }));
  editor.focus();
}

export function addMarkdownTableColumn() {
  const range = currentTableRange() ?? lastTableRange();
  const editor = getEditor();
  if (!range || !editor) {
    insertOrEditTable();
    return;
  }
  const lines = editor.value.split("\n");
  for (let i = range.start; i <= range.end; i += 1) {
    const cells = parseTableCells(lines[i]);
    if (looksLikeSeparator(lines[i])) {
      cells.push("---");
    } else if (i === range.start) {
      cells.push("New column");
    } else {
      cells.push("");
    }
    lines[i] = `| ${cells.join(" | ")} |`;
  }
  editor.value = lines.join("\n");
  editor.dispatchEvent(new Event("input", { bubbles: true }));
  editor.focus();
  formatMarkdownTable();
}

export { insertAtCursor, insertBlockAtSafeCursor, addMarkdownTableRow as addTableRowBelow, insertOrEditTable, formatMarkdownTable, wrapSelection };
