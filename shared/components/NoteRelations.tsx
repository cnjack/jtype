import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { t } from "@lingui/core/macro";
import { ArrowPathIcon, GlobeAltIcon, ShareIcon, TagIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { isTag, nodeName } from "../lib/relations";
import type { Relations } from "../hooks/useRelations";
import type { VaultSearch } from "../hooks/useVaultSearch";

const icon = "grid size-7 shrink-0 place-items-center rounded-md text-brand-gray hover:bg-brand-soft hover:text-brand-dark aria-pressed:bg-brand-soft aria-pressed:text-brand-dark focus-visible:ring-2 focus-visible:ring-brand";

export function WikiSuggestions({ links }: { links: Relations }) {
  if (!links.choices.length) return null;
  return <section className="relative z-10 border-b border-line bg-white px-3 py-1.5" aria-label={t`Link suggestions`}>
    <div className="flex items-center justify-between text-xs font-medium text-brand-gray">
      {t`Link suggestions`}
      <button type="button" className={icon} title={t`Dismiss`} aria-label={t`Dismiss`} onMouseDown={e => e.preventDefault()} onClick={links.hide}>
        <XMarkIcon className="size-4" />
      </button>
    </div>
    <div id="wiki-items" role="listbox" aria-label={t`Link suggestions`} className="max-h-[min(22vh,150px)] overflow-auto">
      {links.choices.map((row, idx) => <button type="button" key={idx} id={"wiki-item-" + idx} role="option"
        aria-selected={idx === links.active} tabIndex={-1} title={row.insert}
        onMouseDown={event => event.preventDefault()} onClick={() => links.insert(idx)}
        className="flex w-full items-baseline justify-between gap-3 rounded-md px-2 py-1 text-sm hover:bg-brand-soft aria-selected:bg-brand-soft aria-selected:text-brand-dark">
        <span className="truncate">{row.label}</span>
        <span className="max-w-[65%] truncate text-xs text-brand-gray">{row.path}</span>
      </button>)}
    </div>
  </section>;
}

export function ChooseNote({ links }: { links: Relations }) {
  const item = links.choice;
  return <Dialog open={!!item} onClose={links.dismiss} className="relative z-[110]">
    <div className="fixed inset-0 grid place-items-center bg-black/20 p-4">
      <DialogPanel className="w-full max-w-md rounded-xl bg-white p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between">
          <DialogTitle className="text-sm font-semibold">{t`Choose a link destination`}</DialogTitle>
          <button type="button" title={t`Dismiss`} aria-label={t`Dismiss`} className={icon} onClick={links.dismiss}>
            <XMarkIcon className="size-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">{item?.paths.map(path =>
          <button key={path} type="button" className="block w-full break-words rounded-md p-2 text-left text-sm hover:bg-brand-soft focus:bg-brand-soft"
            onClick={() => { links.dismiss(); item.pick(path); }}>{path}</button>)}</div>
      </DialogPanel>
    </div>
  </Dialog>;
}

// A compact overview of the first neighborhood. The filterable list underneath
// provides full paths and access to nodes outside the diagram.
function Diagram({ links }: { links: Relations }) {
  const net = links.adjacent;
  if (!net || !net.paths.length || (links.depth && !net.edges.length)) return null;
  const all = net.paths;
  const first = all.includes(links.current) ? links.current : all[0]!;
  const nodes = [first, ...all.filter(p => p !== first).slice(0, 8)];
  const points = nodes.map((path, i) => {
    const angle = 2 * Math.PI * (i - 1) / (nodes.length - 1) - Math.PI / 2;
    return { path, x: i ? 112 + Math.cos(angle) * 78 : 112, y: i ? 92 + Math.sin(angle) * 72 : 92 };
  });
  const lookup = new Map(points.map(p => [p.path, p]));
  const edges = new Set<string>();
  return <svg role="group" aria-label={t`Linked notes`} className="mx-auto block w-full max-w-72 rounded-xl bg-brand-soft/60" viewBox="0 0 224 196">
    {net.edges.map(edge => {
      const a = lookup.get(edge.from), b = lookup.get(edge.to);
      if (!a || !b) return null;
      const key = JSON.stringify([a.path, b.path].sort());
      if (edges.has(key)) return null;
      edges.add(key);
      return <line key={key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="stroke-brand/40" strokeDasharray={isTag(b.path) ? "3 2" : undefined} />;
    })}
    {points.map(({ path, x, y }) => {
      const label = nodeName(path);
      return <g key={path} role="button" tabIndex={0} aria-label={isTag(path) ? label : path}
        className="cursor-pointer fill-brand-dark hover:fill-brand focus:fill-brand" transform={`translate(${x} ${y})`}
        onClick={() => void links.visit(path)} onKeyDown={e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); void links.visit(path); }
        }}>
        <title>{isTag(path) ? label : path}</title>
        <circle r={path === links.current ? 7 : 5} className={isTag(path) ? "fill-white stroke-brand" : "stroke-white"} strokeWidth={2} />
        <text y={17} textAnchor="middle" fontSize={10}>{label.length > 9 ? label.slice(0, 8) + "…" : label}</text>
      </g>;
    })}
  </svg>;
}

