import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  blankTrail, currentVisit, decodeReading, initialReading, neighbor, openTab, pair, removeTab, sameVisit, visit, visitKey,
  type Place, type ReadingFile, type ReadingState, type Trail, type Visit,
} from "../lib/reading";

interface ReadingHost {
  scope: string;
  active?: Visit;
  files: ReadingFile[];
  draft?: boolean;
  closeLast: (valid: () => boolean, commit: () => void) => Promise<void>;
  navigate: (target: Visit, valid: () => boolean) => Promise<boolean>;
  read: (target: ReadingFile) => Promise<string | Uint8Array>;
  mode: string;
  focused: boolean;
  exitFocus: () => void;
}
export type Reading = ReturnType<typeof useReading>;

function session(scope: string) {
  const key = "jtype.reading.v1." + scope;
  let saved = initialReading();
  if (scope) {
    try { saved = decodeReading(localStorage.getItem(key)); } catch { /* volatile */ }
  }
  const places = new Map(saved.places);
  let timer: number | undefined;
  let navigationChanged = false;
  const changedPairs = new Set<string>();
  const moved = new Map<string, Place>();
  function persist() {
    clearTimeout(timer);
    if (!scope || (!navigationChanged && !changedPairs.size && !moved.size)) return;
    try {
      // A second window may have updated a different note in the same vault.
      let latest = decodeReading(localStorage.getItem(key));
      if (navigationChanged) latest = { ...latest, main: saved.main, tabs: saved.tabs };
      for (const id of changedPairs) {
        latest = pair(latest, id, saved.pairs.find(([k]) => k === id)?.[1] ?? blankTrail());
      }
      const rest = latest.places.filter(([k]) => !moved.has(k));
      latest.places = [...rest, ...moved].slice(-48);
      localStorage.setItem(key, JSON.stringify(latest));
      navigationChanged = false;
      changedPairs.clear();
      moved.clear();
    } catch { /* volatile */ }
  }
  return {
    scope, get state() { return saved; },
    change(next: ReadingState) {
      if (next.main !== saved.main || next.tabs !== saved.tabs) navigationChanged = true;
      if (next.pairs !== saved.pairs) {
        for (const [id] of [...saved.pairs, ...next.pairs]) {
          if (saved.pairs.find(([k]) => k === id)?.[1] !== next.pairs.find(([k]) => k === id)?.[1]) changedPairs.add(id);
        }
      }
      saved = next;
      persist();
    },
    place(key: string) { return places.get(key); },
    remember(key: string, p: Place) {
      places.delete(key);
      places.set(key, p);
      moved.set(key, p);
      if (moved.size > 48) moved.delete(moved.keys().next().value!);
      clearTimeout(timer);
      timer = window.setTimeout(persist, 200);
      if (places.size > 48) places.delete(places.keys().next().value!);
    },
    persist,
  };
}

function indexOfStep(trail: Trail, step: number, available: (file: Visit) => boolean) {
  for (let i = trail.index + step; i >= 0 && i < trail.visits.length; i += step) {
    if (available(trail.visits[i]!) && !sameVisit(trail.visits[i], currentVisit(trail))) return i;
  }
  return -1;
}

