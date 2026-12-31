import { useEffect, useRef, useState } from "react";
import { t } from "@lingui/core/macro";
import { defaultDaily, dailyNote, extractedNote, localDay, passage, type DailyOptions, type Passage, type Revision } from "../lib/writingTools";

type Host = {
  scope: string;
  identity: string;
  path: string;
  content: string;
  writable: boolean;
  clean: boolean;
  paths: string[];
  boards: string[];
  loadBoard: (path: string) => Promise<string>;
  versions: () => Promise<Revision[]>;
  replace: (next: string) => Promise<boolean>;
  prepare: () => Promise<boolean>;
  openDay: (path: string, content: string) => Promise<boolean>;
  create: (path: string, content: string) => Promise<void>;
};
type Change = { id: string; before: string; after: string };
export type WritingTools = ReturnType<typeof useWritingTools>;
type Tool = "daily" | "versions" | "extract" | "card" | "undo";
function loadOptions(scope: string): DailyOptions {
  try {
    const opts = JSON.parse(localStorage.getItem("jtype.daily." + scope) ?? "null");
    if (typeof opts?.folder === "string" && typeof opts?.template === "string") return opts;
  } catch { /* use defaults */ }
  return defaultDaily;
}

export function useWritingTools(host: Host) {
  const [tool, setTool] = useState<Tool>();
  const [options, setOptions] = useState(defaultDaily);
  const [day, setDay] = useState("");
  const versionBase = useRef<string | undefined>(undefined);
  const [rows, setRows] = useState<Revision[]>([]);
  const [selected, select] = useState(0);
  const [title, setTitle] = useState("");
  const [board, setBoard] = useState("");
  const [error, notice] = useState("");
  const [busy, setBusy] = useState(false);
  const [undo, setUndo] = useState<Change>();
  const [selection, setSelection] = useState<Passage>();
  const [openedFor, setOpenedFor] = useState("");
  const current = useRef(host);
  current.current = host;
  const token = useRef(0);
  const { scope, identity, writable, content, clean, path } = host;
  const target = JSON.stringify([scope, identity, path, writable]);
  const canUndo = !!undo && undo.id === target && undo.after === content && clean && writable;
  const key = tool === "daily" ? scope : target;
  function close() {
    token.current++;
    versionBase.current = undefined;
    setTool(undefined);
    setBusy(false);
    setSelection(undefined);
    setRows([]);
    notice("");
  }
  useEffect(() => {
    if (tool && openedFor !== key) close();
  }, [tool, openedFor, key]);
  useEffect(() => { setUndo(undefined); }, [target]);
  useEffect(() => () => { token.current++; }, []);
  function show(next: Tool) {
    close();
    if ((next === "daily" && !scope) || (next !== "daily" && !identity)) return;
    setOpenedFor(next === "daily" ? scope : target);
    setTool(next);
    if (next === "daily") {
      setDay(localDay());
      setOptions(loadOptions(scope));
    } else if (next === "versions") {
      versionBase.current = host.content;
      const seq = token.current;
      setBusy(true);
      select(0);
      void host.versions().then(list => { if (seq === token.current) setRows(list); })
        .catch(() => { if (seq === token.current) notice(t`Cannot load history`); })
        .finally(() => { if (seq === token.current) setBusy(false); });
    } else if (next !== "undo") {
      const editor = document.querySelector<HTMLTextAreaElement>("#editor");
      const range = editor && !editor.readOnly && editor.value === content.replace(/\r\n?/g, "\n") &&
        passage(path, content, editor.selectionStart, editor.selectionEnd);
      setTitle("");
      setBoard(next === "card" ? host.boards[0] ?? "" : "");
      if (!range) notice(t`Select a passage in the saved note body first`);
      else setSelection(range);
    }
  }
  const dated = dailyNote(day, options);
  const selectedRow = rows[selected];
  const stale = tool === "versions" && content !== versionBase.current;
  const outdated = t`Note changed or unavailable. Reopen and retry.`;
  const extracting = tool === "extract" || tool === "card";
  const eligible = tool === "daily" ? !!dated :
    writable && (tool === "versions" ? clean && !stale && !!selectedRow && selectedRow.content !== content :
      tool === "undo" ? canUndo : !!selection && selection.before === content && !!title.trim() &&
        (tool !== "card" || host.boards.includes(board)));
  async function apply() {
    if (!eligible || busy || key !== openedFor) return;
    const seq = ++token.current;
    const valid = () => seq === token.current && current.current.scope === scope &&
      current.current.identity === identity && current.current.path === path && current.current.writable === writable && current.current.content === content;
    notice("");
    setBusy(true);
    let made = "";
    try {
      if (tool === "daily" && dated) {
        if (writable) localStorage.setItem("jtype.daily." + scope, JSON.stringify(options));
        if (!await host.openDay(dated.path, dated.content)) throw new Error(t`Cannot open this day. Check the path and access.`);
      } else if (extracting && selection) {
        if (!await host.prepare() || !valid()) throw new Error(outdated);
        // Let React commit the guarded save before consulting current state.
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        if (!valid()) throw new Error(outdated);
        const note = extractedNote(selection, title, board ? { path: board, config: await host.loadBoard(board) } : undefined, current.current.paths);
        if (!note) throw new Error(t`Check the destination and select complete text with resolvable links.`);
        if (!valid() || !current.current.clean) throw new Error(outdated);
        await current.current.create(note.path, note.content);
        made = note.path;
        if (!valid() || !current.current.clean || !await current.current.replace(note.after)) throw new Error(outdated);
        if (seq === token.current) setUndo({ id: target, before: content, after: note.after });
      } else {
        const next = tool === "undo" ? undo?.before : selectedRow?.content;
        if (next === undefined || !valid() || !current.current.clean || !await host.replace(next)) throw new Error(outdated);
        if (seq === token.current) setUndo(undefined);
      }
      if (seq === token.current) close();
    } catch (error) {
      if (tool === "versions" && seq === token.current) setRows([]);
      if (seq === token.current) notice((made ? made + " · " : "") + String(error instanceof Error ? error.message : error));
    } finally {
      if (seq === token.current) setBusy(false);
    }
  }
  return { show, close, tool: key === openedFor ? tool : undefined, eligible, apply, day, setDay, options, setOptions, dated,
    error: stale ? outdated : error, notice, rows, selected, selectedRow, select, content, title, setTitle, board, setBoard, boards: host.boards, canUndo,
    writable, clean, busy, extracting, selection, canExtract: !!path && !!identity && !!scope && writable };
}
