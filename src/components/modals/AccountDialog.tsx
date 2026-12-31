import { useEffect, useState } from "react";
import { t } from "@lingui/core/macro";
import { SettingsDialog, SettingsPanel } from "@shared/components/SettingsPanel";
import { useSettingsPanel } from "@shared/hooks/useSettingsPanel";
import { useAppDispatch, useAppState } from "../../app/AppState";
import { useSettingsAccount } from "../../hooks/useSettingsAccount";
import { desktopSections, desktopShortcuts } from "../DesktopSettings";
import { SettingsTools } from "../SettingsTools";

export function AccountDialog() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const account = useSettingsAccount();
  const [active, setActive] = useState<string>(state.accountDialogSection);
  const single = state.mode === "single-file";
  const restricted = single && (active === "account" || active === "workspace");
  const panel = useSettingsPanel(state.accountDialogOpen, active);
  useEffect(() => {
    if (state.accountDialogOpen) setActive(state.accountDialogSection);
  }, [state.accountDialogOpen, state.accountDialogSection]);

  if (!state.accountDialogOpen) return null;
  return (
    <SettingsDialog onClose={() => dispatch({ type: "SET_ACCOUNT_DIALOG", open: false })}
      closeLabel={active === "account" || active === "workspace" ? t`Close account dialog` : undefined}>
      <SettingsPanel {...panel} active={restricted ? "appearance" : active} onSelect={setActive}
        extras={desktopSections(single)} shortcuts={desktopShortcuts()}>
        <SettingsTools activeSection={active} {...account} />
      </SettingsPanel>
    </SettingsDialog>
  );
}
