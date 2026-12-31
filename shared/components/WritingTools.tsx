import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, DocumentDuplicateIcon,
  ArrowUturnLeftIcon, DocumentPlusIcon, ViewColumnsIcon, XMarkIcon, CheckIcon } from "@heroicons/react/24/outline";
import { t } from "@lingui/core/macro";
import type { WritingTools } from "../hooks/useWritingTools";
import { localDay, revisionDiff, stepDay } from "../lib/writingTools";

type Props = { tools: WritingTools };
const icon = "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-brand-gray hover:bg-brand-soft hover:text-brand-dark disabled:opacity-40";
const field = "w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-brand";
export function CalendarButton({ tools }: Props) {
  return <button type="button" className={icon} title={t`Daily note`} aria-label={t`Daily note`} onClick={() => tools.show("daily")}><CalendarDaysIcon className="size-4" /></button>;
}
export function HistoryButton({ tools }: Props) {
  return <>
    {tools.canUndo && <button type="button" title={t`Undo extraction`} aria-label={t`Undo extraction`} className={icon} onClick={() => tools.show("undo")}><ArrowUturnLeftIcon className="size-4" /></button>}
    <button type="button" title={t`Version history`} aria-label={t`Version history`} className={icon} onClick={() => tools.show("versions")}><ClockIcon className="size-4" /></button>
  </>;
}
export function SelectionActions({ tools, close }: Props & { close: () => void }) {
  if (!tools.canExtract) return null;
  return <>
    <button type="button" className="context-menu-button" onClick={() => { tools.show("extract"); close(); }}><DocumentPlusIcon className="mr-2 size-4"/>{t`Extract to note`}</button>
    <button type="button" className="context-menu-button" onClick={() => { tools.show("card"); close(); }}><ViewColumnsIcon className="mr-2 size-4"/>{t`Extract to board card`}</button>
  </>;
}

