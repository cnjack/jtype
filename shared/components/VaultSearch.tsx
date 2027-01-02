import { RelationsPanel } from "./NoteRelations";
import { ShareIcon } from "@heroicons/react/24/outline";
import { t } from "@lingui/core/macro";
import {
  ArrowPathIcon, BookmarkIcon, BookmarkSquareIcon, DocumentMagnifyingGlassIcon, ListBulletIcon,
  MagnifyingGlassIcon, Squares2X2Icon, TableCellsIcon, TrashIcon, XMarkIcon,
} from "@heroicons/react/24/outline";
import type { VaultSearch } from "../hooks/useVaultSearch";
import type { SearchHit, ViewLayout } from "../lib/vaultSearch";

const tool = "grid size-7 shrink-0 place-items-center rounded-md text-brand-gray hover:bg-brand-soft hover:text-brand-dark focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-40";

export function SearchButton({ search }: { search: VaultSearch }) {
  return <><button type="button" title={t`Search notes`} aria-label={t`Search notes`} aria-pressed={search.open && !search.links.visible}
    className="sidebar-action shrink-0 px-2" onClick={() => search.open && !search.links.visible ? search.close() : search.show()}>
    <DocumentMagnifyingGlassIcon className="size-4" />
  </button>
    <button type="button" title={t`Note graph`} aria-label={t`Note graph`} aria-pressed={search.links.visible}
      className="sidebar-action shrink-0 px-2" onClick={() => search.links.visible ? search.close() : search.graph()}>
      <ShareIcon className="size-4" />
    </button></>;
}

export function SavedViews({ search }: { search: VaultSearch }) {
  if (!search.views.length) return null;
  return <section className="mb-3 px-3" aria-label={t`Saved views`}>
    <div className="mb-1 flex items-center gap-2 text-xs font-medium text-brand-gray">
      <BookmarkSquareIcon className="size-4" />{t`Saved views`}
    </div>
    {search.views.map(v => {
      const Icon = v.layout === "table" ? TableCellsIcon : v.layout === "cards" ? Squares2X2Icon : ListBulletIcon;
      return <div className="group flex items-center gap-1" key={v.name}>
        <button type="button" className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-brand-soft"
          onClick={() => search.show(v.layout, v.query, v.mode === "ranked" ? "ranked" : "exact")} title={v.query || v.name}>
          <Icon className="size-4 shrink-0 text-brand-gray" /><span className="truncate">{v.name}</span>
        </button>
        <button type="button" className={tool} title={t`Remove saved view`} aria-label={t`Remove saved view` + " " + v.name}
          onClick={() => search.remove(v.name)}><TrashIcon className="size-4" /></button>
      </div>;
    })}
  </section>;
}

function Result({ hit, search }: { hit: SearchHit; search: VaultSearch }) {
  const { note } = hit;
  const { layout, selected } = search;
  const active = selected?.note.relativePath === note.relativePath && selected.offset === hit.offset;
  const heading = hit.heading;
  const details = [...note.properties].filter(([key]) => !["title", "tags", "description", "aliases"].includes(key)).slice(0, 3);
  return <div className={"flex items-center border-line " +
    (layout === "cards" ? "mb-2 rounded-lg border bg-white shadow-sm" : "border-b") + (active ? " ring-1 ring-inset ring-brand" : "")}>
    <button type="button" title={note.relativePath} aria-current={active} onClick={() => void search.select(hit)}
      className="min-w-0 flex-1 rounded-md px-2 py-2.5 text-left text-xs hover:bg-brand-soft focus-visible:bg-brand-soft">
      <span className="flex items-baseline justify-between gap-2">
        <span className="truncate text-sm font-medium text-stone-900">{note.title}</span>
        {layout === "lines" && <span className="text-brand-gray tabular-nums">L{hit.line}</span>}
      </span>
      <span className="block truncate text-brand-gray">{note.relativePath}</span>
      {layout === "lines" && <span className="mt-1 block break-words text-[13px] leading-5 text-stone-700">
        {hit.before}<mark className="rounded-sm bg-brand-soft font-semibold text-brand-dark">{hit.match}</mark>{hit.after}
      </span>}
      {layout === "cards" && note.summary && <span className="mt-1 block break-words leading-5 text-stone-600">{note.summary}</span>}
      {layout !== "lines" && details.map(([key, values]) =>
        <span key={key} className="mt-1 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-1">
          <span className="truncate text-brand-gray">{key}</span><span className="truncate">{values.join(", ")}</span>
        </span>)}
      {layout !== "lines" && note.tags.size > 0 && <span className="mt-1 block truncate text-brand-dark">{[...note.tags].map(tag => "#" + tag).join(" ")}</span>}
    </button>
    {heading && <button type="button" className={tool} title={t`Bookmark heading`} aria-label={t`Bookmark heading` + " " + heading}
      onClick={() => void search.bookmark(hit)}><BookmarkIcon className="size-4" /></button>}
  </div>;
}

