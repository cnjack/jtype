import { appStorage } from "./storage";
import type { RecentItem, VaultBinding } from "./types";
import { basename, normalizePath } from "./utils";

// The tree, commands and watchers instantiate separate hooks. A single queue
// for the active desktop window prevents pull/push from straddling a move.
let queue: Promise<unknown> = Promise.resolve();
export function withVaultSync<T>(operation: () => Promise<T>): Promise<T> {
  const run = queue.then(operation, operation);
  queue = run.catch(() => {});
  return run;
}

export function movedPaths(root: string, from: string, to: string) {
  const oldPath = normalizePath(root + "/" + from);
  const newPath = root + "/" + to;
  const favoritesKey = "favorites:" + root;
  const favorites = appStorage.get<string[]>(favoritesKey, []);
  appStorage.set(favoritesKey, [...new Set(favorites.map(path => normalizePath(path) === oldPath ? newPath : path))]);
  appStorage.set("recent", appStorage.get<RecentItem[]>("recent", []).map(item => normalizePath(item.path) === oldPath
    ? { ...item, path: newPath, name: basename(newPath) } : item));
}

// The last identity that was actually written, scoped like the sync bases.
// A later document with the same name and bytes is still a different note.
export function syncIdentities(binding: VaultBinding) {
  const key = "note-ids:" + JSON.stringify([binding.localVaultPath, binding.workspaceId]);
  const byPath = new Map(appStorage.get<[string, string][]>(key, []));
  return {
    id: (path: string) => byPath.get(path),
    update(notes: { relativePath: string; documentId: string }[], removed: string[] = []) {
      for (const path of removed) byPath.delete(path);
      for (const n of notes) if (n.documentId) byPath.set(n.relativePath, n.documentId);
      appStorage.set(key, [...byPath]);
    },
  };
}
