import { ArrowUturnLeftIcon } from "@heroicons/react/24/outline";
import { t } from "@lingui/core/macro";

export function UndoTask({ undo }: { undo: (() => void) | null }) {
  if (!undo) return null;
  return <button type="button" title={t`Undo task change`} onClick={undo}
    className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-dark hover:bg-stone-200">
    <ArrowUturnLeftIcon className="size-4" />
  </button>;
}
