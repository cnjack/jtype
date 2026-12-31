import { isMarkdownPath } from "./fileTypes";
import { rewriteNoteLinks } from "./noteLinks";

export interface Revision {
  documentId: string;
  relativePath: string;
  contentHash: string;
  updatedClock: number;
}

export interface RenameRequest {
  documentId: string;
  fromRelativePath: string;
  toRelativePath: string;
  snapshot: (Revision & { content?: string })[];
}

export interface DocumentMove {
  documentId: string;
  fromRelativePath: string;
  toRelativePath: string | null;
  movedClock: number;
}

// The preview is also the concurrency boundary. Include every path and
// revision so a new backlink added during review invalidates the write.
export function planCloudRename(notes: (Revision & { content: string })[], from: string, to: string) {
  const original = notes.find(note => note.relativePath === from);
  if (!original || notes.some(note => note.relativePath === to)) return null;
  const paths = notes.map(n => n.relativePath).filter(isMarkdownPath);
  const edits: { relativePath: string; before: string; after: string; count: number }[] = [];
  const snapshot = notes.map(({ documentId, relativePath, updatedClock, contentHash, content }) => {
    const rev = { documentId, relativePath, updatedClock, contentHash };
    if (!isMarkdownPath(from) || !isMarkdownPath(relativePath)) return rev;
    const result = rewriteNoteLinks(content, relativePath, from, to, paths);
    if (result.count || relativePath === from) {
      edits.push({ relativePath, before: content, after: result.content, count: result.count });
    }
    return result.count ? { ...rev, content: result.content } : rev;
  });
  const request: RenameRequest = {
    documentId: original.documentId, fromRelativePath: from, toRelativePath: to, snapshot,
  };
  return { request, edits };
}

type CloudPlan = NonNullable<ReturnType<typeof planCloudRename>>;

// Undo must restore the exact bytes the user confirmed. Re-computing the
// reverse URL can percent-encode CJK characters or spaces differently.
export function checkedRenameRequest(local: CloudPlan["edits"], remote: CloudPlan, undo: boolean) {
  const expected = new Map(remote.edits.map(e => [e.relativePath, e]));
  if (local.length !== expected.size || !local.every(e => {
    const rev = expected.get(e.relativePath);
    return rev && rev.before === e.before && rev.count === e.count && (undo || rev.after === e.after);
  })) return null;
  if (!undo) return remote.request;
  const originals = new Map(local.filter(e => e.count).map(e => [e.relativePath, e.after]));
  return { ...remote.request, snapshot: remote.request.snapshot.map(item =>
    originals.has(item.relativePath) ? { ...item, content: originals.get(item.relativePath) } : item) };
}
