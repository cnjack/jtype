import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { t } from "@lingui/core/macro";
import { ArrowLeftIcon, ArrowRightIcon, ArrowsPointingInIcon, ArrowsPointingOutIcon, BookOpenIcon,
  DocumentTextIcon, MagnifyingGlassIcon, ViewColumnsIcon, XMarkIcon, ChevronLeftIcon, ChevronRightIcon,
  ArrowPathIcon } from "@heroicons/react/24/outline";
import type { Reading } from "../hooks/useReading";
import { sameVisit } from "../lib/reading";

const Pdf = lazy(() => import("./viewers/PdfView"));
type WithReader = { reader: Reading };
const btn = "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-brand-gray hover:bg-brand-soft hover:text-brand-dark disabled:opacity-35";
function Action({ label, icon: Icon, run }: { label: string; icon: typeof ArrowLeftIcon; run?: () => void }) {
  return <button type="button" disabled={!run} title={label} aria-label={label} onClick={run} className={btn}>
    <Icon className="size-4" />
  </button>;
}
export function FocusAction({ active, toggle }: { active: boolean; toggle: () => void }) {
  const label = active ? t`Exit focus mode` : t`Focus mode`;
  return <button type="button" className={active ? btn + " reading-exit" : btn} title={active ? label + " (Esc)" : label}
    aria-label={label} onClick={toggle}>
    {active ? <ArrowsPointingInIcon className="size-4"/> : <ArrowsPointingOutIcon className="size-4"/>}
  </button>;
}

export function OpenBeside({ reader: r }: WithReader) {
  return r.available ? <Action label={t`Open beside`} icon={ViewColumnsIcon} run={r.show} /> : null;
}

export function ReadingTabs({ reader: r }: WithReader) {
  const selectedTab = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const tab = selectedTab.current;
    const row = tab?.parentElement;
    if (!tab || !row) return;
    // Keep the close button in view without scrolling the editor or page.
    const reveal = () => {
      const strip = row.getBoundingClientRect();
      const current = tab.getBoundingClientRect();
      if (current.left < strip.left) row.scrollLeft -= Math.ceil(strip.left - current.left);
      else if (current.right > strip.right) row.scrollLeft += Math.ceil(current.right - strip.right);
    };
    reveal();
    const sizes = new ResizeObserver(reveal);
    sizes.observe(row);
    sizes.observe(tab);
    return () => sizes.disconnect();
  }, [r.primary?.id, r.primary?.path, r.tabs.length]);
  if (!r.primary) return null;
  return <>
    <div className="reading-tabs flex min-w-0 flex-1 items-center gap-0.5" aria-label={t`Open notes`}>
      {r.tabs.length > 1 && <><Action icon={ArrowLeftIcon} label={t`Previous note`} run={r.opening ? undefined : r.back}/>
      <Action icon={ArrowRightIcon} label={t`Next note`} run={r.opening ? undefined : r.forward}/></>}
      <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
        {r.tabs.map(tab => {
          const selected = sameVisit(tab, r.primary);
          const name = tab.path.split("/").pop()!;
          const duplicate = r.tabs.some(other => other.path !== tab.path && other.path.split("/").pop() === name);
          return <span ref={selected ? selectedTab : undefined} key={JSON.stringify([tab.id, tab.path])} className={"reading-tab flex shrink-0 items-center rounded-lg text-[13px] " +
            (selected ? "bg-brand-soft font-semibold text-brand-dark" : "text-stone-600 hover:bg-stone-100")}>
            <button type="button" title={tab.path} className="min-w-0 truncate py-1.5 pl-3 text-left" disabled={r.opening}
              aria-current={selected ? "page" : undefined} aria-label={t`Switch note` + " " + tab.path}
              onClick={() => { r.setSecondary(false); void r.go(tab); }}>
              {duplicate && <span className="font-normal text-brand-gray">{tab.path.slice(0, -name.length)}</span>}{name}
            </button>
            <Action label={t`Close tab` + " " + tab.path} icon={XMarkIcon} run={r.opening ? undefined : () => void r.closeTab(tab)}/>
          </span>;
        })}
      </div>
      {r.paired && <div className="reading-switch">
        <Action label={r.secondary ? t`Show editor` : t`Show reference`} icon={r.secondary ? DocumentTextIcon : BookOpenIcon}
          run={() => r.setSecondary(!r.secondary)}/>
      </div>}
    </div>
    <Dialog open={r.picker} onClose={r.dismiss} className="relative z-[120]">
      <div className="fixed inset-0 grid place-items-center bg-black/20 p-3">
        <DialogPanel className="flex max-h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white p-3 text-sm shadow-xl">
          <div className="flex items-center px-1">
            <DialogTitle className="flex-1 font-semibold">{t`Open beside`}</DialogTitle>
            <Action icon={XMarkIcon} label={t`Close`} run={r.dismiss}/>
          </div>
          <label className="my-2 flex items-center gap-2 rounded-lg border border-line px-3 focus-within:border-brand">
            <MagnifyingGlassIcon className="size-4 text-brand-gray"/>
            <input className="flex-1 bg-transparent py-2 outline-none" data-autofocus type="search"
              placeholder={t`Find a note or PDF`} aria-label={t`Find a note or PDF`} value={r.term}
              onChange={e => r.setTerm(e.target.value)} onKeyDown={e => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229 && r.options[0]) {
                  e.preventDefault();
                  e.stopPropagation();
                  r.pick(r.options[0]);
                }
              }}/>
          </label>
          <div className="min-h-0 overflow-y-auto">
            {r.options.slice(0, 100).map(f => <button type="button" key={f.id} onClick={() => r.pick(f)} title={f.path}
              className="flex w-full items-center gap-2 rounded-md p-2 text-left hover:bg-brand-soft focus:bg-brand-soft">
              <DocumentTextIcon className="size-4 shrink-0 text-brand-gray"/>
              <span className="truncate">{f.path}</span>
              {f.pdf && <span className="ml-auto text-xs text-brand-dark">PDF</span>}
            </button>)}
            {!r.options.length && <p className="p-3 text-brand-gray">{t`No matches`}</p>}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  </>;
}

