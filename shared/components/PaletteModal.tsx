import type { ReactNode, KeyboardEvent } from "react";
import { t } from "@lingui/core/macro";
import { fuzzyMatch } from "../lib/utils";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

interface PaletteModalProps {
  open: boolean;
  query: string;
  onQuery: (value: string) => void;
  onClose: () => void;
  ariaLabel: string;
  inputPlaceholder: string;
  inputAriaLabel: string;
  inputId?: string;
  resultsId?: string;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  children: (query: string) => ReactNode;
}

export function PaletteModal({ open, query, onQuery, onClose, ariaLabel, inputPlaceholder, inputAriaLabel, inputId, resultsId, onKeyDown, children }: PaletteModalProps) {
  return (
    <Dialog open={open} onClose={onClose} className="fixed inset-0 z-[80] flex items-start justify-center bg-stone-950/25 px-4 pt-24 backdrop-blur-sm">
      <DialogPanel className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/70 bg-white shadow-2xl shadow-stone-900/20">
        <DialogTitle className="sr-only">{ariaLabel}</DialogTitle>
        <input
          id={inputId}
          className="h-12 w-full border-b border-line bg-white/70 px-4 text-sm font-medium outline-none placeholder:text-brand-gray focus:border-brand/40"
          placeholder={inputPlaceholder}
          aria-label={inputAriaLabel}
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={onKeyDown}
          autoFocus
        />
        <div id={resultsId} className="max-h-[420px] overflow-auto p-2">
          {children(query)}
        </div>
      </DialogPanel>
    </Dialog>
  );
}

type PaletteItem = {
  id: string;
  title: string;
  aliases?: string[];
  shortcut?: string;
  detail?: string;
  disabled?: boolean;
  run: () => void;
};

export function CommandPalette({ items, ...props }: Pick<PaletteModalProps, "open" | "onClose" | "query" | "onQuery"> & {
  items: PaletteItem[];
}) {
  const query = props.query.trim().toLowerCase();
  const filtered = items.filter(item =>
    fuzzyMatch([item.title, ...(item.aliases ?? []), item.id].join(" "), query)
  ).slice(0, 40);
  const run = (item: PaletteItem) => {
    props.onClose();
    item.run();
  };
  return (
    <PaletteModal {...props} ariaLabel={t`Command palette`} inputPlaceholder={t`Search commands...`}
      inputAriaLabel={t`Search commands`} resultsId="command-results"
      onKeyDown={event => {
        const match = filtered.length === 1 ? filtered[0] : undefined;
        if (event.key === "Enter" && !event.nativeEvent.isComposing && query && match && !match.disabled) {
          event.preventDefault();
          run(match);
        }
      }}>
      {() => filtered.length === 0 ? (
        <p className="p-3 text-sm text-stone-500">{t`No commands found.`}</p>
      ) : filtered.map(item => (
        <button key={item.id} type="button" className="command-row" disabled={item.disabled}
          title={item.title} onClick={() => run(item)}>
          <span className="min-w-0">
            <span className="block font-semibold">{item.title}</span>
            {item.detail && <span className="block text-xs text-stone-500">{item.detail}</span>}
          </span>
          <span className="shrink-0 text-xs text-stone-500">{item.shortcut}</span>
        </button>
      ))}
    </PaletteModal>
  );
}
