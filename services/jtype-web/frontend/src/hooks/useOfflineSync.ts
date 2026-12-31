import { useCallback, useEffect, useRef, useState } from 'react'
import { inspectProperties } from '@shared/lib/noteProperties'
import { api, getStoredToken, getStoredUsername, type SaveDocumentResponse } from '../api'
import { clearPendingSave, getPendingSaves, queueNote, type PendingSave } from '../lib/offlineDb'

/** Replay the same ID-checked operation used by the online editor. Neither
 * path reuse nor a particular string in the note can turn this into deletion. */
export function useOfflineSync(remoteId: string | undefined, user: string | null, token: string) {
  const scope = remoteId && user ? JSON.stringify([user, remoteId]) : undefined
  const [pendingCount, setPendingCount] = useState(0)
  const [reconciling, setReconciling] = useState(false)
  const running = useRef(false)
  const current = useRef(scope)
  current.current = scope

  const refresh = useCallback(async () => {
    const rows = scope ? await getPendingSaves(scope) : []
    if (scope === current.current) setPendingCount(rows.length)
  }, [scope])
  useEffect(() => { void refresh().catch(() => {}) }, [refresh])

  const pendingFor = useCallback(async (documentId: string) => {
    if (!scope) return undefined
    const rows = await getPendingSaves(scope).catch(() => [])
    return rows.find(row => row.documentId === documentId)
  }, [scope])

  const saveOffline = useCallback(async (
    documentId: string, relativePath: string, content: string, baseContentHash: string, baseContent: string,
  ) => {
    if (!scope || scope !== current.current) throw new Error('Offline storage unavailable')
    await queueNote({ workspaceId: scope, documentId, relativePath, content, baseContentHash, baseContent, savedAt: Date.now() })
    await refresh()
  }, [scope, refresh])

  const acknowledge = useCallback(async (pending: PendingSave) => {
    if (scope !== pending.workspaceId) return
    await clearPendingSave(pending)
    await refresh()
  }, [scope, refresh])

  const reconcile = useCallback(async (accept: (sent: PendingSave, result: SaveDocumentResponse) => void) => {
    if (!scope || !remoteId || running.current) return
    running.current = true
    setReconciling(true)
    try {
      const pending = await getPendingSaves(scope)
      const conflicts: string[] = []
      let pushed = 0
      for (const save of pending) {
        if (current.current !== scope || getStoredUsername() !== user || getStoredToken() !== token) break
        if (!save.documentId) continue
        try {
          // A move keeps the document ID. Resolve its current path without
          // replacing the original base or trusting a new owner of the old name.
          const latest = await api.getDocument(remoteId, save.documentId)
          if (current.current !== scope || getStoredUsername() !== user || getStoredToken() !== token) break
          if (latest.documentId !== save.documentId) { conflicts.push(save.documentId); continue }
          const result = await api.saveDocument(remoteId, {
            documentId: save.documentId,
            relativePath: latest.relativePath,
            content: save.content,
            title: inspectProperties(save.content)?.fields.title?.text || undefined,
            baseContentHash: save.baseContentHash || undefined,
            baseContent: save.baseContent,
          })
          if (current.current === scope) accept(save, result)
          await clearPendingSave(save)
          pushed++
        } catch (error) {
          if (error instanceof TypeError) break
          conflicts.push(save.documentId)
        }
      }
      await refresh()
      return { conflicts, pushed }
    } finally {
      running.current = false
      setReconciling(false)
    }
  }, [scope, user, token, remoteId, refresh])
  return { pendingFor, acknowledge, hasPending: pendingCount > 0, pendingCount, reconciling, saveOffline, reconcile }
}