export function useReading(host: ReadingHost) {
  const { active, scope, files, focused } = host;
  const live = useRef(host);
  live.current = host;
  const [book, setBook] = useState(() => session(scope));
  if (book.scope !== scope) setBook(session(scope));
  const [picker, setPicker] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [term, setTerm] = useState("");
  const [secondary, setSecondary] = useState(false);
  const [opening, setOpening] = useState(false);
  const pending = useRef<{ target: Visit; index?: number; closing?: Visit } | null>(null);
  const [, redraw] = useState(0);
  const store = (next: ReadingState) => {
    book.change(next);
    redraw(v => v + 1);
  };
  const primary = active && scope && book.scope === scope ? active : undefined;
  const key = primary ? visitKey("main", primary) : "";
  const { main, pairs, tabs } = book.state;
  const side = pairs.find(([id]) => id === key)?.[1] ?? blankTrail();
  const available = (v: Visit) => files.some(f => sameVisit(v, f));
  const canPair = !!primary && files.some(f => sameVisit(primary, f) && !f.tabOnly && !f.pdf);
  const reference = primary && files.find(f => canPair && !f.tabOnly && sameVisit(f, currentVisit(side)) && !sameVisit(f, primary));
  const paired = !!reference && !focused;
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    if (!paired) return;
    const container = document.querySelector<HTMLElement>(".reading-host");
    if (!container) return;
    const size = () => setNarrow(container.clientWidth <= 680);
    size();
    const observer = new ResizeObserver(size);
    observer.observe(container);
    return () => observer.disconnect();
  }, [paired]);
  const referenceOnly = paired && secondary && narrow;
  const sideKey = reference ? visitKey("side", reference) : "";

  useLayoutEffect(() => {
    // The hosts debounce preview updates. Remove the previous note's links
    // immediately so a fast second click cannot act on the wrong document.
    rendered.current = null;
    if (primary) document.querySelector(".jtype-document .preview")?.replaceChildren();
    setPicker(false);
    setSecondary(false);
    setOpening(false);
    const choice = pending.current;
    pending.current = null;
    if (!primary) return;
    const arrived = choice && sameVisit(primary, choice.target) ? choice : null;
    const next = openTab(book.state, primary, arrived?.index);
    // A failed read, cancelled draft or unrelated navigation leaves the old tab intact.
    store(arrived?.closing ? removeTab(next, arrived.closing) : next);
  }, [book, key]);

  useEffect(() => {
    const save = () => book.persist();
    window.addEventListener("pagehide", save);
    return () => { window.removeEventListener("pagehide", save); save(); };
  }, [book]);

  useEffect(() => {
    if (!focused) return;
    function exit(e: KeyboardEvent) {
      if (e.key !== "Escape" || e.defaultPrevented || e.isComposing ||
          document.querySelector('[role="dialog"], [role="menu"], #wiki-items')) return;
      e.preventDefault();
      live.current.exitFocus();
    }
    window.addEventListener("keydown", exit);
    return () => window.removeEventListener("keydown", exit);
  }, [focused]);

  const previewOnly = host.mode === "preview";
  const explicitJump = useRef(false);
  // Observe the live selection, never sample a reused textarea from the old
  // file's cleanup. Restore before deferred search/heading jumps run.
  useLayoutEffect(() => {
    explicitJump.current = false;
    if (!key || previewOnly) return;
    const el = document.querySelector<HTMLTextAreaElement>("#editor");
    if (!el) return;
    const p = book.place(key);
    function remember() {
      if (!el || !el.clientHeight) return;
      book.remember(key, { top: el.scrollTop, start: el.selectionStart, end: el.selectionEnd, page: 1, offset: 0 });
    }
    const events = ["scroll", "select", "keyup", "pointerup", "input"];
    const frame = requestAnimationFrame(() => {
      if (p && !explicitJump.current && el.clientHeight && el.selectionStart === el.selectionEnd) {
        el.setSelectionRange(p.start, p.end);
        el.scrollTop = p.top;
      }
      for (const type of events) el.addEventListener(type, remember);
    });
    return () => {
      cancelAnimationFrame(frame);
      for (const type of events) el.removeEventListener(type, remember);
    };
  }, [book, key, previewOnly]);

  // Markdown is rendered asynchronously. Restore the preview only when the
  // destination HTML is ready, and let explicit anchors take precedence.
  const previewKey = primary && previewOnly ? visitKey("preview", primary) : "";
  const awaiting = useRef("");
  const rendered = useRef<{ node: HTMLElement; key: string; scope: string } | null>(null);
  useLayoutEffect(() => {
    awaiting.current = previewKey;
    if (!previewKey) return;
    const preview = document.querySelector<HTMLElement>(".jtype-document .preview");
    if (!preview) return;
    const prior = rendered.current;
    if (prior?.node === preview && prior.key === key && prior.scope === scope) {
      // Switching from split to preview leaves the same rendered DOM in place.
      awaiting.current = "";
      const saved = book.place(previewKey);
      if (saved) preview.scrollTop = saved.top;
    }
    function save() {
      if (awaiting.current || !preview?.clientHeight) return;
      book.remember(previewKey, { top: preview.scrollTop, page: 1, start: 0, end: 0, offset: 0 });
    }
    preview.addEventListener("scroll", save);
    return () => preview.removeEventListener("scroll", save);
  }, [book, previewKey]);
  function previewReady(node: HTMLElement, anchor: boolean) {
    if (!sameVisit(live.current.active, primary) || live.current.scope !== scope) return;
    if (anchor) explicitJump.current = true;
    else if (!previewOnly && rendered.current?.key !== key) node.dispatchEvent(new Event("jtype:split-ready"));
    rendered.current = { node, key, scope };
    if (!previewKey || awaiting.current !== previewKey) return;
    awaiting.current = "";
    if (!anchor) node.scrollTop = book.place(previewKey)?.top ?? 0;
  }

  // Reflow can clamp scrollTop before the next animation frame. Keep the last
  // pre-focus offset unless the user actually navigates or edits in focus.
  const lastTop = useRef(0);
  const beforeFocus = useRef<number | undefined>(undefined);
  const previous = useRef({ book, key, previewOnly, focused });
  useLayoutEffect(() => {
    const el = document.querySelector<HTMLElement>(previewOnly ? ".jtype-document .preview" : "#editor");
    const prior = previous.current;
    previous.current = { book, key, previewOnly, focused };
    if (book !== prior.book || key !== prior.key || previewOnly !== prior.previewOnly) {
      beforeFocus.current = undefined;
    }
    if (!el) return;
    if (focused && !prior.focused && book === prior.book && key === prior.key) beforeFocus.current = lastTop.current;
    else if (!focused && beforeFocus.current !== undefined) {
      el.scrollTop = beforeFocus.current;
      beforeFocus.current = undefined;
    }
    const measure = () => { lastTop.current = el.scrollTop; };
    const intent = (e: Event) => { if (!(e instanceof KeyboardEvent && e.key === "Escape")) beforeFocus.current = undefined; };
    const events = ["wheel", "input", "pointerdown", "keydown", "touchstart"];
    measure();
    el.addEventListener("scroll", measure);
    if (focused) for (const name of events) el.addEventListener(name, intent);
    return () => {
      el.removeEventListener("scroll", measure);
      for (const name of events) el.removeEventListener(name, intent);
    };
  }, [book, key, focused, previewOnly]);

  const go = async (file: Visit, index?: number, closing?: Visit) => {
    if (pending.current || (!primary && !host.draft) || !available(file) || sameVisit(primary, file)) return;
    const task = { target: file, index, closing };
    pending.current = task;
    setOpening(true);
    const valid = () => pending.current === task && live.current.scope === scope &&
      live.current.files.some(f => sameVisit(f, file));
    try {
      if (!await host.navigate(file, valid) && pending.current === task) pending.current = null;
    } catch { if (pending.current === task) pending.current = null; }
    finally { setOpening(false); }
  };
  const visible = primary ? tabs.filter(tab => available(tab) || sameVisit(tab, primary)) : [];
  const lastPending = useRef(false);
  async function closeTab(file = primary) {
    if (pending.current || lastPending.current || opening) return;
    if (!file && host.draft) {
      const previous = currentVisit(main);
      const resume = previous && available(previous) ? previous : tabs.filter(available).pop();
      if (resume) return go(resume);
    }
    if (file && !sameVisit(file, primary)) {
      store(removeTab(book.state, file));
      return;
    }
    const next = file && neighbor(visible, file);
    if (next) return go(next, undefined, file);
    const valid = () => live.current.scope === scope &&
      (primary ? sameVisit(primary, live.current.active) : !live.current.active);
    lastPending.current = true;
    try {
      await host.closeLast(valid, () => {
        if (file) store(removeTab(book.state, file));
      });
    } finally { lastPending.current = false; }
  }
  function pick(file: ReadingFile) {
    setPicker(false);
    setSecondary(true);
    store(pair(book.state, key, visit(side, file)));
  }
  function control(t: Trail, step: number) {
    const i = indexOfStep(t, step, v => t === main ? available(v) : files.some(f => sameVisit(v, f)));
    if (i < 0) return;
    return () => {
      if (t === main) void go(t.visits[i]!, i);
      else store(pair(book.state, key, { ...t, index: i }));
    };
  }
  return {
    scope, primary, referenceOnly, previewReady, available: canPair, picker: picker && canPair, show: () => { setTerm(""); setPicker(true); },
    dismiss: () => setPicker(false), term, setTerm, pick, options: !picker || !canPair ? [] : files.filter(f => !f.tabOnly && !sameVisit(f, primary) &&
      f.path.toLowerCase().includes(term.trim().toLowerCase())),
    tabs: visible, closeTab,
    go, opening, back: control(main, -1), forward: control(main, 1),
    reference, paired, secondary, setSecondary, read: host.read, refresh, reload: () => setRefresh(v => v + 1),
    previous: control(side, -1), next: control(side, 1),
    close: () => { setSecondary(false); store(pair(book.state, key, blankTrail())); },
    sideKey, place: () => book.place(sideKey), remember: (p: Place) => book.remember(sideKey, p),
    persist: book.persist,
  };
}
