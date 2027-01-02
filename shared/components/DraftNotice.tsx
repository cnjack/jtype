import { useLayoutEffect, useRef, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { t } from "@lingui/core/macro";
import { TrashIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { FirstChange, RecoveryText } from "./RecoveryText";
import { useRecoveryCopy } from "../hooks/useRecoveryCopy";
import type { useNoteDraft } from "../hooks/useNoteDraft";
import { Trans } from "@lingui/react/macro";

type Recovery = ReturnType<typeof useNoteDraft>;

export function DraftNotice({ warning, other, dismiss, retain, expired }: Recovery & { expired?: boolean }) {
  if (expired) return <p role="alert" className="fixed bottom-12 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-amber-100 px-4 py-2 text-sm text-amber-900">
    <Trans>Account changed. Saving paused. Copy your edits before reloading.</Trans>
  </p>;
  if (warning && !other) return <p role="alert" className="fixed bottom-12 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-amber-100 px-4 py-2 text-sm text-amber-900">
    <Trans>Recovery storage is full or unavailable. Save before leaving this note.</Trans>
  </p>;
  if (other === null) return null;
  return <ReviewDraft key={other.key} other={other} dismiss={dismiss} retain={retain} />;
}

function ReviewDraft({ other, dismiss, retain }: {
  other: NonNullable<Recovery["other"]>; dismiss: Recovery["dismiss"]; retain: Recovery["retain"];
}) {
  const [confirm, setConfirm] = useState(false);
  const clipboard = useRecoveryCopy();
  const action = useRef<HTMLButtonElement>(null);
  const [notice, setNotice] = useState<"changed" | "failed" | "keepFailed" | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!confirm && (notice || other.revision)) panel.current?.querySelector("textarea")?.focus();
  }, [notice, other.revision]);
  function discard() {
    const result = dismiss();
    if (result !== "removed") {
      setNotice(result);
      setConfirm(false);
    }
  }
  const label = t`Draft`;
  return <Dialog open onClose={() => { if (confirm) { setConfirm(false); action.current?.focus(); } }} className="relative z-[130]">
    <div className="fixed inset-0 bg-black/20" aria-hidden="true" />
    <div className="fixed inset-0 grid place-items-center p-4">
      <DialogPanel ref={panel} className="max-h-full w-full max-w-xl overflow-auto rounded-xl bg-white p-5 shadow-xl">
        <DialogTitle className="font-semibold"><Trans>Unsaved draft from another revision</Trans></DialogTitle>
        <p className="py-3 text-sm">{other.count > 1
          ? t`Review each draft separately. Remaining drafts: ${other.count}`
          : <Trans>Copy any text you need, or keep this draft to review it later.</Trans>}</p>
        <FirstChange saved={other.saved} edits={other.draft.content} savedLabel={t`Saved note`} editLabel={label} />
        <RecoveryText key={other.revision} label={label} copyLabel={t`Copy draft`} text={other.draft.content}
          clipboard={clipboard} disabled={confirm} />
        {notice && <p role="alert" className="mt-2 text-sm text-amber-800">
          {notice === "changed" && t`Another draft is available. Review it before discarding it.`}
          {notice === "failed" && t`Could not discard the draft. Copy it before trying again.`}
          {notice === "keepFailed" && t`Could not save your choice. Copy your draft, free up space and try again.`}</p>}
        {confirm && <p role="alert" className="mt-2 text-sm text-stone-800">
          <Trans>Discard this local draft? The saved note will stay unchanged.</Trans>
        </p>}
        {/* Keep confirmation and its trigger in disjoint columns, including on touch screens. */}
        <div className="mt-4 grid grid-cols-2 items-center gap-2">
          {confirm ? <button type="button" className="toolbar-button h-auto min-h-9 min-w-0 justify-self-start gap-1 px-2 text-red-700" onClick={discard} title={t`Confirm discard`}>
            <TrashIcon className="size-4 shrink-0" /><Trans>Confirm discard</Trans>
          </button> : <button type="button" className="toolbar-button h-auto min-h-9 min-w-0 justify-self-start px-2" onClick={() => setNotice(retain() ? null : "keepFailed")} title={t`Keep draft`}>
            <Trans>Keep draft</Trans>
          </button>}
          <button ref={action} type="button" className="toolbar-button h-auto min-h-9 min-w-0 justify-self-end gap-1 px-2"
            title={confirm ? t`Cancel` : t`Discard draft`} disabled={clipboard.busy}
            onClick={() => { setNotice(null); setConfirm(!confirm); action.current?.focus(); }}>
            {confirm ? <><XMarkIcon className="size-4 shrink-0" /><Trans>Cancel</Trans></>
              : <><TrashIcon className="size-4 shrink-0" /><Trans>Discard draft</Trans></>}
          </button>
        </div>
      </DialogPanel>
    </div>
  </Dialog>;
}
