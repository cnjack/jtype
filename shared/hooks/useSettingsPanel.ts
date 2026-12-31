import { useEffect, useState } from "react";
import { useLingui } from "@lingui/react";
import { activateLocale, type SupportedLocale } from "../i18n";
import { changeAppearance, useAppearance } from "./useAppearance";

export function useSettingsPanel(open: boolean, section: string) {
  const { i18n } = useLingui();
  const [query, setQuery] = useState("");
  const [keyQuery, setKeyQuery] = useState("");
  const appearance = useAppearance();
  useEffect(() => {
    setQuery("");
    setKeyQuery("");
  }, [open, section]);
  return {
    ...appearance, onChange: changeAppearance,
    platform: navigator.platform,
    query, onQuery: setQuery, keyQuery, onKeyQuery: setKeyQuery,
    locale: i18n.locale as SupportedLocale, onLocale: activateLocale,
  };
}
