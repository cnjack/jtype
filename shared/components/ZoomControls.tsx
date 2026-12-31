import { ArrowPathIcon, Cog6ToothIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { t } from "@lingui/core/macro";
import { ranges, type ZoomTarget } from "../lib/appearance";

export function SettingsButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-stone-600 hover:bg-brand-soft hover:text-brand-dark"
      title={t`Settings`} aria-label={t`Settings`} onClick={onOpen}>
      <Cog6ToothIcon className="size-5" />
    </button>
  );
}

export function SidebarSettings({ onOpen, shortcut }: { onOpen: () => void; shortcut: string }) {
  return (
    <div className="mx-4 flex shrink-0 items-center justify-between border-t border-line py-1">
      <SettingsButton onOpen={onOpen} />
      <kbd className="pr-2 font-sans text-xs text-brand-gray">{shortcut}</kbd>
    </div>
  );
}

export function ZoomControls({ target, value, onAdjust, onOpen }: {
  target: ZoomTarget; value: number; onAdjust: (delta: number) => void; onOpen: () => void;
}) {
  const { min, max, step } = ranges[target];
  const button = "grid size-6 place-items-center rounded-md hover:bg-brand-soft hover:text-brand-dark disabled:opacity-35";
  return (
    <span id="zoom-indicator" className="inline-flex shrink-0 items-center gap-0.5 text-xs text-stone-600">
      <button type="button" className={button} title={t`Zoom out`} aria-label={t`Zoom out`}
        disabled={value <= min} onClick={() => onAdjust(-step)}><MinusIcon className="size-4" /></button>
      <button type="button" className="min-w-12 rounded-md bg-brand-soft px-1.5 py-1 font-medium text-brand-dark tabular-nums"
        title={t`Open zoom settings`} onClick={onOpen}>{value}%</button>
      <button type="button" className={button} title={t`Zoom in`} aria-label={t`Zoom in`}
        disabled={value >= max} onClick={() => onAdjust(step)}><PlusIcon className="size-4" /></button>
      <button type="button" className={button} title={t`Reset zoom`} aria-label={t`Reset zoom`}
        disabled={value === 100} onClick={() => onAdjust(0)}><ArrowPathIcon className="size-4" /></button>
    </span>
  );
}