export function RelationsPanel({ search }: { search: VaultSearch }) {
  const { links } = search;
  const local = !!links.depth;
  const paths = links.adjacent?.paths.filter(p => (isTag(p) ? nodeName(p) : p).toLowerCase().includes(links.filter.toLowerCase())) ?? [];
  const many = paths.length > links.limit || links.backlinks.length > links.limit;
  return <section aria-label={t`Note graph`} className="flex min-h-0 flex-1 flex-col px-3">
    <div className="mb-1 flex items-center gap-1">
      <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{t`Note graph`}</h2>
      <button type="button" className={icon} title={t`Refresh results`} aria-label={t`Refresh results`} onClick={search.reload}><ArrowPathIcon className="size-4" /></button>
      <button type="button" className={icon} title={t`Close graph`} aria-label={t`Close graph`} onClick={search.close}><XMarkIcon className="size-4" /></button>
    </div>
    <div className="mb-2 flex items-center gap-1">
      <button type="button" className={icon} disabled={!links.current} title={t`Local graph`} aria-label={t`Local graph`} aria-pressed={local} onClick={() => links.setDepth(1)}><ShareIcon className="size-4" /></button>
      <button type="button" className={icon} title={t`All files`} aria-label={t`All files`} aria-pressed={!local} onClick={() => links.setDepth(0)}><GlobeAltIcon className="size-4" /></button>
      {local && <select aria-label={t`Depth`} className="rounded-md border border-line bg-white p-1 text-xs" value={links.depth} onChange={e => links.setDepth(Number(e.target.value))}>
        {[1, 2, 3].map(n => <option key={n} value={n}>{t`Depth`} {n}</option>)}
      </select>}
      <button type="button" className={icon} title={t`Include tags`} aria-label={t`Include tags`} aria-pressed={links.tags} onClick={() => links.setTags(!links.tags)}><TagIcon className="size-4" /></button>
    </div>
    {search.message && <p role="alert" className="text-xs text-amber-800">{search.message}</p>}
    {search.failure ? <p role="alert" className="text-sm text-amber-800">{t`Search unavailable. Refresh to retry.`}</p> :
      search.busy || !links.graph ? <p role="status" className="text-sm text-brand-gray">{t`Searching…`}</p> :
      <div className="min-h-0 flex-1 overflow-y-auto pb-4">
        <Diagram links={links} />
        {local && !links.adjacent?.edges.length && <p role="status" className="text-sm text-brand-gray">{t`No linked notes yet`}</p>}
        {links.current && <>
          <h3 className="mt-3 text-xs font-semibold text-brand-gray">{t`Backlinks`} · {links.backlinks.length}</h3>
          {links.backlinks.slice(0, links.limit).map(({ hit }, idx) => hit && <button key={idx} type="button" title={hit.note.relativePath}
            className="block w-full rounded-md border-b border-line p-2 text-left text-xs hover:bg-brand-soft" onClick={() => void links.select(hit)}>
            <span className="block truncate font-medium">{hit.note.relativePath} · L{hit.line}</span>
            <span className="mt-1 block break-words text-brand-gray">{hit.before}<strong className="text-brand-dark">{hit.match}</strong>{hit.after}</span>
          </button>)}
        </>}
        <h3 className="mb-1 mt-3 text-xs font-semibold text-brand-gray">{t`Linked notes`} · {paths.length}</h3>
        <input type="search" className="mb-1 h-8 w-full rounded-lg border border-line bg-white px-2 text-xs" placeholder={t`Filter paths`}
          aria-label={t`Filter paths`} value={links.filter} onChange={e => links.setFilter(e.target.value)} />
        {paths.slice(0, links.limit).map(path => <button type="button" className="block w-full truncate rounded-md px-2 py-1.5 text-left text-xs hover:bg-brand-soft aria-current:bg-brand-soft"
          aria-current={path === links.current} key={path} onClick={() => void links.visit(path)}>{isTag(path) ? nodeName(path) : path}</button>)}
        {many && <button type="button" className="command-row" onClick={links.more}>{t`Show more`}</button>}
      </div>}
  </section>;
}
