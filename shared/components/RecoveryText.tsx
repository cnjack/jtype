import { useId, useMemo, useRef } from "react";
import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import type { useRecoveryCopy } from "../hooks/useRecoveryCopy";
import { firstChange } from "../lib/firstChange";

export function FirstChange({ saved, edits, savedLabel, editLabel }: {
  saved: string; edits: string; savedLabel: string; editLabel: string;
}) {
  const diff = useMemo(() => firstChange(saved, edits), [saved, edits]);
  if (!diff) return null;
  const { line, prefix } = diff;
  return <div className="mb-3 text-xs">
    <p className="mb-1 font-medium text-stone-700">{t`First difference on line ${line}`}</p>
    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-lg bg-stone-50 p-3">
      <dt className="text-stone-600">{savedLabel}</dt>
      <dd className="whitespace-pre-wrap break-all font-mono">{prefix}<mark className="bg-amber-100 text-amber-950">{diff.saved === null ? <i>{t`End of file`}</i> : diff.savedMarker ? <i>{diff.saved}</i> : diff.saved}</mark></dd>
      <dt className="text-stone-600">{editLabel}</dt>
      <dd className="whitespace-pre-wrap break-all font-mono">{prefix}<mark className="bg-brand-soft text-brand-dark">{diff.edits === null ? <i>{t`End of file`}</i> : diff.editsMarker ? <i>{diff.edits}</i> : diff.edits}</mark></dd>
    </dl>
  </div>;
}

export function RecoveryText({ label, copyLabel, text, disabled, clipboard }: {
  label: string; copyLabel: string; text: string; disabled?: boolean;
  clipboard: ReturnType<typeof useRecoveryCopy>;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const state = clipboard.result?.id === id ? clipboard.result.state : null;
  return <div className="min-w-0 text-sm">
    <div className="mb-1 flex items-center justify-between gap-2">
      <span className="font-medium">{label}</span>
      <button type="button" className="subtle-button gap-1 text-brand-dark" title={copyLabel}
        disabled={disabled || !text} aria-disabled={clipboard.busy}
        onClick={() => { if (field.current && !clipboard.busy) void clipboard.copy(field.current, text); }}>
        <ClipboardDocumentIcon className="size-4" />{copyLabel}
      </button>
    </div>
    <textarea id={id} ref={field} placeholder={text ? undefined : t`Empty text`} aria-label={label} className="h-[30vh] min-h-24 w-full resize-none rounded-lg border border-line p-3 font-mono text-sm" readOnly value={text} />
    {state === "busy" && <p role="status" className="mt-1 text-xs text-stone-600"><Trans>Copying…</Trans></p>}
    {state === "failed" && <p role="alert" className="mt-1 text-xs text-amber-800">
      <Trans>Could not copy. Copy the selected text manually or try again.</Trans>
    </p>}
    {state === "copied" && <p role="status" className="mt-1 text-xs text-brand-dark"><Trans>Copied</Trans></p>}
  </div>;
}
