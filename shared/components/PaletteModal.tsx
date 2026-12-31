import { t } from "@lingui/core/macro";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { DocumentPlusIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { fuzzyMatch } from "../lib/utils";
import { quickResults, recentItems, rememberItem, type NoteNames, type OpenItem } from "../lib/quickOpen";

export type PaletteItem = {
  id: string;
  title: string;
  aliases?: string[];
  shortcut?: string;
  detail?: string;
  disabled?: boolean;
  run: () => void;
};

interface PaletteProps {
  open: boolean;
  query: string;
  onQuery: (value: string) => void;
  onClose: () => void;
  cursor: number;
  onCursor: (index: number) => void;
}

function PaletteModal({ open, query, onQuery, onClose, cursor, onCursor, label, inputLabel, resultsId,
  inputId, rows, create, loading, degraded, onRun }: PaletteProps & {
  label: string; inputLabel: string; inputId?: string; resultsId: string; rows: PaletteItem[];
  create?: PaletteItem;
  loading?: boolean;
  degraded?: boolean;
  onRun?: (item: PaletteItem) => void;
}) {
  const active = rows[cursor] && !rows[cursor].disabled ? cursor : rows.findIndex(item => !item.disabled);
  function run(item?: PaletteItem) {
    if (!item || item.disabled) return;
    onClose();
    onRun?.(item);
    item.run();
  }
  function move(step: number) {
    for (let n = 1; n <= rows.length; n++) {
      const index = (active + step * n + rows.length * 2) % rows.length;
      if (!rows[index]?.disabled) {
        onCursor(index);
        document.getElementById(resultsId + "-" + index)?.scrollIntoView({ block: "nearest" });
        break;
      }
    }
  }
  return (
    <Dialog open={open} onClose={onClose} className="relative z-[80]">
      <DialogBackdrop className="fixed inset-0 bg-stone-950/25 backdrop-blur-sm" />
      <div className="fixed inset-0 flex items-start justify-center px-4 pt-[12vh]">
        <DialogPanel className="flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
          <DialogTitle className="sr-only">{label}</DialogTitle>
          <label className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4 focus-within:border-brand">
            <MagnifyingGlassIcon className="size-5 text-brand-gray" />
            <input id={inputId} data-autofocus type="text" autoComplete="off" spellCheck={false}
              className="h-full min-w-0 flex-1 text-sm outline-none placeholder:text-brand-gray"
              placeholder={inputLabel} aria-label={inputLabel} aria-controls={resultsId}
              aria-activedescendant={active >= 0 ? resultsId + "-" + active : undefined}
              value={query} onChange={e => onQuery(e.target.value)}
              onKeyDown={e => {
                if (e.nativeEvent.isComposing || e.keyCode === 229 || e.altKey || e.ctrlKey || e.metaKey) return;
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  move(e.key === "ArrowDown" ? 1 : -1);
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  if (!e.shiftKey && degraded && rows[active] === create) return;
                  run(e.shiftKey ? create : rows[active]);
                }
              }} />
            <kbd className="rounded border border-line px-1.5 text-xs text-brand-gray">Esc</kbd>
          </label>
          <div id={resultsId} className="min-h-0 max-h-[26rem] overflow-y-auto p-2">
            {degraded && <p className="p-3 text-xs text-brand-gray" role="status">{t`Aliases unavailable. Search by filename.`}</p>}
            {loading && <p className="p-3 text-xs text-brand-gray" role="status">{t`Searching aliases…`}</p>}
            {!rows.length && !loading && <p className="p-3 text-sm text-brand-gray">{t`No matches`}</p>}
            {rows.map((item, index) => (
              <button key={item.id} id={resultsId + "-" + index} type="button" className="command-row"
                aria-current={index === active} disabled={item.disabled} title={item.title}
                onPointerMove={() => { if (!item.disabled && active !== index) onCursor(index); }}
                onFocus={() => onCursor(index)} onClick={() => run(item)}>
                {item === create && <DocumentPlusIcon className="size-4 shrink-0 text-brand-dark" />}
                <span className="min-w-0 flex-1 text-left">
                  <span className="block truncate font-medium">{item.title}</span>
                  {item.detail && <span className="block truncate text-xs text-brand-gray">{item.detail}</span>}
                </span>
                {item.shortcut && <kbd className="shrink-0 text-xs text-brand-gray">{item.shortcut}</kbd>}
              </button>
            ))}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}

export function QuickOpen({ items, names, degraded, scope, onOpen, onCreate, ...props }: PaletteProps & {
  items: OpenItem[]; names?: NoteNames; degraded?: boolean; scope: string;
  onOpen: (item: OpenItem) => void; onCreate?: (path: string) => void;
}) {
  if (!props.open) return null;
  const results = quickResults(items, names ?? new Map(), props.query, recentItems(scope));
  const rows: PaletteItem[] = results.items.map(item => ({
    id: item.id, title: item.relativePath.split("/").pop() || item.relativePath,
    detail: [item.relativePath.includes("/") ? item.relativePath : "", ...names?.get(item.relativePath) ?? []].filter(Boolean).join(" · "),
    run: () => onOpen(item),
  }));
  const path = results.create;
  const create = onCreate && path && names ? {
    id: "create:" + path, title: t`Create` + " “" + path + "”", shortcut: "⇧ ↵", run: () => onCreate(path),
  } : undefined;
  if (create) rows.push(create);
  return <PaletteModal {...props} label={t`Quick switcher`} inputLabel={t`Open or create Document`}
    inputId="quick-switcher-input" resultsId="quick-results" loading={!names} degraded={degraded} rows={rows} create={create} />;
}

export function CommandPalette({ items, ...props }: PaletteProps & { items: PaletteItem[] }) {
  const query = props.query.trim().toLowerCase();
  const recent = recentItems("commands");
  const score = (item: PaletteItem) => {
    const terms = [item.title, ...item.aliases ?? [], item.id].map(s => s.toLowerCase());
    if (query && !terms.some(s => fuzzyMatch(s, query))) return Infinity;
    const rank = !query || terms.includes(query) ? 0 : terms.some(s => s.includes(query)) ? 1 : 2;
    const pos = recent.indexOf(item.id);
    return (item.disabled ? 500 : 0) + rank * 100 + (pos < 0 ? 50 : pos);
  };
  const rows = items.map(item => ({ item, score: score(item) })).filter(x => Number.isFinite(x.score))
    .sort((a, b) => a.score - b.score).slice(0, 60).map(x => x.item);
  return <PaletteModal {...props} label={t`Command palette`} inputLabel={t`Search commands`}
    resultsId="command-results" rows={rows} onRun={item => rememberItem("commands", item.id)} />;
}