export function WritingDialog({ tools: w }: Props) {
  if (!w.tool) return null;
  const label = {daily: t`Daily note`, versions: t`Version history`, undo: t`Undo extraction`, extract: t`Extract to note`, card: t`Extract to board card`}[w.tool];
  const action = w.tool === "daily" ? t`Open daily note` : w.tool === "versions" ? t`Restore this version` : label;
  const row = w.selectedRow;
  const diff = row && revisionDiff(w.content, row.content);
  const line = diff?.line ?? 1;
  const dismiss = () => { if (!w.busy || (w.tool === "versions" && !row)) w.close(); };
  return <Dialog open onClose={dismiss} className="relative z-[120]">
    <div className="fixed inset-0 grid place-items-center bg-black/20 p-3">
      <DialogPanel className="flex max-h-full w-full max-w-xl flex-col gap-4 overflow-auto rounded-2xl bg-white p-5 text-sm text-stone-800 shadow-xl">
        <div className="flex items-center gap-2">
          <DialogTitle className="flex-1 text-base font-semibold">{label}</DialogTitle>
          <button type="button" className={icon} onClick={dismiss} title={t`Close`} aria-label={t`Close`}><XMarkIcon className="size-5"/></button>
        </div>
        <fieldset disabled={w.busy} className="flex min-w-0 flex-col gap-3">
          {w.tool === "daily" && <>
            <div className="flex flex-wrap items-center gap-1">
              <button type="button" className={icon} onClick={() => w.setDay(stepDay(w.day,-1))} title={t`Previous day`} aria-label={t`Previous day`}><ChevronLeftIcon className="size-4"/></button>
              <input type="date" aria-label={t`Date`} className="min-w-0 flex-1 rounded-lg border border-line p-2" value={w.day} onChange={e => w.setDay(e.target.value)}/>
              <button type="button" className={icon} onClick={() => w.setDay(stepDay(w.day,1))} title={t`Next day`} aria-label={t`Next day`}><ChevronRightIcon className="size-4"/></button>
              <button type="button" className="rounded-lg bg-brand-soft px-3 py-2 text-brand-dark" onClick={() => w.setDay(localDay())}>{t`Today`}</button>
            </div>
            <label>{t`Daily folder`}<input className={field} value={w.options.folder} onChange={e => w.setOptions({...w.options, folder: e.target.value})}/></label>
            {w.writable && <label>{t`Template for new days`}<textarea rows={4} className={field} value={w.options.template} onChange={e => w.setOptions({...w.options, template: e.target.value})}/>
              <small className="text-brand-gray">{"{{date}} · {{yesterday}} · {{tomorrow}}"}</small>
            </label>}
            <p className="break-all text-brand-dark">{w.dated?.path ?? t`Choose a different Markdown path`}</p>
          </>}
          {w.extracting && w.selection && <>
            <blockquote className="max-h-32 overflow-auto whitespace-pre-wrap break-words border-l-2 border-brand pl-3">{w.selection.before.slice(w.selection.from, w.selection.to)}</blockquote>
            {w.tool === "card" && (w.boards.length ? <label>{t`Board`}<select className={field} value={w.board} onChange={e => w.setBoard(e.target.value)}>
              {w.boards.map(path => <option key={path}>{path}</option>)}
            </select></label> : <p>{t`Create a board first`}</p>)}
            <label>{t`Destination name`}<input data-autofocus className={field} value={w.title} onChange={e => w.setTitle(e.target.value)}/></label>
            <p className="text-brand-gray">{t`The original passage will become a link. Undo keeps the new file.`}</p>
          </>}
          {w.tool === "undo" && <p>{t`Restore the passage and keep the new file.`}</p>}
          {w.tool === "versions" && <>
            {!w.busy && !row && !w.error && <p>{t`No saved versions yet`}</p>}
            {row && diff && <>
              <div className="flex items-center gap-2">
                <select className={field} aria-label={t`Saved version`} value={w.selected} onChange={e => { w.select(Number(e.target.value)); w.notice(""); }}>
                  {w.rows.map((r,i) => <option key={r.id} value={i}>{i+1} · {new Date(r.createdAt).toLocaleString(document.documentElement.lang || undefined)} {r.authorUsername}</option>)}
                </select>
                <button type="button" className={icon} title={t`Copy version`} aria-label={t`Copy version`} onClick={async () => {
                  try { await navigator.clipboard.writeText(row.content); w.notice(t`Copied`); }
                  catch { w.notice(t`Copy failed`); }
                }}><DocumentDuplicateIcon className="size-5"/></button>
              </div>
              <pre className="max-h-[30vh] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-stone-50 p-3">{row.content}</pre>
              {row.content === w.content ? <p>{t`Same as current note`}</p> : <>
                <p className="font-medium">{t`Changed range from line ${line}`}</p>
                <div className="max-h-40 overflow-auto whitespace-pre-wrap break-words">
                  {!!diff.removed.length && <div className="bg-red-50 p-2 text-red-900">− {diff.removed.join("\n− ")}</div>}
                  {!!diff.added.length && <div className="bg-brand-soft p-2 text-brand-dark">+ {diff.added.join("\n+ ")}</div>}
                </div>
              </>}
              {w.writable && !w.clean && <p>{t`Save and sync current edits first`}</p>}
            </>}
          </>}
        </fieldset>
        <div className="flex items-center gap-3">
          <p role="status" className="flex-1 break-words text-xs text-stone-600">{w.busy ? t`Working…` : w.error}</p>
          {(w.writable || w.tool === "daily") && <button type="button" disabled={!w.eligible || w.busy} title={action} aria-label={action}
            className="flex items-center gap-2 rounded-lg bg-brand px-3 py-2 text-white disabled:opacity-40" onClick={() => void w.apply()}><CheckIcon className="size-4"/>{action}</button>}
        </div>
      </DialogPanel>
    </div>
  </Dialog>;
}
