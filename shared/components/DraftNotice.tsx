import { useRef } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { Trans } from "@lingui/react/macro";

export function DraftNotice({ warning, other, dismiss, expired }: {
  expired?: boolean; warning: boolean; other: string | null; dismiss: () => void;
}) {
  const draft = useRef<HTMLTextAreaElement>(null);
  if (expired) return <p role="alert" className="fixed bottom-12 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-amber-100 px-4 py-2 text-sm text-amber-900">
    <Trans>Account changed. Saving paused. Copy your edits before reloading.</Trans>
  </p>;
  if (warning) return <p role="alert" className="fixed bottom-12 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-amber-100 px-4 py-2 text-sm text-amber-900">
    <Trans>Recovery storage is full or unavailable. Save before leaving this note.</Trans>
  </p>;
  if (other === null) return null;
  return <Dialog open onClose={() => {}} className="relative z-[130]">
    <div className="fixed inset-0 bg-black/20" aria-hidden="true" />
    <div className="fixed inset-0 grid place-items-center p-4">
      <DialogPanel className="w-full max-w-xl rounded-xl bg-white p-5 shadow-xl">
        <DialogTitle className="font-semibold"><Trans>Unsaved draft from another revision</Trans></DialogTitle>
        <p className="py-3 text-sm"><Trans>The saved note has changed. Copy any text you need before dismissing this draft.</Trans></p>
        <textarea ref={draft} className="h-[35vh] w-full resize-none rounded-lg border border-line p-3 font-mono text-sm" readOnly value={other} />
        <div className="mt-3 flex justify-end gap-2">
          <button className="toolbar-button" onClick={() => {
            draft.current?.focus();
            draft.current?.select();
            void navigator.clipboard?.writeText(other).catch(() => {});
          }}><Trans>Copy draft</Trans></button>
          <button className="toolbar-button" onClick={dismiss}><Trans>Discard draft</Trans></button>
        </div>
      </DialogPanel>
    </div>
  </Dialog>;
}
