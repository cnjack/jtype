import { useEffect, useRef, useState } from "react";
import { noteNames, rememberItem, type IndexedNote, type NoteNames } from "../lib/quickOpen";

export function usePaletteQuery(open: boolean) {
  const [query, setQuery] = useState("");
  const [cursor, onCursor] = useState(0);
  const onQuery = (q: string) => { setQuery(q); onCursor(0); };
  useEffect(() => {
    if (!open) { setQuery(""); onCursor(0); }
  }, [open]);
  return { open, query, onQuery, cursor, onCursor };
}

export function useNoteNames(open: boolean, scope: string, current: string | null, load: () => Promise<IndexedNote[]>, active?: IndexedNote) {
  const request = useRef(load);
  request.current = load;
  const [snapshot, setSnapshot] = useState<{ key: string; names: NoteNames; degraded?: boolean }>();
  useEffect(() => { if (current && scope) rememberItem(scope, current); }, [scope, current]);
  useEffect(() => {
    setSnapshot(undefined);
    if (!scope || !open) return;
    let cancelled = false;
    void request.current().then(rows => {
      if (!cancelled) setSnapshot({ key: scope, names: noteNames(rows) });
    }).catch(() => {
      if (!cancelled) setSnapshot({ key: scope, names: new Map(), degraded: true });
    });
    return () => { cancelled = true; };
  }, [open, scope]);
  if (snapshot?.key !== scope) return {};
  if (!active) return snapshot;
  const names = new Map(snapshot.names);
  names.set(active.relativePath, noteNames([active]).get(active.relativePath) ?? []);
  return { names, degraded: snapshot.degraded };
}
