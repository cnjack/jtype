import { retainHistory, type Revision } from "@shared/lib/writingTools";

type RecordSet = { rows: Revision[]; pending?: Revision };

async function change(path: string, update?: (history: RecordSet) => void): Promise<RecordSet> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open("jtype.local-revisions", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("notes");
    req.onblocked = () => reject(new Error("History storage blocked"));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  try {
    return await new Promise<RecordSet>((resolve, reject) => {
      const tx = db.transaction("notes", update ? "readwrite" : "readonly");
      const store = tx.objectStore("notes");
      const read = store.get(path);
      let data: RecordSet;
      tx.oncomplete = () => resolve(data);
      tx.onabort = () => reject(tx.error || new Error("Cannot store history"));
      read.onsuccess = () => {
        data = Array.isArray(read.result) ? { rows: read.result } : read.result ?? { rows: [] };
        if (!update) return;
        try {
          update(data);
          store.put(data, path);
        } catch (error) {
          tx.abort();
          reject(error);
        }
      };
    });
  } finally {
    db.close();
  }
}

const snapshot = (content: string) => ({ content, id: crypto.randomUUID(), createdAt: new Date().toISOString() });

export async function historyFor(path: string, capture?: string): Promise<Revision[]> {
  const data = await change(path, capture === undefined ? undefined : history => {
    const rows = retainHistory(history.rows, snapshot(capture));
    if (rows.length) history.rows = rows;
  });
  return data.pending ? [data.pending, ...data.rows] : data.rows;
}

// Stage separately. A failed disk check must never evict the version being restored.
// On interruption the extra snapshot stays available alongside the previous history.
export async function protectedWrite(path: string, base: string, write: () => Promise<boolean>) {
  const item = snapshot(base);
  await change(path, data => {
    if (!retainHistory([], item).length) throw new Error("Snapshot exceeds 4 MiB");
    // Retrying the same base after interruption must not prune the original history.
    if (data.pending && data.pending.content !== base) {
      data.rows = [data.pending, ...data.rows].slice(0, 21);
    }
    data.pending = item;
  });
  let saved = false;
  try {
    saved = await write();
    return saved;
  } finally {
    await change(path, data => {
      if (data.pending?.id !== item.id) return;
      if (saved) data.rows = retainHistory(data.rows, item);
      delete data.pending;
    }).catch(error => console.warn("History cleanup deferred", error));
  }
}
