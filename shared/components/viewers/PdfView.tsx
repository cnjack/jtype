import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import * as pdfjsLib from "pdfjs-dist";

// Vite emits and fingerprints the worker asset from this URL. Must use
// new URL(..., import.meta.url) (not a bare string) or it 404s in production.
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export interface PdfViewProps {
  /** Raw PDF bytes. */
  data: Uint8Array;
  /** Base render scale (before devicePixelRatio). Driven by app zoom level. */
  scale?: number;
  initialPage?: number;
  /** Distance into a saved reference page, in CSS pixels. */
  initialOffset?: number;
  onPageReady?: (page: number, total: number) => void;
}

/** Result of searching the PDF text layers. */
export interface PdfFindResult {
  /** Total number of matches across all pages. */
  count: number;
  /** Index of the currently highlighted match (0-based), or -1 if none. */
  activeIndex: number;
}

export interface PdfViewHandle {
  /**
   * Highlight matches for `query` (case-insensitive) across every page's text
   * layer, scroll the `activeIndex`-th match into view, and return the count.
   * Pass an empty query to clear highlights.
   */
  find: (query: string, activeIndex?: number) => Promise<PdfFindResult>;
}

/** One rendered page: canvas (pixels) + text layer (selectable/searchable). */
interface PageArtifact {
  pageNumber: number;
  /** Outer wrapper sizing the canvas + text layer stack. */
  wrapper: HTMLDivElement;
  /** The text-layer container built by pdf.js TextLayer. */
  textLayer: HTMLDivElement;
}

// Share the parser process during tab changes, never the document or its bytes.
// pdf.js only destroys workers it created. Release ours after the last loading
// task (including cancelled tasks) finishes tearing down.
let worker: pdfjsLib.PDFWorker | undefined;
let leases = 0;
let idle: ReturnType<typeof setTimeout> | undefined;
function releaseWhenIdle() {
  if (leases) return;
  clearTimeout(idle);
  idle = setTimeout(() => {
    worker?.destroy();
    worker = undefined;
  }, 15_000);
}

/** Start only the parser, without requesting a document or its metadata. */
export function warmPdfWorker() {
  const warmed = worker ??= new pdfjsLib.PDFWorker();
  releaseWhenIdle();
  return warmed.promise.catch(() => {
    if (worker === warmed) {
      clearTimeout(idle);
      worker = undefined;
      warmed.destroy();
    }
  });
}

function openPdf(data: Uint8Array) {
  clearTimeout(idle);
  worker ??= new pdfjsLib.PDFWorker();
  const task = pdfjsLib.getDocument({ data: new Uint8Array(data), worker });
  leases++;
  return {
    task,
    close() {
      void task.destroy().catch(() => {}).finally(() => {
        leases--;
        releaseWhenIdle();
      });
    },
  };
}

/** Open at the requested page. Keep selectable text in document order, but
 * allocate high-resolution bitmaps only near the viewport. */
