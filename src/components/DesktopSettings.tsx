import { useEffect, useRef, useState } from "react";
import { useLingui } from "@lingui/react";
import { t } from "@lingui/core/macro";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { CloudIcon, CommandLineIcon, UserCircleIcon } from "@heroicons/react/24/outline";
import { SettingsPanel } from "@shared/components/SettingsPanel";
import { useSettingsPanel } from "@shared/hooks/useSettingsPanel";
import { applySessionAppearance, changeAppearance, setTemporaryZoom, useAppearance } from "@shared/hooks/useAppearance";
import { type Appearance, type TemporaryZoom } from "@shared/lib/appearance";
import { activateLocale, getDefaultLocale } from "@shared/i18n";
import { useAppDispatch, useAppState, type AppAction } from "../app/AppState";
import { isTauriRuntime } from "../lib/utils";

export function isPreferencesWindow() {
  if (!isTauriRuntime()) return false;
  try { return getCurrentWindow().label === "preferences"; }
  catch { return false; }
}

export async function openPreferences(dispatch: (action: AppAction) => void) {
  if (isTauriRuntime() && mainBridge) {
    try {
      await invoke("open_settings_window", { title: t`Settings` + " – JType" });
      return;
    } catch {
      // Mobile, browser-based development and window creation failures use the same panel.
    }
  }
  dispatch({ type: "SET_ACCOUNT_DIALOG", open: true, section: "appearance" });
}

export function desktopSections(singleFile: boolean) {
  return [
    ...singleFile ? [] : [
      { id: "account", label: t`Profile`, icon: UserCircleIcon },
      { id: "workspace", label: t`General`, icon: CloudIcon },
    ],
    { id: "cli", label: t`Command line`, icon: CommandLineIcon },
  ];
}

export function desktopShortcuts() {
  return [
    { label: t`Quick open`, keys: "Mod+O" },
    { label: t`Save`, keys: "Mod+S" },
    { label: t`Find`, keys: "Mod+F" },
    { label: t`Rename`, keys: "F2" },
  ];
}

// Only display preferences cross this channel. No paths, text or credentials.
const channelName = "jtype-preferences";
function connect() {
  try { return new BroadcastChannel(channelName); }
  catch { return null; }
}
let mainBridge: BroadcastChannel | null = null;
type WindowMessage = { type: "ready" } | { type: "current"; temporary: TemporaryZoom; single: boolean; session?: Appearance }
  | { type: "session"; prefs: Appearance; storageError: boolean }
  | { type: "reset"; markdown: boolean; pdf: boolean };

export function useDesktopPreferences() {
  const dispatch = useAppDispatch();
  const single = useAppState().mode === "single-file";
  const { temporary, prefs, storageError } = useAppearance();
  const current = useRef<WindowMessage>({ type: "current", single, temporary });
  useEffect(() => {
    current.current = { type: "current", single, temporary, session: storageError ? prefs : undefined };
    mainBridge?.postMessage(current.current);
  }, [single, temporary, storageError, prefs]);
  useEffect(() => {
    if (!isTauriRuntime()) return;
    const menu = listen("open-preferences", () => { void openPreferences(dispatch); });
    const section = listen<string>("settings-section", ({ payload }) => {
      if (payload !== "cli" && (current.current.type !== "current" || current.current.single)) return;
      if (payload === "cli" || payload === "account" || payload === "workspace") {
        dispatch({ type: "SET_ACCOUNT_DIALOG", open: true, section: payload });
      }
    });
    const bridge = connect();
    mainBridge = bridge;
    if (bridge) bridge.onmessage = ({ data }: MessageEvent<WindowMessage>) => {
      if (data.type === "ready") bridge.postMessage(current.current);
      if (data.type === "session") applySessionAppearance(data.prefs, data.storageError);
      if (data.type !== "reset" || current.current.type !== "current") return;
      const target = current.current.temporary?.target;
      if ((target === "markdownZoom" && data.markdown) || (target === "pdfZoom" && data.pdf)) setTemporaryZoom(null);
    };
    return () => {
      void menu.then(unlisten => unlisten());
      void section.then(unlisten => unlisten());
      bridge?.close();
      mainBridge = null;
    };
  }, [dispatch]);
}

export function watchDesktopLanguage() {
  window.addEventListener("storage", event => {
    if (event.key === "jtype-locale" && event.newValue) void activateLocale(getDefaultLocale());
  });
}

export function DesktopSettingsWindow() {
  const [active, setActive] = useState("appearance");
  const [singleFile, setSingleFile] = useState(true);
  const panel = useSettingsPanel(true, active);
  const bridge = useRef<BroadcastChannel | null>(null);
  const { i18n } = useLingui();

  useEffect(() => {
    const channel = connect();
    bridge.current = channel;
    if (channel) {
      channel.onmessage = ({ data }: MessageEvent<WindowMessage>) => {
        if (data.type === "current") {
          if (data.session) applySessionAppearance(data.session);
          setSingleFile(data.single);
          setTemporaryZoom(data.temporary);
        }
      };
      channel.postMessage({ type: "ready" });
    }
    const section = listen("show-appearance", () => {
      setActive("appearance");
      panel.onQuery("");
    });
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented && !event.isComposing &&
          !document.querySelector('[data-font-order]')) void invoke("close_settings_window");
    };
    window.addEventListener("keydown", escape);
    return () => {
      void section.then(unlisten => unlisten());
      window.removeEventListener("keydown", escape);
      channel?.close();
    };
  }, [panel.onQuery]);

  function select(section: string) {
    if (["account", "workspace", "cli"].includes(section)) {
      void invoke("close_settings_window", { section });
    } else setActive(section);
  }
  function change(patch: Partial<Appearance>) {
    const session = changeAppearance(patch);
    // Reverting after a failed write may leave localStorage byte-identical,
    // in which case the main window will not receive a storage event.
    if (session || panel.storageError) bridge.current?.postMessage({
      type: "session", prefs: session ?? { ...panel.prefs, ...patch }, storageError: Boolean(session),
    });
    if ("markdownZoom" in patch || "pdfZoom" in patch) {
      bridge.current?.postMessage({ type: "reset", markdown: "markdownZoom" in patch, pdf: "pdfZoom" in patch });
    }
  }
  return (
    <div className="flex h-screen flex-col" lang={i18n.locale}>
      <SettingsPanel {...panel} active={active} onSelect={select} onChange={change}
        extras={desktopSections(singleFile)} shortcuts={desktopShortcuts()} />
    </div>
  );
}
