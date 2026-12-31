import { t } from "@lingui/core/macro";
import { CommandPalette as Palette } from "@shared/components/PaletteModal";
import { usePaletteQuery } from "@shared/hooks/usePaletteQuery";
import { useAppDispatch, useAppState } from "../../app/AppState";
import { useCommandsList } from "../../app/App";

export function CommandPalette() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const commands = useCommandsList();
  const palette = usePaletteQuery(state.commandPaletteOpen);
  if (!palette.open) return null;

  const items = commands.filter(c => c.id !== "view.commandPalette").map(command => {
    const disabled = !command.isEnabled();
    const detail = disabled ? command.disabledReason?.() ?? t`Unavailable` : command.scope?.join(", ");
    return { ...command, disabled, detail };
  });
  return (
    <Palette {...palette} items={items} onClose={() => dispatch({ type: "SET_COMMAND_PALETTE", open: false })} />
  );
}