function NoteTable({ search }: { search: VaultSearch }) {
  const rows = search.matches.results;
  const columns = Array.from(new Set(rows.flatMap(hit => [...hit.note.properties.keys()])))
    .filter(key => !["title", "tags", "aliases", "description"].includes(key)).slice(0, 4);
  if (!rows.length) return null;
  return <div className="overflow-x-auto pb-1">
    <table aria-label={t`Table view`} className="w-full border-collapse text-left text-xs">
      <thead><tr className="border-b border-line text-brand-gray">
        <th className="p-1.5 font-medium">{t`File`}</th>
        {columns.map(col => <th className="max-w-36 truncate p-1.5 font-medium" key={col} title={col}>{col}</th>)}
        <th className="p-1.5 font-medium">{t`Tags`}</th>
      </tr></thead>
      <tbody>{rows.map(hit => {
        const { note } = hit;
        return <tr key={note.relativePath} className="border-b border-line hover:bg-brand-soft aria-selected:bg-brand-soft"
          aria-selected={note.relativePath === search.selected?.note.relativePath}>
          <td className="p-1.5"><button type="button" title={note.relativePath} onClick={() => void search.select(hit)}
            className="block max-w-36 text-left text-brand-dark">
            <span className="block truncate font-medium">{note.title}</span>
            <span className="block truncate text-brand-gray">{note.relativePath}</span>
          </button></td>
          {columns.map(col => {
            const value = note.properties.get(col)?.join(", ");
            return <td key={col} title={value} className="max-w-36 truncate p-1.5">{value || "—"}</td>;
          })}
          <td className="max-w-36 truncate p-1.5" title={[...note.tags].join(", ")}>{[...note.tags].join(", ") || "—"}</td>
        </tr>;
      })}</tbody>
    </table>
  </div>;
}

export function SearchPanel({ search }: { search: VaultSearch }) {
  if (search.links.visible) return <RelationsPanel search={search} />;
  const { matches, layout, query, busy, failure } = search;
  const modes = [
    ["lines", t`Search results`, ListBulletIcon], ["table", t`Table view`, TableCellsIcon], ["cards", t`Card view`, Squares2X2Icon],
  ] as const;
  const empty = !query && layout === "lines";
  return <section className="flex min-h-0 flex-1 flex-col gap-2" aria-label={t`Search notes`}>
    <div className="px-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-stone-800">{layout === "lines" ? t`Search notes` : t`View existing notes`}</h2>
        <div className="flex gap-0.5">
          <button type="button" className={tool} title={t`Save view`} aria-label={t`Save view`} disabled={empty}
            onClick={() => void search.bookmark()}><BookmarkIcon className="size-4" /></button>
          <button type="button" className={tool} title={t`Refresh results`} aria-label={t`Refresh results`}
            onClick={search.reload}><ArrowPathIcon className="size-4" /></button>
          <button type="button" className={tool} title={t`Close search`} aria-label={t`Close search`}
            onClick={search.close}><XMarkIcon className="size-4" /></button>
        </div>
      </div>
      <label className="mt-1 flex items-center gap-2 rounded-lg border border-line bg-white px-2 focus-within:border-brand">
        <MagnifyingGlassIcon className="size-4 shrink-0 text-brand-gray" />
        <input type="search" className="h-9 min-w-0 flex-1 text-sm outline-none" ref={search.input} value={query}
          placeholder={t`Text, tag or property`} aria-label={t`Search note contents`}
          onChange={event => search.update(event.target.value)} onKeyDown={event => {
            if (event.nativeEvent.isComposing || event.keyCode === 229) return;
            if (event.key === "Enter" && matches.results[0] && !busy) void search.select(matches.results[0]);
            if (event.key === "Escape") { event.preventDefault(); search.close(); }
          }} />
      </label>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
        <div className="inline-flex rounded-md bg-stone-100 p-0.5 text-xs text-stone-600">
          {(["ranked", "exact"] as const).map(mode => <button type="button" key={mode}
            className="rounded px-2 py-1 aria-pressed:bg-white aria-pressed:text-brand-dark aria-pressed:shadow-sm"
            aria-pressed={search.mode === mode} onClick={() => search.changeMode(mode)}
            title={mode === "ranked" ? t`Match all terms and rank notes with BM25` : t`Match consecutive text on one line`}>
            {mode === "ranked" ? t`Relevance` : t`Exact match`}
          </button>)}
        </div>
        <div className="flex items-center gap-0.5">
          {modes.map(([key, label, Icon]) => <button key={key} type="button" title={label} aria-label={label} aria-pressed={layout === key}
            className={tool + " aria-pressed:bg-brand-soft aria-pressed:text-brand-dark"} onClick={() => search.changeLayout(key as ViewLayout)}>
            <Icon className="size-4" /></button>)}
        </div>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span role="status" className="text-xs text-brand-gray">
          {busy ? t`Searching…` : failure || empty ? "" : matches.count + " " + (layout === "lines" ? t`matches` : t`notes`)}
        </span>
      </div>
      {search.message && <p role="alert" className="mt-2 text-xs text-amber-800">{search.message}</p>}
    </div>
    <div onScroll={search.rememberScroll} ref={search.resultsRef} className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
      {failure ? <p role="alert" className="text-sm text-amber-800">{t`Search unavailable. Refresh to retry.`}</p>
        : matches.tooLong ? <p role="alert" className="text-sm text-amber-800">{t`Shorten your search to 4096 characters.`}</p>
        : empty ? <div className="space-y-2 py-2 text-xs text-brand-gray">
          <p>{t`Try a filter`}</p>
          {["path:", "tag:#", 'task-todo:""', "[owner:]", "heading:"].map(value =>
            <button type="button" key={value} className="mr-1 rounded-md border border-line bg-white px-2 py-1 text-brand-dark"
              onClick={() => { search.update(value); search.input.current?.focus(); }}>{value}</button>)}
        </div>
        : !busy && !matches.count ? <p className="py-3 text-xs text-brand-gray">{t`No matches`}</p> : null}
      {!failure && !busy && <div data-testid="note-matches">
        {layout === "table" ? <NoteTable search={search} /> : matches.results.map(hit => <Result key={hit.note.relativePath + ":" + hit.offset} hit={hit} search={search} />)}
        {matches.count > matches.results.length && <button type="button" className="command-row" onClick={search.more}>{t`Show more`}</button>}
      </div>}
      <div className="-mx-3 mt-4"><SavedViews search={search} /></div>
    </div>
  </section>;
}
