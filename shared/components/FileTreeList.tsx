import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";

interface Branch<T> {
  path: string;
  children: T[];
}

interface Row<T> {
  node: T;
  depth: number;
}

interface Props<T> {
  nodes: T[];
  expanded: ReadonlySet<string>;
  expansionKey: (node: T) => string;
  children: (node: T, depth: number) => ReactNode;
}

// Only walk expanded branches. Both modes keep the same list and stable keys
// so expanding a folder across the windowing threshold preserves focus.
export function FileTreeList<T extends Branch<T>>({ nodes, expanded, expansionKey, children }: Props<T>) {
  const rows = useMemo(() => {
    const out: Row<T>[] = [];
    function walk(items: T[], depth: number) {
      for (const node of items) {
        out.push({ node, depth });
        if (node.children.length && expanded.has(expansionKey(node))) walk(node.children, depth + 1);
      }
    }
    walk(nodes, 0);
    return out;
  }, [nodes, expanded, expansionKey]);

  const windowed = rows.length > 160;
  const list = useRef<HTMLUListElement>(null);
  const [range, setRange] = useState({ from: 0, to: 36 });
  const [focused, setFocused] = useState<string>();
  const [dragging, setDragging] = useState<string>();

  useLayoutEffect(() => {
    if (!windowed) return;
    const el = list.current!;
    const scroll = el.closest<HTMLElement>("[data-file-scroll]");
    if (!scroll) return;
    function update() {
      const box = el.getBoundingClientRect();
      const frame = scroll!.getBoundingClientRect();
      // Measure in viewport coordinates so CSS zoom and root font changes
      // scale both the offset and row height by the same amount.
      const height = box.height / rows.length;
      if (!height) return;
      const from = Math.max(0, Math.floor((frame.top - box.top) / height) - 10);
      const to = Math.min(rows.length, Math.ceil((frame.bottom - box.top) / height) + 10);
      setRange(prev => prev.from === from && prev.to === to ? prev : { from, to });
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(scroll);
    observer.observe(el);
    for (const child of scroll.children) observer.observe(child);
    scroll.addEventListener("scroll", update, { passive: true });
    return () => {
      scroll.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [rows, windowed]);

  // Keep both Tab entry points, the focused button and its neighbours mounted
  // even if a pointer scrolls away. Preserve the drag source until drop.
  function rowIndices() {
    if (!windowed) return rows.map((_, i) => i);
    const indices = new Set([0, rows.length - 1]);
    for (let i = range.from; i < Math.min(rows.length, range.to); i++) indices.add(i);
    for (const path of [focused, dragging]) {
      if (!path) continue;
      const i = rows.findIndex(row => row.node.path === path);
      if (i < 0) continue;
      for (let j = Math.max(i - 1, 0); j <= Math.min(i + 1, rows.length - 1); j++) indices.add(j);
    }
    return Array.from(indices).sort((a, b) => a - b);
  }

  return <ul ref={list} className="relative" style={windowed ? { height: rows.length * 2.5 + "rem" } : undefined}>
    {rowIndices().map(i => {
      const { node, depth } = rows[i]!;
      return <li key={node.path} aria-posinset={i + 1} aria-setsize={rows.length}
        className={windowed ? "absolute inset-x-0" : undefined}
        style={windowed ? { top: i * 2.5 + "rem" } : { marginTop: i === 0 ? 0 : depth ? "0.125rem" : "0.25rem" }}
        onFocus={() => setFocused(node.path)} onBlur={() => setFocused(undefined)}
        onDragStartCapture={() => setDragging(node.path)} onDragEndCapture={() => setDragging(undefined)}>
        {children(node, depth)}
      </li>;
    })}
  </ul>;
}
