import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { ArrowDownIcon, ArrowPathIcon, ArrowUpIcon, CheckIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { t } from "@lingui/core/macro";
import { cleanFamilies, fontVariables, type Appearance, type FontDraft } from "../lib/appearance";

// Deliberately static. The app never enumerates or downloads device fonts.
const choices = [
  "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC",
  "Songti SC", "SimSun", "Noto Serif CJK SC", "Source Han Serif SC", "Kaiti SC",
  "Arial", "Georgia", "Helvetica Neue", "Inter", "Segoe UI", "Times New Roman", "Verdana",
  "Menlo", "Monaco", "Consolas", "JetBrains Mono", "Cascadia Code", "Fira Code", "Courier New",
];
const button = "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-stone-600 hover:bg-stone-200 disabled:opacity-30";
export function FontOrder({ draft, prefs, label, onDraft, onApply }: {
  draft: FontDraft;
  prefs: Appearance;
  label: string;
  onDraft: (next: FontDraft | null) => void;
  onApply: (patch: Partial<Appearance>) => void;
}) {
  const { role, names, query } = draft;
  const families = { ...prefs.families, [role]: names };
  const variables = fontVariables({ ...prefs, families });
  const family = variables[({ uiFont: "--font-sans", bodyFont: "--jtype-body", codeFont: "--font-mono" } as const)[role]];
  const term = query.trim().toLowerCase();
  const matching = choices.filter(choice => choice.toLowerCase().includes(term));
  const options = matching.filter(name => cleanFamilies([...names, name]).length > names.length);
  const custom = cleanFamilies([...names, query]).slice(names.length)[0];
  if (custom && !options.some(n => n.toLowerCase() === custom.toLowerCase())) options.push(custom);
  const move = (index: number, delta: number) => {
    const next = names.slice();
    next.splice(index + delta, 0, ...next.splice(index, 1));
    onDraft({ ...draft, names: next });
  };
  const add = (name: string) => onDraft({ role, names: cleanFamilies([...names, name]), query: "" });
  const close = () => onDraft(null);
  return (
    <Dialog open onClose={close} className="relative z-[150]">
      <DialogBackdrop className="fixed inset-0 bg-stone-950/25" />
      <div className="fixed inset-0 flex items-center justify-center p-3">
        <DialogPanel data-font-order="" className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 text-sm text-stone-900 shadow-xl">
          <header className="flex items-center justify-between">
            <DialogTitle className="text-base font-semibold">{label}</DialogTitle>
            <button type="button" className={button} title={t`Close`} onClick={close}><XMarkIcon className="size-5" /></button>
          </header>
          <p className="mb-3 text-xs text-stone-600">{t`Fonts are tried in order, then the preset. Missing fonts are skipped.`}</p>
          <input type="search" data-autofocus className="sync-input w-full" maxLength={80}
            aria-label={t`Find or enter a font`} placeholder={t`Find or enter a font`} value={query}
            onChange={e => onDraft({ ...draft, query: e.target.value })}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                e.preventDefault();
                if (custom) add(custom);
              }
            }} />
          <div className="mt-1 max-h-32 overflow-y-auto">
            {!options.length && <p className="p-2 text-xs text-stone-500">{names.length >= 10 ? t`Up to 10 fonts` : t`No new font to add`}</p>}
            {options.map(name => <button key={name} type="button" className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-brand-soft"
              onClick={() => add(name)} title={name}>
              <span className="truncate" style={{ fontFamily: JSON.stringify(name) }}>{name}</span>
              <PlusIcon className="size-4 shrink-0 text-brand-dark" />
            </button>)}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-2">
            <h3 className="font-semibold">{t`Font order`}</h3>
            <button type="button" disabled={!names.length} title={t`Reset`} className={button}
              onClick={() => onDraft({ role, names: [], query: "" })}><ArrowPathIcon className="size-4" /></button>
          </div>
          <ol>
            {names.map((name, i) => <li key={name} className="flex items-center gap-1">
              <span className="min-w-0 flex-1 truncate" title={name}>{name}</span>
              <button type="button" title={t`Move up`} className={button} disabled={!i} onClick={() => move(i, -1)}><ArrowUpIcon className="size-4" /></button>
              <button type="button" title={t`Move down`} className={button} disabled={i === names.length - 1} onClick={() => move(i, 1)}><ArrowDownIcon className="size-4" /></button>
              <button type="button" title={t`Remove`} className={button} onClick={() => onDraft({ ...draft, names: names.filter(n => n !== name) })}><XMarkIcon className="size-4" /></button>
            </li>)}
          </ol>
          <div className="my-3 rounded-xl bg-stone-50 p-4 text-base leading-relaxed" style={{ fontFamily: family }}>
            春日记事 · Field notes<br />const total = 128 + 36
          </div>
          <footer className="flex justify-end gap-2">
            <button type="button" className="rounded-lg px-3 py-2 hover:bg-stone-100" onClick={close}>{t`Cancel`}</button>
            <button type="button" className="inline-flex items-center gap-2 rounded-lg bg-brand-dark px-3 py-2 text-white"
              onClick={() => { onApply({ families }); close(); }}><CheckIcon className="size-4" />{t`Apply`}</button>
          </footer>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