export function ReferencePane({ reader: r, zoom, pdfZoom }: WithReader & { zoom: number; pdfZoom: number }) {
  const file = r.reference;
  if (!r.paired || !file) return null;
  return <aside className="reading-side flex min-h-0 min-w-0 flex-col overflow-hidden border-l border-line bg-white"
    aria-label={t`Reference`}>
    <div className="flex shrink-0 items-center gap-1 border-b border-line px-2 py-1">
      <Action icon={ArrowLeftIcon} label={t`Previous reference`} run={r.previous}/>
      <Action icon={ArrowRightIcon} label={t`Next reference`} run={r.next}/>
      <button type="button" className="min-w-0 flex-1 truncate text-left text-xs font-semibold text-stone-700"
        title={file.path} onClick={r.show}>{file.path}</button>
      <Action icon={ArrowPathIcon} label={t`Refresh`} run={r.reload} />
      <Action icon={XMarkIcon} label={t`Close reference`} run={r.close}/>
    </div>
    <ReferenceBody key={JSON.stringify([r.scope, r.sideKey, file.version, r.refresh])} reader={r} zoom={file.pdf ? pdfZoom : zoom}/>
  </aside>;
}

function ReferenceBody({ reader: r, zoom }: WithReader & { zoom: number }) {
  const [value, setValue] = useState<string | Uint8Array>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const area = useRef<HTMLTextAreaElement>(null);
  const file = r.reference!;
  useEffect(() => {
    let active = true;
    setFailed(false);
    void r.read(file).then(data => { if (active) setValue(data); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; r.persist(); };
  }, [retry]);
  useEffect(() => {
    const node = area.current, place = r.place();
    if (!node || !place) return;
    node.setSelectionRange(place.start, place.end);
    node.scrollTop = place.top;
  }, [value]);
  const save = () => {
    const el = area.current;
    if (el && el.clientHeight) r.remember({top: el.scrollTop, start: el.selectionStart, end: el.selectionEnd, page: 1, offset: 0});
  };
  if (failed) return <div className="p-5 text-sm">{t`Cannot open this reference`}
    <Action icon={ArrowPathIcon} label={t`Retry`} run={() => setRetry(v => v + 1)}/></div>;
  const loading = <p className="p-5 text-sm text-brand-gray">{t`Loading…`}</p>;
  if (value === undefined) return loading;
  if (typeof value === "string") return <textarea ref={area} readOnly spellCheck={false} value={value}
    className="reading-source min-h-0 flex-1 resize-none bg-transparent p-6 text-stone-800 outline-brand"
    aria-label={t`Reference text`} onScroll={save} onSelect={save} onKeyUp={save} onPointerUp={save}
    style={{fontSize: "calc(var(--jtype-size) * " + zoom / 100 + ")"}}/>;
  return <Suspense fallback={loading}><ReferencePDF key={zoom} reader={r} data={value} zoom={zoom} /></Suspense>;
}

function ReferencePDF({ reader: r, data, zoom }: WithReader & { data: Uint8Array; zoom: number }) {
  const root = useRef<HTMLDivElement>(null);
  const initial = useRef(r.place());
  const [page, setPage] = useState(initial.current?.page ?? 1);
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(0);
  function jump(n: number, offset = 0) {
    const item = root.current?.querySelector<HTMLElement>('[data-page-number="' + n + '"]');
    const scroller = item?.parentElement?.parentElement;
    if (!item || !scroller) return;
    scroller.scrollTop += item.getBoundingClientRect().top - scroller.getBoundingClientRect().top + offset;
    setPage(n);
    r.remember({page: n, offset, top: scroller.scrollTop, start: 0, end: 0});
  }
  return <>
    <div className="flex shrink-0 items-center justify-center gap-2 text-xs text-stone-600">
      <Action icon={ChevronLeftIcon} label={t`Previous page`} run={page > 1 ? () => jump(page - 1) : undefined}/>
      <span aria-live="polite">{page} / {count || "…"}</span>
      <Action icon={ChevronRightIcon} label={t`Next page`} run={page < ready ? () => jump(page + 1) : undefined}/>
    </div>
    <div ref={root} className="min-h-0 flex-1" onScrollCapture={e => {
      const target = e.target as HTMLElement;
      const top = target.getBoundingClientRect().top;
      const pages = target.querySelector("[data-page-count]")?.children;
      if (!pages?.length) return;
      let lo = 0, hi = pages.length;
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (pages[mid]!.getBoundingClientRect().top <= top + 32) lo = mid;
        else hi = mid;
      }
      const item = pages[lo] as HTMLElement;
      if (!item || !target.clientHeight) return;
      const n = Number(item.dataset.pageNumber);
      setPage(n);
      r.remember({page: n, offset: Math.max(0, top - item.getBoundingClientRect().top), top: target.scrollTop, start: 0, end: 0});
    }}>
      <Pdf data={data} initialPage={initial.current?.page} initialOffset={initial.current?.offset}
        scale={zoom / 100} onPageReady={(_, total) => {
          setCount(total);
          setReady(total);
        }}/>
    </div>
  </>;
}
