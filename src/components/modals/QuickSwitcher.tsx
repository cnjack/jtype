import { useMemo } from "react";
import { useAppDispatch, useAppState } from "../../app/AppState";
import { useFileSystem } from "../../hooks";
import type { FileTreeNode } from "../../lib/types";
import { tauri } from "../../lib/tauri";
import { isViewableAssetPath } from "@shared/lib/fileTypes";
import { QuickOpen } from "@shared/components/PaletteModal";
import { useNoteNames, usePaletteQuery } from "@shared/hooks/usePaletteQuery";

function openable(entries: FileTreeNode[]): FileTreeNode[] {
  return entries.flatMap(node => {
    if (node.kind === "folder") return openable(node.children ?? []);
    return node.kind === "asset" && !isViewableAssetPath(node.relativePath) ? [] : [node];
  });
}

export function QuickSwitcher() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const fs = useFileSystem();
  const palette = usePaletteQuery(state.quickSwitcherOpen);
  const root = state.workspace?.rootPath;
  const scope = root ? "vault:" + root : "";
  const nodes = useMemo(() => palette.open ? openable(state.workspace?.entries ?? []) : [], [state.workspace, palette.open]);
  const { names, degraded } = useNoteNames(palette.open, scope, state.currentPath, () => tauri.collectSyncDocuments(root!),
    state.currentRelativePath && state.currentKind === "markdown"
      ? { relativePath: state.currentRelativePath, content: state.editorContent } : undefined);
  if (!root || !palette.open) return null;
  return <QuickOpen {...palette} names={names} degraded={degraded} scope={scope}
    items={nodes.map(node => ({ id: node.path, relativePath: node.relativePath }))}
    onClose={() => dispatch({ type: "SET_QUICK_SWITCHER", open: false })}
    onOpen={async item => {
      const node = nodes.find(node => node.path === item.id);
      if (!node) return;
      if (node.kind === "markdown") await fs.openMarkdownFile(node.path, node.relativePath);
      else if (node.kind === "diagram") await fs.openDiagramFile(node.path, node.relativePath);
      else if (await fs.leaveNote()) dispatch({ type: "SELECT_TREE_NODE", node });
    }}
    onCreate={fs.isCloudViewer ? undefined : path => void fs.createDocument(path)}
  />;
}
