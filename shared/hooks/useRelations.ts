import { useEffect, useMemo, useState } from "react";
import type { KeyboardEvent } from "react";
import { buildGraph, isTag, neighborhood, nodeName, pdfPage, wikiChoices, wikiInput, type Graph, type WikiInput } from "../lib/relations";
import { linkParts } from "../lib/noteLinks";
import { isBinaryDocumentPath } from "../lib/fileTypes";
import type { SearchHit, SearchNote } from "../lib/vaultSearch";

export function useWikiInput(scope: string, path: string) {
  const [draft, setDraft] = useState<WikiInput>();
  const [active, setActive] = useState(0);
  const hide = () => { setDraft(undefined); setActive(0); };
  useEffect(hide, [scope, path]);

  function inspect(editor: HTMLTextAreaElement) {
    if (!scope || !path || editor.readOnly || editor.selectionStart !== editor.selectionEnd) return hide();
    setDraft(wikiInput(editor.value, editor.selectionStart));
    setActive(0);
  }
  return { draft, active, setActive, inspect, hide };
}

export function useRelations(options: {
  wiki: ReturnType<typeof useWikiInput>; scope: string; current: string; pdfs: string[];
  visible: boolean; ready: boolean; notes: SearchNote[]; select: (hit: SearchHit) => Promise<void>;
  tagSearch: (filter: string) => void;
  openFile: (path: string, valid: () => boolean) => Promise<boolean | undefined>;
  openPdf: (path: string, page: number, valid: () => boolean) => Promise<boolean | undefined>;
  begin: () => () => boolean;
  reportFailure: () => void;
}) {
  const { wiki, scope, current, pdfs, notes, visible } = options;
  const [source, setSource] = useState<{ notes: SearchNote[]; graph: Graph; pdfs: string[] }>();
  const [depth, setDepth] = useState(1);
  const [tags, setTags] = useState(false);
  const [limit, setLimit] = useState(50);
  const [filter, setFilter] = useState("");
  const [choice, setChoice] = useState<{ source: string; paths: string[]; fragment: string; pick: (file: string) => void }>();
  useEffect(() => {
    setChoice(undefined); setFilter(""); setLimit(50);
  }, [current, scope, visible]);

  useEffect(() => {
    if (!visible) { setSource(undefined); return; }
    let cancelled = false;
    const timer = setTimeout(() => {
      void buildGraph(notes, pdfs, () => cancelled).then(graph => {
        if (graph && !cancelled) setSource({ notes, graph, pdfs });
      }).catch(() => { if (!cancelled) options.reportFailure(); });
    }, 80);
    return () => { clearTimeout(timer); cancelled = true; };
  }, [visible, notes, pdfs]);
  const graph = source?.notes === notes && source.pdfs === pdfs && visible ? source.graph : undefined;
  const adjacent = useMemo(() => graph && neighborhood(graph, current, depth, tags), [graph, current, depth, tags]);
  const choices = useMemo(() => options.ready && wiki.draft ? wikiChoices(wiki.draft, current, notes, pdfs) : [],
    [wiki.draft, current, notes, pdfs, options.ready]);
  const active = Math.min(wiki.active, choices.length - 1);
  function insert(idx: number) {
    const row = choices[idx];
    const draft = wiki.draft;
    const editor = document.querySelector<HTMLTextAreaElement>("#editor");
    if (!draft || !row || !editor || editor.value !== draft.source || editor.readOnly || editor.disabled ||
        editor.selectionStart !== draft.from + draft.term.length + 2 || editor.selectionStart !== editor.selectionEnd) return wiki.hide();
    editor.focus();
    editor.setSelectionRange(draft.from, draft.to);
    if (!document.execCommand?.("insertText", false, row.insert)) {
      editor.setRangeText(row.insert, draft.from, draft.to, "end");
      editor.dispatchEvent(new Event("input", { bubbles: true }));
    }
    wiki.hide();
  }
  function key(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (!wiki.draft || event.nativeEvent.isComposing || event.keyCode === 229 || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); wiki.hide(); return; }
    if (!choices.length) return;
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const idx = (active + (event.key === "ArrowDown" ? 1 : -1) + choices.length) % choices.length;
      wiki.setActive(idx);
      document.getElementById("wiki-item-" + idx)?.scrollIntoView({ block: "nearest" });
    } else if (!event.shiftKey && (event.key === "Enter" || event.key === "Tab")) {
      event.preventDefault(); insert(active);
    } else if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) wiki.hide();
  }
  function follow(paths: string[], target: string, jump: (file: string, valid: () => boolean) => Promise<boolean | undefined>) {
    const fragment = linkParts(target).fragment;
    const pick = (path: string) => {
      const valid = options.begin();
      const open = isBinaryDocumentPath(path) ? options.openPdf(path, pdfPage(fragment), valid) : jump(path, valid);
      void open.then(ok => { if (!ok && valid()) options.reportFailure(); })
        .catch(() => { if (valid()) options.reportFailure(); });
    };
    if (paths.length === 1) pick(paths[0]!);
    else if (paths.length) setChoice({ source: current, paths, fragment, pick });
  }
  async function visit(path: string) {
    if (isTag(path)) { options.tagSearch("tag:" + nodeName(path)); return; }
    const valid = options.begin();
    try {
      const ok = await (isBinaryDocumentPath(path) ? options.openPdf(path, 1, valid) : options.openFile(path, valid));
      if (!ok && valid()) options.reportFailure();
    } catch { if (valid()) options.reportFailure(); }
  }
  return {
    current, pdfs, visible, graph, adjacent, depth, setDepth, tags, setTags, visit, follow, select: options.select,
    choice: scope && choice?.source === current ? choice : undefined, dismiss: () => setChoice(undefined),
    previewKey: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key !== "Enter" || event.defaultPrevented || event.nativeEvent.isComposing) return;
      const el = (event.target as HTMLElement).closest<HTMLElement>("[data-wikilink]");
      if (el) { event.preventDefault(); el.click(); }
    },
    key, active, choices, insert, inspect: wiki.inspect, hide: wiki.hide,
    limit, more: () => setLimit(n => n + 50), filter, setFilter,
    backlinks: graph?.edges.filter(e => e.to === current) ?? [],
  };
}
export type Relations = ReturnType<typeof useRelations>;
