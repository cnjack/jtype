export type Visit = { path: string; id: string };
export type ReadingFile = Visit & { pdf: boolean; tabOnly?: boolean; version?: string };
export type Trail = { visits: Visit[]; index: number };
export type Place = { top: number; start: number; end: number; page: number; offset: number };
export type ReadingState = { main: Trail; pairs: [string, Trail][]; tabs: Visit[]; places: [string, Place][] };
export const blankTrail = (): Trail => ({ visits: [], index: -1 });
export const initialReading = (): ReadingState => ({ main: blankTrail(), pairs: [], tabs: [], places: [] });
const limit = 24;
export const sameVisit = (a?: Visit, b?: Visit) => !!a && !!b && a.id === b.id && a.path === b.path;
export const currentVisit = (t: Trail) => t.visits[t.index];
export const visitKey = (pane: string, v: Visit) => JSON.stringify([pane, v.id, v.path]);

export function visit(t: Trail, file: Visit): Trail {
  if (sameVisit(currentVisit(t), file)) return t;
  const visits = [...t.visits.slice(0, t.index + 1), { path: file.path, id: file.id }].slice(-limit);
  return { visits, index: visits.length - 1 };
}
export function openTab(state: ReadingState, file: Visit, index?: number): ReadingState {
  const main = index !== undefined && sameVisit(state.main.visits[index], file)
    ? { ...state.main, index } : visit(state.main, file);
  const tabs = state.tabs.some(tab => sameVisit(tab, file)) ? state.tabs :
    [...state.tabs, {path: file.path, id: file.id}].slice(-10);
  return { ...state, main, tabs };
}
export function pair(state: ReadingState, key: string, trail: Trail): ReadingState {
  const pairs = state.pairs.filter(([id]) => id !== key);
  if (trail.visits.length) pairs.push([key, trail]);
  return { ...state, pairs: pairs.slice(-10) };
}
export function neighbor(tabs: Visit[], current: Visit) {
  const i = tabs.findIndex(tab => sameVisit(tab, current));
  return i < 0 ? undefined : tabs[i + 1] ?? tabs[i - 1];
}
export function removeTab(state: ReadingState, file: Visit): ReadingState {
  const keep = (v: Visit) => !sameVisit(v, file);
  const visits = state.main.visits.filter(keep);
  return { ...state, tabs: state.tabs.filter(keep), main: {
    visits, index: state.main.visits.slice(0, state.main.index + 1).filter(keep).length - 1,
  }};
}
const integer = (n: unknown) => typeof n === "number" && Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
export function decodeReading(raw: string | null): ReadingState {
  if (!raw) return initialReading();
  try {
    const obj = JSON.parse(raw);
    function visits(list: Visit[]) {
      return list.slice(-limit).filter(v => typeof v?.path === "string" && typeof v.id === "string")
        .map(({path, id}) => ({path, id}));
    }
    function trail(data: Trail) {
      const list = visits(data.visits);
      return { visits: list, index: Math.min(integer(data.index), list.length - 1) };
    }
    return {
      tabs: visits(obj.tabs).slice(-10), main: trail(obj.main),
      pairs: obj.pairs.slice(-10).map(([key, t]: [string, Trail]) => [String(key), trail(t)]),
      places: obj.places.slice(-48).map(([key, p]: [string, Place]) => [String(key), {
        top: integer(p.top), start: integer(p.start), end: integer(p.end), page: integer(p.page), offset: integer(p.offset),
      }]),
    };
  } catch { return initialReading(); }
}
