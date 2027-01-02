import { useRelations, useWikiInput } from "./useRelations";
import { t } from "@lingui/core/macro";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { isMarkdownPath } from "../lib/fileTypes";
import type { IndexedNote } from "../lib/quickOpen";
import {
  headingQuery, indexNote, readViews, searchNotes, viewsKey,
  type SearchMode, type SearchHit, type SearchNote, type SavedSearch, type ViewLayout,
} from "../lib/vaultSearch";

export function useVaultSearch(options: {
  scope: string;
  revision: unknown;
  current?: IndexedNote;
  currentPdf?: string;
  pdfs: string[];
  openPdf: (path: string, page: number, valid: () => boolean) => Promise<boolean | undefined>;
  load: (valid: () => boolean) => Promise<{ rows: IndexedNote[]; revision?: unknown; commit?: () => void }>;
  reveal: () => void;
  openFile: (path: string, valid: () => boolean) => Promise<boolean | undefined>;
  prompt: (label: string, initial: string) => Promise<string | null>;
}) {
  const { scope, current, revision } = options;
  const host = useRef(options);
  host.current = options;
  const [owner, setOwner] = useState("");
  const [query, setText] = useState("");
  const [mode, setMode] = useState<SearchMode>("ranked");
  const [layout, setLayout] = useState<ViewLayout>("lines");
  const [limit, setLimit] = useState(80);
  const [revisionKey, refresh] = useState(0);
  const [snapshot, setSnapshot] = useState<{ scope: string; revision: unknown; key: number; notes: SearchNote[] }>();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState(false);
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(() => ({ scope, views: readViews(scope) }));
  const [selected, setSelected] = useState<SearchHit>();
  const input = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const open = !!scope && scope === owner;
  const wiki = useWikiInput(scope, current?.relativePath ?? "");
  const indexing = open || (!!scope && !!wiki.draft);
  const [graphMode, setGraphMode] = useState(false);
  const views = saved.scope === scope ? saved.views : [];
  const sequence = useRef(0);
  const scrollPosition = useRef(0);

  useEffect(() => {
    setSaved({ scope, views: readViews(scope) });
    setOwner(""); setGraphMode(false); setText(""); setSelected(undefined); setLimit(80); setMessage("");
    setSnapshot(undefined);
    return () => { sequence.current++; };
  }, [scope]);

  useEffect(() => {
    if (!indexing) {
      setBusy(false);
      // Keep a warm revision briefly during consecutive completions.
      const timer = setTimeout(() => setSnapshot(undefined), 4000);
      return () => clearTimeout(timer);
    }
    if (snapshot?.scope === scope && snapshot.revision === revision && snapshot.key === revisionKey) {
      setBusy(false);
      return;
    }
    let cancelled = false;
    setBusy(true);
    setFailure(false);
    void (async () => {
      const batch = await host.current.load(() => !cancelled && scope === host.current.scope);
      const notes: SearchNote[] = [];
      let budget = performance.now();
      for (const row of batch.rows) {
        if (cancelled) return;
        if (isMarkdownPath(row.relativePath)) notes.push(indexNote(row));
        if (performance.now() - budget > 12) {
          await new Promise<void>(resolve => setTimeout(resolve, 0));
          budget = performance.now();
        }
      }
      if (!cancelled && scope === host.current.scope) {
        // Commit the authorized file list with its index. Receiving a new ID
        // must not cause another full download of the same revision.
        batch.commit?.();
        setSnapshot({ scope, revision: batch.revision ?? revision, key: revisionKey, notes });
      }
    })().catch(() => {
      if (!cancelled) { sequence.current++; setSnapshot(undefined); setSelected(undefined); setFailure(true); }
    }).finally(() => { if (!cancelled) setBusy(false); });
    return () => { cancelled = true; };
  }, [scope, indexing, revision, revisionKey]);

  const liveContent = useDeferredValue(current?.content);
  const index = useMemo(() => {
    if (!indexing || scope !== snapshot?.scope || revision !== snapshot.revision) return [];
    if (!current || current.content !== liveContent) return snapshot.notes;
    const item = snapshot.notes.find(note => note.relativePath === current.relativePath);
    if (!item || item.content === liveContent.replace(/\r\n?/g, "\n")) return snapshot.notes;
    return snapshot.notes.map(note => note === item ? indexNote(current) : note);
  }, [indexing, scope, revision, snapshot, current?.relativePath, liveContent]);
  const matches = useMemo(() => searchNotes(index, query, layout, limit, mode), [index, query, layout, limit, mode]);

  useEffect(() => {
    if (!busy && open && resultsRef.current) resultsRef.current.scrollTop = scrollPosition.current;
  }, [busy, open, snapshot]);

  function reset() {
    scrollPosition.current = 0;
    sequence.current++;
    setMessage(""); setSelected(undefined); setLimit(80);
    if (resultsRef.current) resultsRef.current.scrollTop = 0;
  }

  function show(view: ViewLayout = "lines", filter = "", method: SearchMode = "ranked") {
    if (!scope) return;
    host.current.reveal();
    setGraphMode(false); setOwner(scope); setLayout(view); setMode(method); setText(filter);
    reset();
    refresh(n => n + 1);
    requestAnimationFrame(() => { input.current?.focus(); input.current?.select(); });
  }

  function store(next: SavedSearch[]) {
    if (scope !== host.current.scope || !scope) return;
    try {
      localStorage.setItem(viewsKey(scope), JSON.stringify(next));
      setSaved({ scope, views: next }); setMessage("");
    } catch { setMessage(t`Could not save this view on this device.`); }
  }

  async function bookmark(hit?: SearchHit) {
    let filter = query;
    if (hit) {
      const heading = hit.heading;
      if (!heading) return;
      filter = headingQuery(hit.note.relativePath, heading);
    }
    const name = (await options.prompt(t`Name this view`, hit?.heading || filter || t`All notes`))?.trim();
    if (!name || host.current.scope !== scope) return;
    const previous = readViews(scope);
    if (previous.some(item => item.name === name)) {
      setMessage(t`Choose a different name.`); return;
    }
    store([...previous, { name, mode, layout: hit ? "lines" : layout, query: filter }]);
  }

  async function select(hit: SearchHit) {
    const seq = ++sequence.current;
    setMessage("");
    try {
      const ok = await options.openFile(hit.note.relativePath, () => seq === sequence.current && host.current.scope === scope);
      if (seq !== sequence.current || host.current.scope !== scope) return;
      if (!ok) {
        setSelected(undefined); setSnapshot(undefined); refresh(n => n + 1);
        setMessage(t`Could not open the note. Check pending changes.`); return;
      }
      const expected = hit.note.content;
      for (let i = 0; i < 8; i++) {
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        if (seq !== sequence.current || host.current.scope !== scope) return;
        const editor = document.querySelector<HTMLTextAreaElement>("#editor");
        if (host.current.current?.relativePath !== hit.note.relativePath || !editor || editor.value !== expected) continue;
        const style = getComputedStyle(editor);
        editor.focus({ preventScroll: true });
        editor.setSelectionRange(hit.offset, hit.offset + hit.length);
        // Measure soft wraps using the actual editor width and font.
        const ruler = document.createElement("div");
        Object.assign(ruler.style, {
          position: "fixed", visibility: "hidden", pointerEvents: "none", whiteSpace: "pre-wrap",
          overflowWrap: "break-word", width: editor.clientWidth + "px", padding: style.padding,
          boxSizing: "border-box", lineHeight: style.lineHeight, fontSize: style.fontSize,
          fontFamily: style.fontFamily, fontWeight: style.fontWeight, tabSize: style.tabSize,
          letterSpacing: style.letterSpacing, wordBreak: style.wordBreak, top: "0",
        });
        ruler.textContent = expected.slice(0, hit.offset) + "\u200b";
        document.body.appendChild(ruler);
        const y = ruler.clientHeight - parseFloat(style.paddingBottom);
        ruler.remove();
        editor.scrollTop = Math.max(0, y - editor.clientHeight / 3);
        setSelected(hit);
        return;
      }
      setMessage(t`This note changed. Refresh and select a result again.`);
      refresh(n => n + 1);
    } catch {
      if (seq === sequence.current) {
        setSelected(undefined); setSnapshot(undefined);
        setMessage(t`Could not open the note. Check pending changes.`); refresh(n => n + 1);
      }
    }
  }

  const links = useRelations({
    begin: () => {
      const seq = ++sequence.current;
      setSelected(undefined);
      return () => sequence.current === seq && host.current.scope === scope;
    },
    ready: !busy && !failure && !!snapshot && snapshot.scope === scope && snapshot.revision === revision,
    wiki, scope, visible: graphMode && open, notes: index, pdfs: options.pdfs, select,
    current: current?.relativePath || options.currentPdf || "",
    tagSearch: filter => show("lines", filter), openFile: options.openFile, openPdf: options.openPdf,
    reportFailure: () => {
      if (host.current.scope !== scope) return;
      sequence.current++; setSnapshot(undefined); setSelected(undefined);
      setMessage(t`Could not open the note. Check pending changes.`);
      refresh(n => n + 1);
    },
  });
  function graph() {
    if (!scope) return;
    reset(); setOwner(scope); setGraphMode(true);
    links.setDepth(links.current ? 1 : 0);
    host.current.reveal(); refresh(n => n + 1);
  }
  return {
    links, graph, mode, changeMode: (value: SearchMode) => { setMode(value); reset(); },
    input, resultsRef, open, layout, query, selected, matches, views, message, busy, failure, show, bookmark, select,
    rememberScroll: () => {
      if (!busy && !failure && snapshot?.revision === revision && resultsRef.current) scrollPosition.current = resultsRef.current.scrollTop;
    },
    close: () => { sequence.current++; setOwner(""); setSelected(undefined); setMessage(""); },
    update: (value: string) => { setText(value); reset(); },
    changeLayout: (value: ViewLayout) => { setLayout(value); reset(); },
    reload: () => { sequence.current++; setSelected(undefined); setMessage(""); refresh(n => n + 1); },
    more: () => setLimit(n => n + 80),
    remove: (name: string) => store(readViews(scope).filter(v => v.name !== name)),
  };
}
export type VaultSearch = ReturnType<typeof useVaultSearch>;
