import { PromptDialogProvider } from "@shared/components/PromptDialogContext";
import { useRemoteSettingsAccount } from "../hooks/useSettingsAccount";
import { profileKeywords } from "@shared/components/Account";
import { SettingsTools } from "./SettingsTools";
import { desktopKeys, shortcutRows } from "@shared/lib/commandCatalog";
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
import { useAppDispatch, useAppState, type AppAction, type AppState } from "../app/AppState";
import { isTauriRuntime } from "../lib/utils";

export function isPreferencesWindow() {
  if (!isTauriRuntime()) return false;
  try { return getCurrentWindow().label === "preferences"; }
  catch { return false; }
}

let destination: AppState["accountDialogSection"] = "appearance";
let opening: Promise<void> | undefined;

export async function openPreferences(
  dispatch: (action: AppAction) => void,
  section: AppState["accountDialogSection"] = "appearance",
) {
  destination = section;
  if (isTauriRuntime() && mainBridge) {
    // The native menu and keydown may both fire for the same shortcut.
    if (opening) return opening;
    opening = invoke<void>("open_settings_window", { title: t`Settings` + " – JType" })
      .then(() => mainBridge?.postMessage({ type: "navigate", section: destination }))
      .catch(() => dispatch({ type: "SET_ACCOUNT_DIALOG", open: true, section: destination }))
      .finally(() => { opening = undefined; });
    return opening;
  }
  dispatch({ type: "SET_ACCOUNT_DIALOG", open: true, section });
}

export function desktopSections(singleFile: boolean) {
  return [
    ...singleFile ? [] : [
      { id: "account", keywords: profileKeywords(), label: t`Profile`, icon: UserCircleIcon },
      { id: "workspace", label: t`General`, icon: CloudIcon },
    ],
    { id: "cli", label: t`Command line`, icon: CommandLineIcon },
  ];
}

export function desktopShortcuts() {
  return shortcutRows(desktopKeys);
}

// Only display preferences and section IDs cross this channel. No paths, text or credentials.
const channelName = "jtype-preferences";
function connect() {
  try { return new BroadcastChannel(channelName); }
  catch { return null; }
}
let mainBridge: BroadcastChannel | null = null;
type WindowMessage = { type: "ready" } | { type: "current"; temporary: TemporaryZoom; single: boolean; session?: Appearance }
  | { type: "navigate"; section: AppState["accountDialogSection"] }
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
    const bridge = connect();
    mainBridge = bridge;
    if (bridge) bridge.onmessage = ({ data }: MessageEvent<WindowMessage>) => {
      if (data.type === "ready") {
        bridge.postMessage(current.current);
        bridge.postMessage({ type: "navigate", section: destination });
      }
      if (data.type === "session") applySessionAppearance(data.prefs, data.storageError);
      if (data.type !== "reset" || current.current.type !== "current") return;
      const target = current.current.temporary?.target;
      if ((target === "markdownZoom" && data.markdown) || (target === "pdfZoom" && data.pdf)) setTemporaryZoom(null);
    };
    return () => {
      void menu.then(unlisten => unlisten());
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
  const account = useRemoteSettingsAccount();
  const panel = useSettingsPanel(true, active);
  const bridge = useRef<BroadcastChannel | null>(null);
  const { i18n } = useLingui();

  useEffect(() => {
    const channel = connect();
    bridge.current = channel;
    if (channel) {
      channel.onmessage = ({ data }: MessageEvent<WindowMessage>) => {
        if (data.type === "navigate") {
          setActive(data.section);
          panel.onQuery("");
          panel.onFontDraft(null);
          panel.onKeyQuery("");
        }
        if (data.type === "current") {
          if (data.session) applySessionAppearance(data.session);
          setSingleFile(data.single);
          if (data.single) setActive(id => id === "account" || id === "workspace" ? "appearance" : id);
          setTemporaryZoom(data.temporary);
        }
      };
      channel.postMessage({ type: "ready" });
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented && !event.isComposing &&
          !document.querySelector('[role="dialog"]')) void invoke("close_settings_window");
    };
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("keydown", escape);
      channel?.close();
    };
  }, [panel.onQuery, panel.onFontDraft, panel.onKeyQuery]);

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
      <SettingsPanel {...panel} active={active} onSelect={setActive} onChange={change}
        extras={desktopSections(singleFile)} shortcuts={desktopShortcuts()}>
        <PromptDialogProvider key={active === "workspace" ? account.view?.scope : active}>
          <SettingsTools activeSection={active} {...account} />
        </PromptDialogProvider>
      </SettingsPanel>
    </div>
  );
}
