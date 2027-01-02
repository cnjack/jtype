import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { DocumentDuplicateIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { save } from "@tauri-apps/plugin-dialog";
import { msg, t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useAppState, useAppDispatch } from "../../app/AppState";
import { tauri } from "../../lib/tauri";
import { FirstChange, RecoveryText } from "@shared/components/RecoveryText";
import { useRecoveryCopy } from "@shared/hooks/useRecoveryCopy";
import { basename } from "../../lib/utils";

export function DiskConflictDialog({ onSavedCopy }: { onSavedCopy: () => void }) {
  const { workspace, diskConflict, currentPath, currentRelativePath, editorContent } = useAppState();
  const dispatch = useAppDispatch();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  if (!diskConflict || diskConflict.path !== currentPath) return null;
  const close = () => {
    if (!saving) {
      setError("");
      dispatch({ type: "DISK_CONFLICT", conflict: null });
    }
  };
  const saveCopy = async () => {
    setSaving(true);
    setError("");
    try {
      const path = await save({
        defaultPath: currentPath.replace(/\.[^.]+$/, " (copy).md"),
        filters: [{ name: "Markdown", extensions: ["md", "markdown", "mkd", "mdown"] }],
      });
      if (!path) return;
      await tauri.createCopy(path, editorContent);
      const disk = await tauri.readFile(currentPath).catch(() => null);
      if (disk === null) {
        onSavedCopy();
        dispatch({ type: "DISK_CONFLICT", conflict: null });
        dispatch({ type: "CLEAR_DOCUMENT" });
      } else {
        dispatch({ type: "RELOAD_AFTER_COPY", path: currentPath, copied: editorContent, disk });
      }
      dispatch({ type: "SET_STATUS", message: msg`Saved a separate copy. ${path}` });
      if (workspace && path.startsWith(workspace.rootPath)) {
        const updated = await tauri.openWorkspace(workspace.rootPath);
        dispatch({ type: "UPDATE_WORKSPACE", workspace: updated });
      }
    } catch (err) {
      setError(String(err));
    } finally {
      setSaving(false);
    }
  };
  return <Dialog open onClose={close} className="relative z-[130]">
    <div className="fixed inset-0 bg-black/20" aria-hidden="true" />
    <div className="fixed inset-0 grid place-items-center p-4">
      <DialogPanel className="max-h-full w-full max-w-3xl overflow-auto rounded-xl bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between gap-4">
          <DialogTitle className="font-semibold">{diskConflict.error ? <Trans>Could not save</Trans> : <Trans>File changed on disk</Trans>}</DialogTitle>
          <button type="button" onClick={close} disabled={saving} title={t`Keep editing`} aria-label={t`Keep editing`}><XMarkIcon className="size-5" /></button>
        </div>
        <p className="my-3 break-all text-sm">{currentRelativePath || basename(currentPath)}</p>
        <p className="mb-4 text-sm text-stone-600">{diskConflict.error || <Trans>Both versions are intact. Save your edits to a new file to reload the disk version, or close to keep editing.</Trans>}</p>
        {diskConflict.disk !== null && <FirstChange saved={diskConflict.disk} edits={editorContent}
          savedLabel={t`On disk`} editLabel={t`Your edits`} />}
        <ConflictTexts key={currentPath} editorContent={editorContent} disk={diskConflict.disk} saving={saving} />
        {error && <p role="alert" className="my-2 text-red-700">{error}</p>}
        <div className="mt-3 flex justify-end">
          <button className="toolbar-button toolbar-button-primary" disabled={saving} title={t`Save a copy and reload`} onClick={() => void saveCopy()}>
            <DocumentDuplicateIcon className="size-4" />{diskConflict.disk === null ? <Trans>Save a copy</Trans> : <Trans>Save a copy and reload</Trans>}
          </button>
        </div>
      </DialogPanel>
    </div>
  </Dialog>;
}

function ConflictTexts({ editorContent, disk, saving }: {
  editorContent: string; disk: string | null; saving: boolean;
}) {
  const clipboard = useRecoveryCopy();
  return <div className="grid gap-3 sm:grid-cols-2">
    <RecoveryText clipboard={clipboard} label={t`Your edits`} copyLabel={t`Copy your edits`} text={editorContent} disabled={saving} />
    {disk === null
      ? <p className="self-center text-sm text-stone-600"><Trans>The file on disk could not be read.</Trans></p>
      : <RecoveryText clipboard={clipboard} label={t`On disk`} copyLabel={t`Copy disk version`} text={disk} disabled={saving} />}
  </div>;
}