const PdfView = forwardRef<PdfViewHandle, PdfViewProps>(function PdfView(
  { data, scale = 1, initialPage = 1, initialOffset, onPageReady },
  ref,
) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<PageArtifact[]>([]);
  const textReady = useRef<Promise<void> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    host.innerHTML = "";
    host.style.paddingBottom = "";
    pagesRef.current = [];
    setError(null);
    setPageCount(0);

    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    const scroller = host.parentElement!;
    scroller.style.overflowAnchor = "none";
    const { task, close } = openPdf(data);
    const fail = (err: unknown) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    };
    const ready = task.promise.then(async doc => {
      if (cancelled) return;
      const total = doc.numPages;
      const target = Math.max(1, Math.min(initialPage, total));
      const first = await doc.getPage(target);
      if (cancelled) return;
      setPageCount(total);
      const sample = first.getViewport({ scale });
      const pages: PageArtifact[] = [];
      const fragment = document.createDocumentFragment();
      for (let n = 1; n <= total; n++) {
        const wrapper = document.createElement("div");
        wrapper.className = "pdf-page-wrapper";
        wrapper.dataset.pageNumber = String(n);
        wrapper.style.width = sample.width + "px";
        wrapper.style.height = sample.height + "px";
        wrapper.style.margin = "0 auto 1rem";
        // Page dimensions are explicit. Keep text in DOM order for find/copy
        // without laying out every off-screen line on each navigation.
        if (n !== target) wrapper.style.contentVisibility = "auto";
        const textLayer = document.createElement("div");
        textLayer.className = "textLayer";
        wrapper.appendChild(textLayer);
        fragment.appendChild(wrapper);
        pages.push({ pageNumber: n, wrapper, textLayer });
      }
      pagesRef.current = pages;
      host.appendChild(fragment);
      const height = scroller.clientHeight;
      host.style.paddingBottom = Math.max(0, height - sample.height) + "px";
      // Restore once, before painting. Never override a subsequent user scroll.
      if (target > 1 || initialOffset !== undefined) {
        const top = pages[target - 1]!.wrapper.getBoundingClientRect().top;
        scroller.scrollTop += top - scroller.getBoundingClientRect().top + (initialOffset ?? 0);
      } else scroller.scrollTop = 0;

      const dpr = window.devicePixelRatio || 1;
      const nearby = new Set([target]);
      const running = new Map<number, Promise<void>>();
      const selected = new Set<number>();
      // Do not allocate an unbounded number of high-DPI canvases when a
      // scrollbar is dragged across many pages. Waiting pages recheck visibility.
      // Scroll offsets may be integer pixels even when a PDF's page sizes
      // are fractional. Carry the remainder across placeholder corrections.
      let rounding = 0;
      let drawing = 0;
      const waiting: Array<() => void> = [];
      async function paint(draw: () => Promise<void>) {
        if (drawing >= 3) await new Promise<void>(resolve => waiting.push(resolve));
        else drawing++;
        try {
          if (!cancelled) await draw();
        } finally {
          const next = waiting.shift();
          if (next) next();
          else drawing--;
        }
      }
      // A scroll and the text scan can request the same page concurrently.
      const prepare = (n: number): Promise<void> => {
        const pending = running.get(n);
        if (pending) return pending;
        const work = (async () => {
          const page = n === target ? first : await doc.getPage(n);
          if (cancelled) return;
          const { wrapper, textLayer } = pages[n - 1]!;
          const viewport = page.getViewport({ scale });
          if (!selected.has(n)) {
            // Correct estimates for mixed page formats without moving the
            // page the user is reading, including browsers without anchoring.
            if (viewport.width !== sample.width || viewport.height !== sample.height) {
              const before = wrapper.getBoundingClientRect();
              const above = before.bottom <= scroller.getBoundingClientRect().top;
              // Snapshot before a shorter placeholder clamps scrollTop at the end.
              const oldTop = scroller.scrollTop;
              wrapper.style.width = viewport.width + "px";
              wrapper.style.height = viewport.height + "px";
              if (above) {
                const delta = wrapper.getBoundingClientRect().height - before.height;
                const desired = oldTop + delta + rounding;
                scroller.scrollTop = desired;
                const remainder = desired - scroller.scrollTop;
                rounding = Math.abs(remainder) < 1 ? remainder : 0;
              }
            }
            if (n === total) host.style.paddingBottom = Math.max(0, scroller.clientHeight - viewport.height) + "px";
          }
          const jobs: Promise<unknown>[] = [];
          if (nearby.has(n) && !wrapper.querySelector("canvas")) {
            jobs.push(paint(async () => {
              if (!nearby.has(n)) return;
              const canvas = document.createElement("canvas");
              const pixels = page.getViewport({ scale: scale * dpr });
              canvas.className = "pdf-page";
              canvas.width = pixels.width;
              canvas.height = pixels.height;
              canvas.style.width = viewport.width + "px";
              canvas.style.height = viewport.height + "px";
              canvas.style.borderRadius = "0.5rem";
              canvas.style.boxShadow = "0 1px 2px rgba(20,45,38,0.06)";
              wrapper.prepend(canvas);
              await page.render({ canvas, viewport: pixels }).promise;
            }));
          }
          if (!selected.has(n)) {
            textLayer.style.width = viewport.width + "px";
            textLayer.style.height = viewport.height + "px";
            jobs.push(new pdfjsLib.TextLayer({
              textContentSource: page.streamTextContent(), container: textLayer, viewport,
            }).render());
          }
          await Promise.all(jobs);
          if (cancelled) return;
          if (!selected.has(n)) {
            selected.add(n);
            onPageReady?.(n, total);
          }
          if (!nearby.has(n)) wrapper.querySelector("canvas")?.remove();
          page.cleanup();
        })().finally(() => running.delete(n));
        running.set(n, work);
        return work;
      };

      await prepare(target);
      if (cancelled) return;
      if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (cancelled) return;
            const n = Number((entry.target as HTMLElement).dataset.pageNumber);
            if (entry.isIntersecting) {
              nearby.add(n);
              // If the text pass had already started, recheck the bitmap after it.
              void (async () => {
                await running.get(n);
                if (!cancelled && nearby.has(n) && !entry.target.querySelector("canvas")) await prepare(n);
              })().catch(fail);
            } else {
              nearby.delete(n);
              if (!running.has(n)) entry.target.querySelector("canvas")?.remove();
            }
          }
        }, { root: scroller, rootMargin: "600px 0px" });
        for (const item of pages) observer.observe(item.wrapper);
      }
      // Retain all selectable text for copy and whole-document search.
      for (let n = 1; n <= total; n++) {
        if (cancelled) return;
        if (!observer) nearby.add(n);
        if (!selected.has(n)) await prepare(n);
      }
      if (!cancelled) host.dispatchEvent(new Event("jtype:pdf-text-ready", { bubbles: true }));
    }).catch(fail);
    textReady.current = ready;

    return () => {
      cancelled = true;
      observer?.disconnect();
      pagesRef.current = [];
      textReady.current = null;
      close();
    };
  }, [data, scale, initialPage, initialOffset]);

  /** Highlight matches across all text layers and scroll to the active one. */
  const runFind = async (query: string, activeIndex = 0): Promise<PdfFindResult> => {
    const pending = textReady.current;
    await pending;
    const pages = pagesRef.current;
    if (pending !== textReady.current) return { count: 0, activeIndex: -1 };
    const needle = query.trim().toLowerCase();
    // Clear previous highlights first (unwrap any marks we inserted).
    for (const { textLayer } of pages) {
      textLayer.querySelectorAll("mark.pdf-find-highlight").forEach((m) => {
        const parent = m.parentNode;
        if (!parent) return;
        parent.replaceChild(document.createTextNode(m.textContent ?? ""), m);
        parent.normalize();
      });
    }
    if (!needle) return { count: 0, activeIndex: -1 };

    // pdf.js lays each text run in its own span, so matches never span nodes;
    // a per-node indexOf + splitText is enough.
    const matches: HTMLElement[] = [];
    for (const { textLayer } of pages) {
      const walker = document.createTreeWalker(textLayer, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      let node = walker.nextNode();
      while (node) {
        textNodes.push(node as Text);
        node = walker.nextNode();
      }
      for (let textNode of textNodes) {
        const text = textNode.nodeValue ?? "";
        const lower = text.toLowerCase();
        let from = 0;
        let idx = lower.indexOf(needle, from);
        while (idx !== -1) {
          // splitText returns the tail (the match + remainder); keep wrapping
          // within the new node so we don't lose our place.
          const tail = textNode.splitText(idx);
          const after = tail.splitText(needle.length);
          const mark = document.createElement("mark");
          mark.className = "pdf-find-highlight";
          mark.textContent = tail.nodeValue;
          tail.parentNode?.replaceChild(mark, tail);
          matches.push(mark);
          textNode = after;
          idx = (after.nodeValue ?? "").toLowerCase().indexOf(needle, 0);
        }
      }
    }

    const target = matches[Math.min(Math.max(activeIndex, 0), matches.length - 1)];
    if (target) {
      target.classList.add("pdf-find-active");
      target.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    return { count: matches.length, activeIndex: target ? activeIndex : -1 };
  };

  useImperativeHandle(ref, () => ({ find: runFind }), []);

  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#f4f6f5] p-8 text-center">
        <p className="text-sm font-medium text-stone-700">
          <Trans>Could not render this PDF.</Trans>
        </p>
        <p className="max-w-md break-words text-xs text-brand-gray">{error}</p>
      </div>
    );
  }

  return (
    <div className="h-full min-h-0 overflow-auto bg-[#f4f6f5] p-6" aria-label={t`PDF document`}>
      <div ref={hostRef} data-page-count={pageCount} />
    </div>
  );
});

export default PdfView;
export { PdfView };
