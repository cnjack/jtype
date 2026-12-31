import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import {
  appearanceKey, constrain, defaults, fontVariables, normalizeAppearance, readAppearance, zoomFor,
  type Appearance, type TemporaryZoom, type ZoomTarget,
} from "../lib/appearance";

type Snapshot = { prefs: Appearance; temporary: TemporaryZoom; storageError: boolean };
let state: Snapshot = { prefs: defaults, temporary: null, storageError: false };
const listeners = new Set<() => void>();
function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => { listeners.delete(callback); };
}
function update(next: Snapshot) {
  if (state.prefs !== next.prefs) {
    for (const [name, value] of Object.entries(fontVariables(next.prefs))) {
      document.documentElement.style.setProperty(name, value);
    }
  }
  state = next;
  listeners.forEach(listener => listener());
}

export function useAppearance() {
  return useSyncExternalStore(subscribe, () => state);
}

/** Call before mounting either app to avoid a flash of the default fonts. */
export function initializeAppearance() {
  function load() {
    try {
      const prefs = readAppearance(localStorage);
      const { temporary } = state;
      const changed = temporary && prefs[temporary.target] !== state.prefs[temporary.target];
      update({ prefs, temporary: changed ? null : temporary, storageError: false });
    } catch {
      update({ ...state, storageError: true });
    }
  }
  load();
  window.addEventListener("storage", event => {
    if (event.key === appearanceKey || event.key === null) load();
  });
}

export function changeAppearance(patch: Partial<Appearance>) {
  const prefs = normalizeAppearance({ ...state.prefs, ...patch });
  let storageError = false;
  try { localStorage.setItem(appearanceKey, JSON.stringify(prefs)); }
  catch { storageError = true; }
  const { temporary } = state;
  update({ prefs, storageError, temporary: temporary && temporary.target in patch ? null : temporary });
  return storageError ? prefs : null;
}

/** A preferences window with unavailable storage still shares the current session. */
export function applySessionAppearance(prefs: Appearance, storageError = true) {
  update({ ...state, prefs: normalizeAppearance(prefs), storageError });
}

export function setTemporaryZoom(temporary: TemporaryZoom) {
  if (temporary && state.prefs[temporary.target] === temporary.value) temporary = null;
  if (state.temporary?.target === temporary?.target && state.temporary?.value === temporary?.value) return;
  update({ ...state, temporary });
}

export function adjustZoom(target: ZoomTarget, delta: number) {
  const current = zoomFor(state.prefs, state.temporary, target);
  setTemporaryZoom({ target, value: delta === 0 ? 100 : constrain(target, current + delta) });
}

/** A single active document per window. Changing pane mode never clears its zoom. */
export function useDocumentZoom(target: ZoomTarget | null, identity: string) {
  const { prefs, temporary } = useAppearance();
  useLayoutEffect(() => {
    return () => setTemporaryZoom(null);
  }, [identity, target]);

  useEffect(() => {
    if (!target) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.altKey ||
          !(event.ctrlKey || event.metaKey) || document.querySelector('[role="dialog"]')) return;
      const key = event.key;
      if (!["+", "=", "-", "0"].includes(key)) return;
      event.preventDefault();
      adjustZoom(target, key === "0" ? 0 : key === "-" ? -10 : 10);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [target]);

  return target ? zoomFor(prefs, temporary, target) : 100;
}
