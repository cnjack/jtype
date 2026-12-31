import { useEffect, useState } from "react";
import { useLingui } from "@lingui/react";
import { activateLocale, type SupportedLocale } from "../i18n";
import type { FontDraft } from "../lib/appearance";
import { changeAppearance, useAppearance } from "./useAppearance";

export function useSettingsPanel(open: boolean, section: string) {
  const { i18n } = useLingui();
  const [query, setQuery] = useState("");
  const [keyQuery, setKeyQuery] = useState("");
  const appearance = useAppearance();
  const [fontDraft, setFontDraft] = useState<FontDraft | null>(null);
  useEffect(() => {
    setQuery("");
    setKeyQuery("");
    setFontDraft(null);
  }, [open, section]);
  return {
    fontDraft, onFontDraft: setFontDraft,
    ...appearance, onChange: changeAppearance,
    platform: navigator.platform,
    query, onQuery: setQuery, keyQuery, onKeyQuery: setKeyQuery,
    locale: i18n.locale as SupportedLocale, onLocale: activateLocale,
  };
}
