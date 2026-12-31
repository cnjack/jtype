import { roleLabel, statusLabel, displayError } from "@shared/i18n/labels";
import { ReadingTabs, OpenBeside, ReferencePane, FocusAction } from "@shared/components/Reading";
import { useReading } from "@shared/hooks/useReading";
import { planCloudRename } from '@shared/lib/cloudRename'
import { keepNoteExtension } from '@shared/lib/noteLinks'
import { useLingui } from '@lingui/react'
import { shortcutLabel } from '@shared/lib/appearance'
import { SettingsButton, SidebarSettings, ZoomControls } from '@shared/components/ZoomControls'
import { adjustZoom, changeAppearance, useAppearance, useDocumentZoom } from '@shared/hooks/useAppearance'
import { flushCanvas } from '@shared/lib/pendingCanvas'
import { commandCatalog } from '@shared/lib/commandCatalog'
import { QuickOpen, type PaletteItem } from '@shared/components/PaletteModal'
import { useNoteNames, usePaletteQuery } from '@shared/hooks/usePaletteQuery'
import { quickName } from '@shared/lib/quickOpen'
import { useEffect, useLayoutEffect, useState, useRef, useCallback, useMemo, memo, lazy, Suspense } from 'react'
import { Menu, MenuButton, MenuItems, MenuItem, Dialog, DialogPanel } from '@headlessui/react'
import { Link, useLocation, useNavigate, useOutletContext, useParams, useSearchParams } from 'react-router-dom'
import { api, getStoredToken, getStoredUsername, setSessionId, type WorkspaceSummary, type DocumentListItem, type FolderListItem, type DomainResponse, type TrashItem, type MemberInfo, type InviteListItem, type InviteResponse, type PublishStatusResponse, type BlobManifestEntry } from '../api'
import { linkParts, matchNotePaths, revealHeading } from '@shared/lib/noteLinks'
import { renderToContainer } from '@shared/lib/markdown'
import { DraftNotice } from '@shared/components/DraftNotice'
import { useNoteDraft } from '@shared/hooks/useNoteDraft'
import { draftKey } from '@shared/lib/noteDraft'
import { NoteProperties } from '@shared/components/NoteProperties'
import { inspectProperties } from '@shared/lib/noteProperties'
import type { EditorMode } from '@shared/lib/types'
import { isBoardPath, isBinaryDocumentPath, isDiagramTextPath, isMarkdownPath, resourceTypeForPath } from '@shared/lib/fileTypes'
import { usePrompt, useConfirm } from '@shared/components/PromptDialogContext'
import { WebBoardView } from './WebBoardView'
import { AppVersion, DiagramView } from '@shared/components'
import { useWorkspaceSocket } from '../hooks/useWorkspaceSocket'
import { applyListKey, editorSource } from "@shared/lib/markdownTasks";
import { useTaskEditing } from "@shared/hooks/useTaskEditing";
import { UndoTask } from "@shared/components/UndoTask";
import { useOfflineSync } from '../hooks/useOfflineSync'
import { ConflictResolver } from '../components/ConflictResolver'
import { ChooseNote, WikiSuggestions } from '@shared/components/NoteRelations'
import { useWritingTools } from '@shared/hooks/useWritingTools'
import { CalendarButton, SelectionActions, HistoryButton, WritingDialog } from '@shared/components/WritingTools'
import { useVaultSearch } from '@shared/hooks/useVaultSearch'
import { SearchButton, SearchPanel, SavedViews } from '@shared/components/VaultSearch'
import { NewResourceDialog } from '../components/NewResourceDialog'
import { SiteThemePanel } from '../components/SiteThemePanel'
import {
  BoldIcon,
  ItalicIcon,
  LinkIcon,
  CodeBracketIcon,
  TableCellsIcon,
  VariableIcon,
  ShareIcon,
  ClipboardDocumentListIcon,
  PencilSquareIcon,
  ViewColumnsIcon,
  EyeIcon,
  InformationCircleIcon,
  XMarkIcon,
  TrashIcon,
  ArrowUturnLeftIcon,
  CheckCircleIcon,
  LinkSlashIcon,
  ArrowUpTrayIcon,
  PhotoIcon,
  PlusIcon,
  DocumentPlusIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CheckIcon,
  FolderIcon,
  FolderOpenIcon,
  DocumentTextIcon,
  DocumentIcon,
  RectangleGroupIcon,
  StarIcon,
  FolderPlusIcon,
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  PencilIcon,
  ClipboardIcon,
  UserGroupIcon,
  UserMinusIcon,
  ExclamationTriangleIcon,
  ArrowRightStartOnRectangleIcon,
  ArrowPathIcon,
  Cog6ToothIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline'
import type { MessageDescriptor } from '@lingui/core'
import { msg, t, plural } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'

// pdf.js is heavy — only load it when a PDF is actually opened.
const PdfView = lazy(() => import('@shared/components/viewers/PdfView'))

type WorkspaceSection = 'documents' | 'trash' | 'publishing' | 'domains'
type WorkspaceSettingsSection = 'general' | 'site' | 'trash' | 'domains' | 'members'
type FloatingTooltipState = {
  label: string
  x: number
  y: number
}

export function Workspace() {
  const { i18n } = useLingui()
  const { workspaceId } = useParams<{ workspaceId: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const confirm = useConfirm()
  const initialSection = ((location.state as { section?: WorkspaceSection } | null)?.section) ?? 'documents'
  const [workspace, setWorkspace] = useState<WorkspaceSummary | null>(null)
  const [workspaces, setWorkspaces] = useState<WorkspaceSummary[]>([])
  const [documents, setDocuments] = useState<DocumentListItem[]>([])
  const [folders, setFolders] = useState<FolderListItem[]>([])
  // Binary documents (PDF) live in the path-keyed blob store, not the documents
  // table. They show as first-class tree entries; `selectedBlob` is the open one.
  const [blobs, setBlobs] = useState<BlobManifestEntry[]>([])
  const [selectedBlob, setSelectedBlob] = useState<string | null>(null)
  const [trashItems, setTrashItems] = useState<TrashItem[]>([])
  const [domains, setDomains] = useState<DomainResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('documents')
  const [settingsOpen, setSettingsOpen] = useState(initialSection !== 'documents')
  const [settingsSection, setSettingsSection] = useState<WorkspaceSettingsSection>(initialSection === 'trash' || initialSection === 'domains' ? initialSection : 'general')
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null)
  const [docContent, setDocContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [workspaceName, setWorkspaceName] = useState('')
  const [publishTitle, setPublishTitle] = useState('')
  const [settingsMessage, setSettingsMessage] = useState('')
  const [newDomain, setNewDomain] = useState('')
  const [certDomainId, setCertDomainId] = useState('')
  const [certChainPem, setCertChainPem] = useState('')
  const [privateKeyPem, setPrivateKeyPem] = useState('')
  const [domainMessage, setDomainMessage] = useState('')
  const [editorMode, setEditorMode] = useState<EditorMode>('split')
  const [infoPanel, setInfoPanel] = useState(false)
  const [focusMode, setFocusMode] = useState(false)
  // Mobile-only: the 272px sidebar becomes an off-canvas drawer below `md`.
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [editorContextMenu, setEditorContextMenu] = useState<{ x: number; y: number } | null>(null)
  const [treeContextMenu, setTreeContextMenu] = useState<{ node: WebTreeNode; x: number; y: number } | null>(null)
  const [floatingTooltip, setFloatingTooltip] = useState<FloatingTooltipState | null>(null)
  const [dirty, setDirty] = useState(false)
  const [publishState, setPublishState] = useState<PublishStatusResponse | null>(null)
  const { prefs, temporary } = useAppearance()
  const sidebarCollapsed = !prefs.showSidebar
  function openMobileSidebar() {
    if (sidebarCollapsed) changeAppearance({ showSidebar: true })
    setFocusMode(false)
    setMobileSidebarOpen(true)
  }
  const { openPreferences, setWorkspaceCommands } = useOutletContext<{
    openPreferences: () => void
    setWorkspaceCommands: (commands: PaletteItem[]) => void
  }>()
  const [quickOpen, setQuickOpen] = useState(false)
  const quick = usePaletteQuery(quickOpen)
  const [loadedContentHash, setLoadedContentHash] = useState('')
  const [loadedContent, setLoadedContent] = useState('')
  const [newWorkspaceName, setNewWorkspaceName] = useState('')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set<string>())
  const [favoriteVersion, setFavoriteVersion] = useState(0)
  const [staleWarning, setStaleWarning] = useState<{ editedBy?: string; conflict?: boolean; wasDirty: boolean } | null>(null)
  const [status, setStatusMessage] = useState<string | MessageDescriptor | { error: unknown }>('')
  const statusMessage = typeof status === 'string' ? status : 'error' in status ? displayError(status.error) : i18n._(status)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [createDialogBaseDir, setCreateDialogBaseDir] = useState('')
  const { status: wsStatus, sessionId: wsSessionId, subscribe: wsSubscribe } = useWorkspaceSocket(workspace?.id)
  const canEditContent = workspace?.role !== 'viewer'
  const [{ user, token }] = useState(() => ({ user: getStoredUsername(), token: getStoredToken() }))
  const sameSession = () => getStoredUsername() === user && getStoredToken() === token
  const [expired, setExpired] = useState(false)
  const [denied, setDenied] = useState(false)
  useEffect(() => {
    setDenied(false)
    function revoke(event: Event) {
      if ((event as CustomEvent).detail === workspaceId) setDenied(true)
    }
    window.addEventListener('jtype:note-access-denied', revoke)
    return () => window.removeEventListener('jtype:note-access-denied', revoke)
  }, [workspaceId, user, token])
  const taskNote = workspace?.id === workspaceId && canEditContent && !expired && selectedDoc
    ? JSON.stringify([workspaceId, selectedDoc]) : undefined
  const tasks = useTaskEditing(taskNote, docContent, content => {
    if (!sameSession()) return
    setDocContent(content)
    setDirty(true)
  })
  useEffect(() => {
    const check = () => setExpired(!sameSession())
    window.addEventListener('storage', check)
    return () => window.removeEventListener('storage', check)
  }, [user, token])
  const { hasPending, pendingCount, reconciling, saveOffline, reconcile, pendingFor, acknowledge } =
    useOfflineSync(canEditContent ? workspace?.id : undefined, user, token)
  const current = { workspaceId, selectedDoc, docContent, dirty, user, canEditContent, loadedContentHash }
  const active = useRef(current)
  active.current = current
  const opening = useRef(0)
  const refreshSequence = useRef(0)
  const writing = useRef<Promise<boolean> | null>(null)
  const canManageWorkspace = workspace?.role === 'owner' || workspace?.role === 'admin'

  const showTooltip = useCallback((label: string, element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    setFloatingTooltip({
      label,
      x: Math.min(Math.max(rect.left + rect.width / 2, 12), window.innerWidth - 12),
      y: rect.bottom + 8,
    })
  }, [])

  const hideTooltip = useCallback(() => setFloatingTooltip(null), [])

  const tooltipProps = useCallback((label: string) => ({
    onMouseEnter: (event: React.MouseEvent<HTMLElement>) => showTooltip(label, event.currentTarget),
    onMouseLeave: hideTooltip,
    onFocus: (event: React.FocusEvent<HTMLElement>) => showTooltip(label, event.currentTarget),
    onBlur: hideTooltip,
  }), [hideTooltip, showTooltip])

  // Keep the REST client's session ID in sync with the WS connection
  useEffect(() => { setSessionId(wsSessionId) }, [wsSessionId])

  // Persist expanded folder state per workspace
  useEffect(() => {
    if (!workspaceId) return
    localStorage.setItem(`web-expanded:${workspaceId}`, JSON.stringify([...expanded]))
  }, [expanded, workspaceId])

  useEffect(() => {
    if (!workspaceId) return
    const saved = localStorage.getItem(`web-expanded:${workspaceId}`)
    if (saved) {
      try { setExpanded(new Set(JSON.parse(saved))) } catch { /* ignore */ }
    }
  }, [workspaceId])

  const editorRef = useRef<HTMLTextAreaElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const importInputRef = useRef<HTMLInputElement>(null)
  const [editorNotice, setEditorNotice] = useState('')
  const previewRef = useRef<HTMLElement>(null)
  const jump = useRef<{ id: string; fragment: string } | null>(null)
  const isSyncingScroll = useRef(false)

  useEffect(() => {
    if (!workspaceId) return
    let cancelled = false
    setLoading(true)
    setSelectedDoc(null)
    setSelectedBlob(null)
    setDirty(false)
    setDocContent('')
    setStaleWarning(null)
    setPublishState(null)
    setWorkspace(null)
    setDocuments([])
    setBlobs([])
    Promise.all([
      api.listWorkspaces(),
      api.getWorkspace(workspaceId),
      api.listFolders(workspaceId),
      api.listDocuments(workspaceId),
      api.listTrash(workspaceId),
      api.listDomains(),
      api.listBlobs(workspaceId).catch(() => [] as BlobManifestEntry[]),
    ]).then(([workspaceList, ws, folderList, docs, trash, domainList, blobList]) => {
      if (cancelled || !sameSession()) return
      setWorkspaces(workspaceList.workspaces)
      setWorkspace(ws)
      setFolders(folderList)
      setDocuments(docs)
      setBlobs(blobList)
      setTrashItems(trash)
      setDomains(domainList)
      setWorkspaceName(ws.name === '.jtype' ? (ws.publishTitle || '') : ws.name)
      setPublishTitle(ws.publishTitle || ws.name)
    }).catch(error => { if (!cancelled) setStatusMessage({ error }) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [workspaceId, user, token])

  useEffect(() => {
    const nextSection = (location.state as { section?: WorkspaceSection } | null)?.section
    if (!nextSection) return
    if (nextSection === 'documents') {
      setSettingsOpen(false)
      setActiveSection('documents')
      return
    }
    setSettingsSection(nextSection === 'domains' || nextSection === 'trash' ? nextSection : 'general')
    setSettingsOpen(true)
  }, [location.state])

  useEffect(() => {
    if (activeSection !== 'documents' || !selectedDoc) return
    const editor = editorRef.current
    const preview = previewRef.current
    if (!editor || !preview) return

    const syncScroll = (source: HTMLElement, target: HTMLElement) => {
      if (isSyncingScroll.current || !target.clientHeight || !source.clientHeight) return
      isSyncingScroll.current = true
      const sourceRange = Math.max(1, source.scrollHeight - source.clientHeight)
      const targetRange = Math.max(1, target.scrollHeight - target.clientHeight)
      const ratio = source.scrollTop / sourceRange
      target.scrollTop = ratio * targetRange
      requestAnimationFrame(() => {
        isSyncingScroll.current = false
      })
    }

    const onEditorScroll = () => syncScroll(editor, preview)
    const onPreviewScroll = () => syncScroll(preview, editor)

    editor.addEventListener('scroll', onEditorScroll)
    preview.addEventListener('scroll', onPreviewScroll)

    return () => {
      editor.removeEventListener('scroll', onEditorScroll)
      preview.removeEventListener('scroll', onPreviewScroll)
    }
  }, [activeSection, selectedDoc, editorMode, infoPanel])

  // On mobile, picking a document from the drawer should close it so the
  // editor takes the full width.
  useEffect(() => {
    setMobileSidebarOpen(false)
  }, [selectedDoc])

  useEffect(() => {
    if (!previewRef.current) return
    if (editorMode === 'write') return
    const container = previewRef.current
    const content = docContent
    const timer = setTimeout(() => {
      void renderToContainer(content, container, taskNote).then(() => {
        reader.previewReady(container, jump.current?.id === selectedDoc)
        if (jump.current?.id === selectedDoc && jump.current) {
          revealHeading(container, jump.current.fragment)
          jump.current = null
        }
      })
    }, 120)
    return () => clearTimeout(timer)
  }, [taskNote, selectedDoc, docContent, editorMode, i18n.locale])

  const refreshWorkspace = useRef<((editedBy?: string) => void)>(() => {})
  refreshWorkspace.current = (editedBy) => {
    if (!workspace?.id) return
    const seq = ++refreshSequence.current
    const valid = () => seq === refreshSequence.current && sameSession() && active.current.workspaceId === workspace.id
    void api.listFolders(workspace.id).then(items => { if (valid()) setFolders(items) }).catch(() => {})
    void api.listTrash(workspace.id).then(items => { if (valid()) setTrashItems(items) }).catch(() => {})
    // A rename can rewrite an open backlink without changing its ID or
    // path. Only replace a clean editor still showing the same revision.
    void api.listDocuments(workspace.id).then(async items => {
      if (!valid()) return
      setDocuments(items)
      const item = items.find(d => d.id === selectedDoc)
      if (!selectedDoc || !item || item.contentHash === loadedContentHash) return
      const [doc, pending] = await Promise.all([api.getDocument(workspace.id, selectedDoc), pendingFor(selectedDoc)])
      const now = active.current
      if (!valid() || now.selectedDoc !== selectedDoc || now.loadedContentHash !== loadedContentHash ||
          doc.updatedClock < item.updatedClock || doc.contentHash === now.loadedContentHash) return
      if (pending || now.dirty || writing.current || now.docContent !== docContent) {
        setStaleWarning({ editedBy: editedBy || undefined, wasDirty: true })
        return
      }
      setDocContent(doc.content)
      setLoadedContentHash(doc.contentHash)
      setLoadedContent(doc.content)
      setStaleWarning(null)
    }).catch(() => {})
  }

  useEffect(() => {
    if (!wsSubscribe || !workspace?.id) return
    return wsSubscribe((event: any) => {
      if (event.sourceSessionId === wsSessionId) return
      switch (event.type) {
        case 'document:changed':
          api.listDocuments(workspace.id).then(setDocuments)
          if (selectedDoc) {
            const curDoc = documents.find(d => d.id === selectedDoc)
            if (curDoc && event.relativePath === curDoc.relativePath) {
              if (dirty) {
                setStaleWarning({ editedBy: event.editedBy || undefined, wasDirty: true })
              } else {
                api.getDocument(workspace.id, selectedDoc).then(doc => {
                  if (!sameSession() || active.current.workspaceId !== workspace.id || active.current.selectedDoc !== selectedDoc ||
                      active.current.dirty || active.current.docContent !== docContent || hasPending) return
                  setDocContent(doc.content)
                  setLoadedContentHash(doc.contentHash)
                  setLoadedContent(doc.content)
                })
              }
            }
          }
          break
        case 'document:deleted':
          api.listDocuments(workspace.id).then(setDocuments)
          api.listTrash(workspace.id).then(setTrashItems)
          if (selectedDoc) {
            const curDoc = documents.find(d => d.id === selectedDoc)
            if (curDoc && event.relativePath === curDoc.relativePath) {
              setStatusMessage(msg`This document was deleted by another user.`)
              setTimeout(() => setStatusMessage(''), 4000)
              if (active.current.dirty) break
              setSelectedDoc(null)
              setDocContent('')
              setDirty(false)
            }
          }
          break
        case 'document:trashed':
          api.listDocuments(workspace.id).then(setDocuments)
          api.listTrash(workspace.id).then(setTrashItems)
          break
        case 'sync:required':
          refreshWorkspace.current(event.editedBy)
          break
        case 'document:publish-changed':
          api.listDocuments(workspace.id).then(setDocuments)
          if (selectedDoc && event.documentId === selectedDoc) {
            api.getPublishStatus(workspace.id, selectedDoc).then(setPublishState).catch(() => undefined)
          }
          break
      }
    })
  }, [wsSubscribe, wsSessionId, workspace?.id, selectedDoc, documents, dirty, docContent, hasPending, loadedContentHash, pendingFor])

  useEffect(() => {
    if (!hasPending || !workspace?.id || expired) return
    const retry = () => {
      if (!sameSession() || writing.current || !navigator.onLine) return
      void reconcile((sent, result) => {
        const now = active.current
        if (!sameSession() || now.workspaceId !== workspace.id || now.selectedDoc !== sent.documentId) return
        const newer = now.dirty || now.docContent !== sent.content
        if (newer && result.content !== sent.content) {
          setStaleWarning({ conflict: true, wasDirty: true })
          return
        }
        if (!newer) setDocContent(result.content)
        setLoadedContent(result.content)
        setLoadedContentHash(result.contentHash)
        setStaleWarning(null)
      }).then(result => {
        if (!result || !sameSession() || active.current.workspaceId !== workspace.id) return
        if (result.conflicts.includes(active.current.selectedDoc ?? '')) {
          setStaleWarning({ conflict: true, wasDirty: true })
        }
        if (result.pushed) {
          setStatusMessage(msg`${result.pushed} offline change(s) synced.`)
          void api.listDocuments(workspace.id).then(setDocuments).catch(() => {})
        }
      }).catch(error => setStatusMessage({ error }))
    }
    if (wsStatus === 'connected') retry()
    window.addEventListener('online', retry)
    return () => window.removeEventListener('online', retry)
  }, [wsStatus, hasPending, workspace?.id, reconcile, expired])

  useEffect(() => {
    if (!workspace?.id) return
    if (wsStatus === 'connected') {
      // A move during disconnection has no replayed WebSocket event.
      refreshWorkspace.current()
      return
    }
    const timer = setInterval(() => refreshWorkspace.current(), 10_000)
    return () => clearInterval(timer)
  }, [wsStatus, workspace?.id])

  const saveLatest = useRef(saveDocument)
  saveLatest.current = saveDocument

  async function flushNote() {
    flushCanvas()
    const from = active.current
    if (from.selectedDoc !== selectedDoc || from.workspaceId !== workspaceId || !sameSession()) return false
    if (!from.selectedDoc || (!from.dirty && !writing.current)) return true
    const ok = await (writing.current ?? saveLatest.current())
    flushCanvas()
    return ok && active.current.docContent === from.docContent && active.current.selectedDoc === from.selectedDoc &&
      active.current.workspaceId === from.workspaceId && sameSession()
  }

  async function renameCloudNote(doc: DocumentListItem, to: string) {
    if (!workspaceId || !sameSession() || !canEditContent || !(await flushNote())) return
    const inWorkspace = () => sameSession() && active.current.workspaceId === workspaceId &&
      active.current.user === user && active.current.canEditContent
    const blocked = t`Sync changes before renaming this note.`
    try {
      if (reconciling || !navigator.onLine) throw new Error(blocked)
      const { documents: notes } = await api.noteSnapshot(workspaceId)
      const from = doc.relativePath
      if (!inWorkspace()) return
      const plan = planCloudRename(notes, from, to)
      if (!plan) throw new Error(t`A note already exists at this path.`)
      if (plan.request.documentId !== doc.id || active.current.dirty) throw new Error(blocked)
      const changes = plan.edits.filter(e => e.count)
      if (changes.length) {
        const count = changes.reduce((sum, e) => sum + e.count, 0)
        const files = changes.length
        const list = changes.map(e => e.relativePath + '  ·  ' + e.count).join('\n')
        if (!(await confirm(from + ' → ' + to + '\n\n' + t`Links: ${count} · Files: ${files}` + '\n' + list, {
          title: t`Review linked notes`, confirmLabel: t`Rename and update links`,
        }))) return
      }
      for (const note of plan.request.snapshot) {
        if ((note.documentId === doc.id || note.content !== undefined) && await pendingFor(note.documentId)) throw new Error(blocked)
      }
      if (!inWorkspace() || active.current.dirty || writing.current) throw new Error(blocked)
      const changed = await api.renameDocument(workspaceId, plan.request)
      if (!inWorkspace()) return
      const revisions = new Map(changed.map(note => [note.documentId, note]))
      setDocuments(prev => prev.map(item => {
        const note = revisions.get(item.id)
        if (!note || note.updatedClock < item.updatedClock) return item
        return { ...item, relativePath: note.relativePath, versionId: note.versionId,
          updatedClock: note.updatedClock, contentHash: note.contentHash }
      }))
      const currentNote = active.current.selectedDoc && revisions.get(active.current.selectedDoc)
      if (currentNote && !active.current.dirty && active.current.selectedDoc === selectedDoc &&
          active.current.docContent === docContent) {
        setDocContent(currentNote.content)
        setLoadedContent(currentNote.content)
        setLoadedContentHash(currentNote.contentHash)
      }
      void api.listFolders(workspaceId).then(result => { if (inWorkspace()) setFolders(result) }).catch(() => {})
      setStatusMessage(msg`Renamed ${from} → ${to}`)
    } catch (err) {
      if (inWorkspace()) setStatusMessage(msg`Rename failed. Refresh and check both paths. ${String(err)}`)
    }
  }

  async function openDocument(docId: string, alreadySaved = false, valid = () => true, expectedPath?: string) {
    const seq = ++opening.current
    if (!workspaceId || !sameSession() || (!alreadySaved && !(await flushNote()))) return
    const start = active.current
    const [doc, publish] = await Promise.all([
      api.getDocument(workspaceId, docId),
      api.getPublishStatus(workspaceId, docId).catch(() => null),
    ])
    if (expectedPath && (doc.relativePath !== expectedPath || doc.documentId !== docId)) return false
    const pending = await pendingFor(docId)
    flushCanvas()
    if (!valid() || !sameSession() || seq !== opening.current || active.current.workspaceId !== workspaceId || active.current.user !== user ||
        active.current.docContent !== start.docContent || active.current.selectedDoc !== start.selectedDoc) return
    const offline = pending?.content === doc.content ? null : pending
    setStaleWarning(offline && offline.baseContentHash !== doc.contentHash ? { conflict: true, wasDirty: true } : null)
    setSelectedBlob(null)
    setStatusMessage('')
    setSelectedDoc(docId)
    setDocContent(offline?.content ?? doc.content)
    setLoadedContentHash(offline?.baseContentHash ?? doc.contentHash)
    setLoadedContent(offline?.baseContent ?? doc.content)
    setPublishState(publish)
    setDirty(false)
    return true
  }

  // Deep link: `/workspaces/:id?doc=<documentId>` (e.g. from a resolved
  // OCCSV-3371 ticket link) opens that card document once the workspace is
  // ready, then clears the param.
  const [searchParams, setSearchParams] = useSearchParams()
  useEffect(() => {
    const doc = searchParams.get('doc')
    if (!doc || !workspaceId || workspace?.id !== workspaceId) return
    void openDocument(doc).catch(() => {})
    const next = new URLSearchParams(searchParams)
    next.delete('doc')
    setSearchParams(next, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, workspaceId, workspace?.id])

  // Active (non-tombstoned) PDF blobs — the binary documents shown in the tree.
  const pdfBlobs = useMemo(
    () => blobs.filter(b => b.deletedClock == null && isBinaryDocumentPath(b.relativePath)),
    [blobs],
  )

  const blobGeneration = useRef(0)
  const reloadBlobs = useCallback(async () => {
    if (!workspaceId) return
    const generation = ++blobGeneration.current
    try {
      const rows = await api.listBlobs(workspaceId)
      if (generation === blobGeneration.current && sameSession() && active.current.workspaceId === workspaceId) setBlobs(rows)
    } catch { /* best-effort */ }
  }, [workspaceId, user, token])

  async function openBlob(relativePath: string, valid: () => boolean = () => true) {
    const seq = ++opening.current
    if (!(await flushNote()) || !valid() || seq !== opening.current || !sameSession() || active.current.workspaceId !== workspaceId) return
    setSelectedDoc(null)
    setStatusMessage('')
    setSelectedBlob(relativePath)
    setDirty(false)
    return true
  }

  // Import a binary document (PDF) into the path-keyed blob store so it syncs to
  // the desktop and shows as a first-class tree entry.
  const handleImportFiles = useCallback(async (files: FileList | null) => {
    if (!workspaceId || !files || files.length === 0) return
    for (const file of Array.from(files)) {
      const name = file.name || 'document.pdf'
      try {
        await api.uploadBlob(workspaceId, name, file)
      } catch (err) {
        setStatusMessage(msg`Import failed: ${String(err)}`)
        setTimeout(() => setStatusMessage(''), 4000)
      }
    }
    await reloadBlobs()
  }, [workspaceId, reloadBlobs])

  const toggleFavorite = useCallback(() => {
    if (!selectedDoc) return
    toggleFavoriteDoc(selectedDoc, workspaceId)
    setFavoriteVersion(v => v + 1)
  }, [selectedDoc, workspaceId])

  // `overrideContent` lets a canvas editor (Excalidraw) hand us the latest
  // serialized scene synchronously on Ctrl+S, bypassing its onChange debounce so
  // we never persist a stale snapshot.
  function saveDocument(overrideContent?: string): Promise<boolean> {
    if (writing.current) return writing.current
    const task = writeDocument(overrideContent).finally(() => {
      writing.current = null
      setSaving(false)
    })
    writing.current = task
    return task
  }

  async function writeDocument(overrideContent?: string): Promise<boolean> {
    if (!sameSession()) { setExpired(true); return false }
    if (!workspaceId || !selectedDoc || workspace?.id !== workspaceId || reconciling) return false
    if (!canEditContent) {
      setStatusMessage(msg`Viewer access is read-only.`)
      return false
    }
    const doc = documents.find(d => d.id === selectedDoc)
    if (!doc) return false
    const content = overrideContent ?? docContent
    if (overrideContent !== undefined) setDocContent(overrideContent)
    const sameNote = () => active.current.workspaceId === workspaceId && active.current.selectedDoc === selectedDoc &&
      sameSession() && active.current.user === user && active.current.canEditContent
    setSaving(true)
    try {
      const title = inspectProperties(content)?.fields.title?.text
      const previous = await pendingFor(selectedDoc)
      if (!sameNote()) return false
      let result
      try {
        result = await api.saveDocument(workspaceId, {
          documentId: selectedDoc,
          relativePath: doc.relativePath,
          content,
          title: title || undefined,
          baseContentHash: loadedContentHash || undefined,
          baseContent: loadedContentHash ? loadedContent : undefined,
        })
      } catch (error) {
        // Explicit HTTP rejections must remain visible and retryable.
        if (!(error instanceof TypeError) || !sameNote()) throw error
        await saveOffline(selectedDoc, doc.relativePath, content, loadedContentHash, loadedContent)
        if (!sameNote()) return false
        if (active.current.docContent === content) setDirty(false)
        setStatusMessage(msg`Saved offline. Will sync when reconnected.`)
        return false
      }
      if (!sameNote()) return false
      const stored = result.content ?? content
      const unchanged = active.current.docContent === content
      // When a remote merge finished mid-edit, keep the sent text as merge
      // base for the next request so the new remote lines are not deleted.
      if (unchanged || stored === content) {
        setLoadedContentHash(result.contentHash)
        setLoadedContent(stored)
      }
      if (unchanged) {
        setDocContent(stored)
        setDirty(false)
        setStaleWarning(null)
      }
      setStatusMessage('')
      if (previous) await acknowledge(previous)
      void api.listDocuments(workspaceId).then(rows => {
        if (active.current.workspaceId === workspaceId) setDocuments(rows)
      }).catch(() => {})
      return unchanged
    } catch (error) {
      if (sameNote()) setStatusMessage({ error })
      return false
    }
  }

  // Open the "New resource" picker (mirrors the desktop dialog) rooted at baseDir.
  function createDocument() {
    openCreateDialog('')
  }

  function openCreateDialog(baseDir = '') {
    if (!canEditContent) {
      setStatusMessage(msg`Viewer access is read-only.`)
      setTimeout(() => setStatusMessage(''), 3000)
      return
    }
    setCreateDialogBaseDir(baseDir)
    setCreateDialogOpen(true)
  }

  async function createDocumentWeb(name: string, baseDir: string) {
    if (!workspaceId || !canEditContent || workspace?.id !== workspaceId || !sameSession()) return
    const relativePath = quickName(baseDir ? `${baseDir.replace(/\/+$/, '')}/${name.trim()}` : name)
    if (!relativePath) {
      setStatusMessage(msg`Invalid document name`)
      return
    }
    await createResource(relativePath, '')
  }

  async function createResource(relativePath: string, content: string) {
    if (!workspaceId || workspace?.id !== workspaceId || !canEditContent) return
    const allowed = () => sameSession() && active.current.workspaceId === workspaceId && active.current.canEditContent
    if (!(await flushNote()) || !allowed()) return
    const start = active.current
    try {
      const created = await api.saveDocument(workspaceId, { relativePath, content, createOnly: true })
      const docs = await api.listDocuments(workspaceId)
      if (!allowed()) return
      setDocuments(docs)
      void api.listFolders(workspaceId).then(rows => { if (allowed()) setFolders(rows) }).catch(() => {})
      flushCanvas()
      const doc = docs.find(d => d.relativePath === relativePath || d.id === created.documentId)
      if (doc && active.current.selectedDoc === start.selectedDoc && active.current.docContent === start.docContent &&
          await openDocument(doc.id, true) && allowed()) {
        if (!isMarkdownPath(relativePath)) return
        setEditorMode(mode => mode === 'preview' ? 'write' : mode)
        requestAnimationFrame(() => editorRef.current?.focus())
      }
    } catch (error) {
      if (allowed()) setStatusMessage({ error })
    }
  }

  // Create a diagram resource (Mermaid/Excalidraw) with starter content. The
  // relativePath already carries the right extension.
  async function createDiagramWeb(relativePath: string, content: string, baseDir: string) {
    if (!workspaceId || !canEditContent) return
    const trimmed = relativePath.trim()
    if (!trimmed) return
    const full = baseDir ? `${baseDir.replace(/\/+$/, '')}/${trimmed}` : trimmed
    await createResource(full, content)
  }

  // Seed a default kanban config so the web renders the new `.board` as a board.
  async function createBoardWeb(name: string, baseDir: string) {
    if (!workspaceId || !canEditContent) return
    const base = name.trim().replace(/\.board$/i, '')
    if (!base) return
    const relativePath = (baseDir ? `${baseDir.replace(/\/+$/, '')}/` : '') + `${base}.board`
    const content = JSON.stringify(
      {
        id: `b_${Math.random().toString(36).slice(2, 10)}`,
        title: base,
        groupBy: 'status',
        columns: [
          { key: 'todo', name: t`To do` },
          { key: 'doing', name: t`Doing` },
          { key: 'done', name: t`Done` },
        ],
        doneColumn: 'done',
      },
      null,
      2,
    )
    await createResource(relativePath, content)
  }

  async function switchWorkspace(id: string) {
    if (id !== workspaceId && await flushNote()) navigate(`/workspaces/${id}`)
  }

  async function createCloudWorkspace() {
    if (!newWorkspaceName.trim() || !(await flushNote())) return
    const ws = await api.createWorkspace(newWorkspaceName.trim())
    setNewWorkspaceName('')
    await switchWorkspace(ws.id)
  }

  async function reloadDocumentsAndTrash() {
    if (!workspaceId) return
    const [folderList, docs, trash] = await Promise.all([
      api.listFolders(workspaceId),
      api.listDocuments(workspaceId),
      api.listTrash(workspaceId),
    ])
    setFolders(folderList)
    setDocuments(docs)
    setTrashItems(trash)
  }

  async function saveWorkspaceSettings() {
    if (!workspaceId) return
    if (!canManageWorkspace) {
      setSettingsMessage(t`Only owners and admins can change workspace settings`)
      setTimeout(() => setSettingsMessage(''), 2500)
      return
    }
    setSaving(true)
    try {
      const updated = await api.updateWorkspace(workspaceId, {
        name: workspaceName.trim() || undefined,
        publishTitle: publishTitle.trim() || undefined,
      })
      setWorkspace(updated)
      setWorkspaceName(updated.name)
      setPublishTitle(updated.publishTitle || updated.name)
      setSettingsMessage(t`Publishing details saved`)
      setTimeout(() => setSettingsMessage(''), 2500)
    } finally {
      setSaving(false)
    }
  }

  async function reloadDomains() {
    setDomains(await api.listDomains())
  }

  async function addDomain() {
    if (!newDomain.trim() || !workspaceId) return
    if (!canManageWorkspace) return
    await api.addDomain(newDomain.trim(), workspaceId)
    setNewDomain('')
    await reloadDomains()
  }

  async function verifyDomain(id: string) {
    if (!canManageWorkspace) return
    await api.verifyDomain(id)
    await reloadDomains()
  }

  async function bindDomain(domain: DomainResponse, bind: boolean) {
    if (!canManageWorkspace) return
    await api.bindDomain(domain.id, bind ? workspaceId : undefined)
    await reloadDomains()
  }

  async function uploadCertificate() {
    if (!certDomainId) return
    if (!canManageWorkspace) return
    await api.uploadCertificate(certDomainId, certChainPem, privateKeyPem)
    setCertChainPem('')
    setPrivateKeyPem('')
    setDomainMessage(t`SSL certificate uploaded`)
    setTimeout(() => setDomainMessage(''), 2500)
    await reloadDomains()
  }

  async function refreshPublishState(docId: string, fallback?: { isPublished: boolean; publishedAt: string; contentHash: string }) {
    if (!workspaceId) return
    setPublishState(await api.getPublishStatus(workspaceId, docId).catch(() => fallback ? ({
      documentId: docId,
      isPublished: fallback.isPublished,
      publishedAt: fallback.publishedAt,
      currentHash: fallback.contentHash,
      publishedHash: fallback.contentHash,
      hasUnpublishedChanges: false,
    }) : null))
  }

  async function publishDocumentsByIds(docIds: string[]) {
    if (!workspaceId || docIds.length === 0) return
    if (!canEditContent) {
      setStatusMessage(msg`Viewer access is read-only.`)
      setTimeout(() => setStatusMessage(''), 3000)
      return
    }
    const uniqueIds = Array.from(new Set(docIds))
    if (selectedDoc && uniqueIds.includes(selectedDoc) && dirty && !(await saveDocument())) return
    setSaving(true)
    try {
      let selectedResult: { isPublished: boolean; publishedAt: string; contentHash: string } | undefined
      for (const docId of uniqueIds) {
        const result = await api.publishDocument(workspaceId, docId)
        if (docId === selectedDoc) selectedResult = result
      }
      if (selectedDoc && uniqueIds.includes(selectedDoc)) await refreshPublishState(selectedDoc, selectedResult)
      setDocuments(await api.listDocuments(workspaceId))
      setStatusMessage(uniqueIds.length === 1 ? msg`Document published.` : msg`${uniqueIds.length} documents published.`)
      setTimeout(() => setStatusMessage(''), 3000)
    } finally {
      setSaving(false)
    }
  }

  async function unpublishDocumentsByIds(docIds: string[]) {
    if (!workspaceId || docIds.length === 0) return
    if (!canEditContent) return
    const uniqueIds = Array.from(new Set(docIds))
    const doc = uniqueIds.length === 1 ? documents.find(d => d.id === uniqueIds[0]) : null
    const message = doc
      ? t`Remove "${doc.relativePath}" from the public site?`
      : t`Remove ${uniqueIds.length} documents from the public site?`
    const confirmed = await confirm(message, { title: uniqueIds.length === 1 ? t`Unpublish document` : t`Unpublish documents`, destructive: true })
    if (!confirmed) return
    setSaving(true)
    try {
      for (const docId of uniqueIds) {
        await api.unpublishDocument(workspaceId, docId)
      }
      if (selectedDoc && uniqueIds.includes(selectedDoc)) await refreshPublishState(selectedDoc)
      setDocuments(await api.listDocuments(workspaceId))
      setStatusMessage(uniqueIds.length === 1 ? msg`Document unpublished.` : msg`${uniqueIds.length} documents unpublished.`)
      setTimeout(() => setStatusMessage(''), 3000)
    } finally {
      setSaving(false)
    }
  }

  async function publishSelectedDocument() {
    if (!selectedDoc) return
    await publishDocumentsByIds([selectedDoc])
  }

  async function unpublishSelectedDocument() {
    if (!selectedDoc) return
    await unpublishDocumentsByIds([selectedDoc])
  }

  async function deleteDocument(docId: string) {
    if (!workspaceId) return
    if (!canEditContent) {
      setStatusMessage(msg`Viewer access is read-only.`)
      setTimeout(() => setStatusMessage(''), 3000)
      return
    }
    if (selectedDoc === docId && !(await flushNote())) return
    await api.deleteDocument(workspaceId, docId)
    if (selectedDoc === docId) {
      setSelectedDoc(null)
      setDocContent('')
      setDirty(false)
    }
    await reloadDocumentsAndTrash()
  }

  async function restoreTrashItem(trashId: string) {
    if (!workspaceId) return
    if (!canEditContent) return
    await api.restoreTrash(workspaceId, trashId)
    await reloadDocumentsAndTrash()
  }

  async function deleteTrashItem(trashId: string) {
    if (!workspaceId) return
    if (!canEditContent) return
    await api.deleteTrash(workspaceId, trashId)
    setTrashItems(items => items.filter(item => item.id !== trashId))
  }

  async function emptyTrash() {
    if (!workspaceId || trashItems.length === 0) return
    if (!canEditContent) return
    await api.emptyTrash(workspaceId)
    setTrashItems([])
  }

  const handleEditorInput = useCallback(() => {
    if (!canEditContent) return
    const content = editorSource(docContent, editorRef.current?.value ?? '')
    setDocContent(content)
    setDirty(true)
  }, [canEditContent, docContent])

  // Replace the first occurrence of `find` in the editor, syncing React state.
  const replaceInEditor = useCallback((find: string, replace: string) => {
    const editor = editorRef.current
    if (!editor) return
    const idx = editor.value.indexOf(find)
    if (idx === -1) return
    editor.setRangeText(replace, idx, idx + find.length, 'preserve')
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, [])

  // Upload an image file and insert a Markdown image at the cursor. A
  // placeholder link is shown while the upload is in flight.
  const uploadImageFile = useCallback(async (file: File) => {
    if (!workspaceId || !canEditContent) return
    if (!file.type.startsWith('image/')) return
    const nonce = Math.random().toString(36).slice(2, 10)
    const safeName = (file.name || 'image').replace(/[[\]()]/g, '')
    const placeholderUrl = `uploading-${nonce}`
    const placeholder = `![${safeName}](${placeholderUrl})`
    insertAtCursor(placeholder + '\n')
    try {
      const asset = await api.uploadAsset(workspaceId, file)
      replaceInEditor(placeholderUrl, asset.url)
    } catch (err) {
      replaceInEditor(placeholder + '\n', '')
      setEditorNotice(t`Image upload failed` + `: ${displayError(err)}`)
      window.setTimeout(() => setEditorNotice(''), 4000)
    }
  }, [workspaceId, canEditContent, replaceInEditor])

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    if (!canEditContent) return
    const items = e.clipboardData?.items
    if (!items) return
    const images = [...items].filter(it => it.kind === 'file' && it.type.startsWith('image/'))
    if (images.length === 0) return
    e.preventDefault()
    for (const it of images) {
      const f = it.getAsFile()
      if (f) void uploadImageFile(f)
    }
  }, [canEditContent, uploadImageFile])

  const handleImageDrop = useCallback((e: React.DragEvent) => {
    if (!canEditContent) return
    const files = [...(e.dataTransfer?.files || [])].filter(f => f.type.startsWith('image/'))
    if (files.length === 0) return
    e.preventDefault()
    for (const f of files) void uploadImageFile(f)
  }, [canEditContent, uploadImageFile])



  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setEditorContextMenu({ x: e.clientX, y: e.clientY })
  }, [])

  useEffect(() => {
    if (!editorContextMenu) return
    const handler = () => setEditorContextMenu(null)
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [editorContextMenu])

  useEffect(() => {
    if (!treeContextMenu) return
    const handler = () => setTreeContextMenu(null)
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [treeContextMenu])

  const selectedDocument = selectedDoc ? documents.find(d => d.id === selectedDoc) ?? null : null
  const openedPath = selectedBlob ?? selectedDocument?.relativePath
  const isBoardFile = selectedDocument ? isBoardPath(selectedDocument.relativePath) : false
  // Diagram resources (Mermaid/Draw.io/Excalidraw/Swagger) render in their own viewer.
  const isDiagramFile = selectedDocument ? isDiagramTextPath(selectedDocument.relativePath) : false
  // Only Markdown documents are publishable (diagrams/boards are opaque content).
  const isMarkdownDoc = selectedDocument ? isMarkdownPath(selectedDocument.relativePath) : false
  const recovery = useNoteDraft({
    identity: user && workspaceId && workspace?.id === workspaceId && selectedDoc && isMarkdownDoc && canEditContent
      ? draftKey('web', user, workspaceId, selectedDoc) : null,
    base: loadedContent,
    content: docContent,
    dirty,
    paused: Boolean(staleWarning || saving || reconciling || expired),
    restore: content => { setDocContent(content); setDirty(true) },
    save: saveDocument,
  })
  const zoomTarget = activeSection !== 'documents' ? null : selectedBlob ? 'pdfZoom' : isMarkdownDoc ? 'markdownZoom' : null
  const zoom = useDocumentZoom(zoomTarget, [workspaceId, selectedBlob ?? selectedDoc].join('/'))
  const documentLocation = selectedDocument?.relativePath && selectedDocument.relativePath.includes('/') ? selectedDocument.relativePath.replace(/\/[^/]+$/, '') : ''
  const fileName = selectedDocument?.relativePath ? selectedDocument.relativePath.split('/').pop() || '' : ''
  const isFavorite = selectedDoc ? (() => {
    const key = `web-favorites:${workspaceId || 'global'}`
    const ids: string[] = JSON.parse(localStorage.getItem(key) || '[]')
    return ids.includes(selectedDoc)
  })() : false
  const publicUrl = workspace ? `/u/${getStoredUsername() || 'me'}/${workspace.slug}` : ''
  const documentPublicPath = selectedDocument
    ? selectedDocument.relativePath.replace(/\\/g, '/').replace(/\.(md|markdown|mdown|mkd)$/i, '')
    : ''
  const documentPublicUrl = publicUrl && documentPublicPath ? `${publicUrl}/${documentPublicPath}` : publicUrl
  const isPublished = publishState?.isPublished ?? selectedDocument?.isPublished ?? false
  const hasUnpublishedChanges = Boolean(isPublished && (dirty || publishState?.hasUnpublishedChanges))
  const publishedDocuments = useMemo(() => documents.filter(doc => doc.isPublished), [documents])
  // Only Markdown drafts are publishable — exclude diagrams/boards from bulk publish.
  const unpublishedDocuments = useMemo(() => documents.filter(doc => !doc.isPublished && isMarkdownPath(doc.relativePath)), [documents])
  // Boards and diagram resources are not Markdown documents — exclude from counts.
  const markdownDocs = useMemo(() => documents.filter(doc => isMarkdownPath(doc.relativePath)), [documents])
  const boundDomains = workspace ? domains.filter(domain => domain.workspaceId === workspace.id) : []
  const availableDomains = workspace ? domains.filter(domain => !domain.workspaceId || domain.workspaceId === workspace.id) : []
  const verifiedDomains = boundDomains.filter(domain => domain.status === 'verified')
  const getGridClass = (mode: EditorMode) => {
    if (mode === 'write') return 'editor-preview-grid view-mode-write'
    if (mode === 'preview') return 'editor-preview-grid view-mode-preview'
    return 'editor-preview-grid view-mode-split'
  }

  const inWorkspace = Boolean(!denied && workspaceId && workspace?.id === workspaceId && !loading && !expired && user && sameSession())
  const scope = inWorkspace ? 'cloud:' + JSON.stringify([user, workspaceId]) : ''
  const prompt = usePrompt()
  const docRevision = (docs: DocumentListItem[]) => JSON.stringify(docs.map(doc => [doc.id, doc.relativePath, doc.contentHash]))
  const searchRevision = useMemo(() => docRevision(documents), [documents])
  const [blobFailure, setBlobFailure] = useState(0)
  useEffect(() => {
    function invalid(event: Event) {
      const detail = (event as CustomEvent).detail
      if (detail?.workspaceId !== workspaceId) return
      setBlobFailure(n => n + 1)
      setBlobs(files => files.filter(file => file.relativePath !== detail.relativePath))
      void reloadBlobs()
    }
    window.addEventListener('jtype:blob-unavailable', invalid)
    return () => window.removeEventListener('jtype:blob-unavailable', invalid)
  }, [workspaceId, reloadBlobs])
  const [pdfTarget, setPdfTarget] = useState<{ path: string; page: number }>()
  useEffect(() => { if (selectedBlob !== pdfTarget?.path) setPdfTarget(undefined) }, [selectedBlob, workspaceId])
  const search = useVaultSearch({
    pdfs: useMemo(() => pdfBlobs.map(b => b.relativePath), [pdfBlobs]),
    currentPdf: selectedBlob ?? undefined,
    openPdf: async (path, page, valid) => {
      if (!sameSession() || !pdfBlobs.some(b => b.relativePath === path)) return
      if (await openBlob(path, valid)) {
        setPdfTarget({ path, page })
        setMobileSidebarOpen(false)
        return true
      }
    },
    scope: activeSection === 'documents' ? scope : '',
    revision: workspace?.role + String(blobFailure) + searchRevision,
    current: selectedDocument && isMarkdownDoc ? { relativePath: selectedDocument.relativePath, content: docContent } : undefined,
    prompt,
    reveal: openMobileSidebar,
    load: async valid => {
      const generation = blobGeneration.current
      const [rows, notes, pdfList] = await Promise.all([
        api.listDocuments(workspaceId!), api.noteSnapshot(workspaceId!), api.listBlobs(workspaceId!).catch(() => undefined),
      ])
      if (!valid() || !sameSession() || active.current.workspaceId !== workspaceId) throw new Error(t`Session changed`)
      // A disconnected WebSocket must not hide a newly authorized match. A concurrent
      // save or refresh takes precedence over this list.
      const nextRevision = docRevision(rows)
      const allowed = new Map(rows.map(doc => [doc.id, doc.relativePath]))
      return {
        rows: notes.documents.filter(note => allowed.get(note.documentId) === note.relativePath),
        revision: workspace?.role + String(blobFailure) + nextRevision,
        commit: () => {
          if (pdfList && valid() && sameSession() && generation === blobGeneration.current) setBlobs(pdfList)
          if (valid() && sameSession() && nextRevision !== searchRevision) {
            setDocuments(previous => docRevision(previous) === searchRevision ? rows : previous)
          }
        },
      }
    },
    openFile: async (path, valid) => {
      const doc = documents.find(item => item.relativePath === path)
      if (!doc || !sameSession() || active.current.workspaceId !== workspaceId) return false
      if ((doc.id !== selectedDoc || selectedBlob) && !await openDocument(doc.id, false, valid)) return false
      setEditorMode(mode => mode === 'preview' ? 'write' : mode)
      setMobileSidebarOpen(false)
      return true
    },
  })
  const { names, degraded } = useNoteNames(quickOpen, scope, selectedBlob ? 'pdf:' + selectedBlob : selectedDoc,
    async () => (await api.noteSnapshot(workspaceId!)).documents,
    selectedDocument && isMarkdownDoc ? { relativePath: selectedDocument.relativePath, content: docContent } : undefined)
  useEffect(() => setQuickOpen(false), [scope])
  const sameBook = () => !!scope && sameSession() && active.current.workspaceId === workspaceId && active.current.user === user
  const writer = () => sameBook() && canEditContent && active.current.canEditContent
  async function ensureNote(relativePath: string, content: string, reuse: boolean) {
    if (!workspaceId || !writer()) throw new Error(t`Viewer access is read-only.`)
    let known = documents.find(d => d.relativePath === relativePath)
    if (!known) {
      try {
        await api.saveDocument(workspaceId, { relativePath, content, createOnly: true })
      } catch (error) {
        if (!writer()) throw error
        const rows = await api.listDocuments(workspaceId)
        if (!writer() || !rows.some(d => d.relativePath === relativePath)) throw error
      }
      if (!writer()) throw new Error(t`Note changed or unavailable. Reopen and retry.`)
      const rows = await api.listDocuments(workspaceId)
      if (!writer()) throw new Error(t`Note changed or unavailable. Reopen and retry.`)
      setDocuments(rows)
      void api.listFolders(workspaceId).then(f => { if (sameBook()) setFolders(f) }).catch(() => {})
      known = rows.find(d => d.relativePath === relativePath)
    }
    const conflict = t`Choose a different Markdown path`
    if (!known) throw new Error(conflict)
    if (!reuse) {
      if (await pendingFor(known.id) || !writer()) throw new Error(conflict)
      const saved = await api.getDocument(workspaceId, known.id)
      if (!writer() || saved.documentId !== known.id || saved.relativePath !== relativePath || saved.content !== content) throw new Error(conflict)
    }
    return known.id
  }
  const tools = useWritingTools({
    scope: activeSection === 'documents' ? scope : '',
    identity: !selectedBlob && isMarkdownDoc && selectedDoc ? selectedDoc : '',
    path: selectedDocument?.relativePath ?? '', content: docContent, writable: canEditContent,
    clean: !dirty && !saving && !reconciling && !staleWarning && !!loadedContentHash && loadedContent === docContent,
    paths: [...documents.map(d => d.relativePath), ...blobs.map(b => b.relativePath)],
    boards: documents.filter(d => /\.board$/i.test(d.relativePath)).map(d => d.relativePath),
    loadBoard: async path => (await api.getDocument(workspaceId!, documents.find(d => d.relativePath === path)!.id)).content,
    prepare: flushNote,
    versions: async () => {
      const rows = await api.listVersions(workspaceId!, selectedDoc!)
      return sameBook() && active.current.selectedDoc === selectedDoc ? rows : []
    },
    create: async (path, content) => { await ensureNote(path, content, false) },
    openDay: async (path, content) => {
      if (!await flushNote() || !sameBook()) return false
      const start = active.current
      const docId = documents.find(d => d.relativePath === path)?.id ?? await ensureNote(path, content, true)
      if (!sameBook() || active.current.selectedDoc !== start.selectedDoc || active.current.docContent !== start.docContent ||
          !await openDocument(docId, true, sameBook, path)) return false
      setEditorMode(mode => mode === 'preview' ? 'write' : mode)
      setMobileSidebarOpen(false)
      return true
    },
    replace: async content => {
      const valid = () => writer() && selectedDoc === active.current.selectedDoc && !active.current.dirty &&
        active.current.docContent === docContent && loadedContentHash === active.current.loadedContentHash && !writing.current
      if (!workspaceId || !selectedDoc || !selectedDocument || !valid() || !loadedContentHash ||
          await pendingFor(selectedDoc) || !valid()) return false
      // Never merge or queue a stale restore as an offline edit. Keep the old editor until the server confirms it.
      const result = await api.saveDocument(workspaceId, { documentId: selectedDoc, relativePath: selectedDocument.relativePath,
        baseContentHash: loadedContentHash, content, title: inspectProperties(content)?.fields.title?.text || undefined })
      if (!valid() || (result.content ?? content) !== content) return false
      setDocContent(content)
      setLoadedContent(content)
      setLoadedContentHash(result.contentHash)
      setDirty(false)
      setStaleWarning(null)
      void api.listDocuments(workspaceId).then(rows => { if (sameBook()) setDocuments(rows) }).catch(() => {})
      return true
    },
  })
  const readingNote = activeSection === 'documents' && isMarkdownDoc && !selectedBlob && selectedDocument
  const reader = useReading({
    scope: activeSection === 'documents' ? scope : '',
    active: readingNote ? { id: readingNote.id, path: readingNote.relativePath } : undefined,
    files: useMemo(() => [
      ...documents.filter(d => isMarkdownPath(d.relativePath)).map(d => ({
        path: d.relativePath, id: d.id, pdf: false, version: d.contentHash,
      })),
      ...pdfBlobs.map(b => ({ path: b.relativePath, id: 'pdf:' + b.relativePath, pdf: true, version: b.sha256 })),
    ], [documents, pdfBlobs]),
    read: async f => {
      if (!sameBook()) throw new Error()
      if (f.pdf) return new Uint8Array(await api.downloadBlob(workspaceId!, f.path, 'reference'))
      const doc = await api.getDocument(workspaceId!, f.id)
      if (!sameBook() || doc.documentId !== f.id || doc.relativePath !== f.path) throw new Error()
      return doc.content
    },
    navigate: async (f, valid) => !!await openDocument(f.id, false, () => sameBook() && valid(), f.path),
    mode: editorMode,
    focused: focusMode && !!readingNote,
    exitFocus: () => setFocusMode(false),
  })
  useEffect(() => { setFocusMode(false) }, [activeSection, workspaceId, !!readingNote, selectedBlob])

  const liveCommands = useRef<PaletteItem[]>([])
  useLayoutEffect(() => {
    if (!inWorkspace || activeSection !== 'documents') { liveCommands.current = []; return }
    const catalog = commandCatalog()
    const editing = isMarkdownDoc && editorMode !== 'preview' && !reader.referenceOnly
    const edit = (id: keyof typeof catalog, run: () => void) => ({
      ...catalog[id], run, disabled: !editing, detail: editing ? '' : t`Open a Markdown file in edit mode`,
    })
    liveCommands.current = [
      ...(reader.available && !focusMode ? [{ ...catalog['view.beside'], run: reader.show }] : []),
      ...(readingNote && !reader.referenceOnly ? [{ ...catalog['view.focus'], run: () => setFocusMode(p => !p) }] : []),
      { ...catalog['view.daily'], run: () => tools.show('daily') },
      ...(isMarkdownDoc && !selectedBlob && !reader.referenceOnly ? [{ ...catalog['view.history'], run: () => tools.show('versions') }] : []),
      ...(tools.canExtract ? [edit('editor.extract', () => tools.show('extract')), edit('editor.card', () => tools.show('card'))] : []),
      { ...catalog['view.searchNotes'], run: () => search.show() },
      { ...catalog['view.quickSwitcher'], run: () => setQuickOpen(true) },
      ...(canEditContent ? [
        { ...catalog['file.new'], run: createDocument },
        { ...catalog['file.save'], run: () => { void saveDocument() }, disabled: !selectedDoc || !dirty || saving,
          detail: saving ? t`Saving` : !dirty ? t`No unsaved changes` : '' },
        edit('editor.bold', () => wrapSelection('**', '**', t`bold text`)),
        edit('editor.italic', () => wrapSelection('_', '_', t`italic text`)),
        edit('editor.link', () => wrapSelection('[', '](url)', t`link text`)),
        edit('editor.code', () => wrapSelection('`', '`', 'code')),
        edit('insert.table', insertOrEditTable),
        edit('insert.task', () => insertAtCursor(t`\n- [ ] Task\n`)),
      ] : []),
    ]
    return () => { liveCommands.current = [] }
  })
  // Keep a palette that is already open in sync with autosave, permission and
  // document changes. Look up the live action even between renders.
  useLayoutEffect(() => {
    setWorkspaceCommands(liveCommands.current.map(item => ({
      ...item, run: () => {
        const action = liveCommands.current.find(current => current.id === item.id)
        if (action && !action.disabled && sameSession()) action.run()
      },
    })))
    return () => setWorkspaceCommands([])
  }, [setWorkspaceCommands, scope, activeSection, canEditContent, isMarkdownDoc, editorMode,
    selectedDoc, selectedBlob, dirty, saving, focusMode, reader.referenceOnly, i18n.locale])

  if (loading) return <div className="flex items-center justify-center py-20"><div className="h-6 w-6 animate-spin rounded-full border-2 border-brand border-t-transparent" /></div>

  return (
    <div className="grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto] overflow-hidden bg-[#f5f8f6]">
      <DraftNotice {...recovery} expired={expired} />
      {inWorkspace && quickOpen && <QuickOpen {...quick} names={names} degraded={degraded} scope={scope}
        items={[...documents, ...pdfBlobs.map(b => ({ id: 'pdf:' + b.relativePath, relativePath: b.relativePath }))]}
        onClose={() => setQuickOpen(false)}
        onOpen={item => {
          if (!sameSession()) return
          const opening = item.id.startsWith('pdf:') ? openBlob(item.relativePath) : openDocument(item.id)
          void opening.catch(error => setStatusMessage({ error }))
        }}
        onCreate={canEditContent ? path => { void createDocumentWeb(path, '') } : undefined} />}
      {workspace && (
        <WorkspaceSettingsDialog
          open={settingsOpen}
          workspace={workspace}
          active={settingsSection}
          workspaceName={workspaceName}
          publishTitle={publishTitle}
          publicUrl={publicUrl}
          message={settingsMessage}
          saving={saving}
          trashItems={trashItems}
          domains={availableDomains}
          boundDomains={boundDomains}
          verifiedDomains={verifiedDomains}
          newDomain={newDomain}
          certDomainId={certDomainId}
          certChainPem={certChainPem}
          privateKeyPem={privateKeyPem}
          domainMessage={domainMessage}
          onChange={setSettingsSection}
          onClose={() => setSettingsOpen(false)}
          onNameChange={setWorkspaceName}
          onTitleChange={setPublishTitle}
          onSave={saveWorkspaceSettings}
          onOpenDomains={() => setSettingsSection('domains')}
          onRestore={restoreTrashItem}
          onDeleteForever={deleteTrashItem}
          onEmpty={emptyTrash}
          onNewDomainChange={setNewDomain}
          onCertDomainChange={setCertDomainId}
          onCertChainChange={setCertChainPem}
          onPrivateKeyChange={setPrivateKeyPem}
          onAddDomain={addDomain}
          onVerifyDomain={verifyDomain}
          onBindDomain={bindDomain}
          onUploadCertificate={uploadCertificate}
        />
      )}

      <ChooseNote links={search.links} />
      <WritingDialog tools={tools} />
      <NewResourceDialog
        onViewNotes={() => search.show('table')}
        open={createDialogOpen}
        baseDir={createDialogBaseDir}
        onClose={() => setCreateDialogOpen(false)}
        onCreateDocument={(name, baseDir) => { void createDocumentWeb(name, baseDir) }}
        onCreateBoard={(name, baseDir) => { void createBoardWeb(name, baseDir) }}
        onCreateDiagram={(relativePath, content, baseDir) => { void createDiagramWeb(relativePath, content, baseDir) }}
        onImport={canEditContent ? () => importInputRef.current?.click() : undefined}
      />
      <input
        ref={importInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        className="hidden"
        onChange={(e) => { const files = e.target.files; void handleImportFiles(files); e.target.value = '' }}
      />

      {activeSection === 'documents' && (
        <div className={`grid overflow-hidden ${focusMode || sidebarCollapsed ? 'grid-cols-[minmax(0,1fr)]' : 'grid-cols-[minmax(0,1fr)] md:grid-cols-[272px_minmax(0,1fr)]'}`}>
          {!sidebarCollapsed && !focusMode && mobileSidebarOpen && (
            <div
              className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/30 md:hidden"
              aria-hidden="true"
              onClick={() => setMobileSidebarOpen(false)}
            />
          )}
          {!sidebarCollapsed && !focusMode && (
            <aside
              className={`flex min-h-0 flex-col bg-transparent max-md:fixed max-md:bottom-0 max-md:left-0 max-md:top-16 max-md:z-50 max-md:w-[min(86vw,300px)] max-md:bg-[#f7faf8] max-md:shadow-2xl max-md:shadow-stone-900/20 max-md:transition-transform ${mobileSidebarOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'}`}
            >
              <div className="p-5 pb-4">
                <CloudWorkspaceSwitcher
                  workspace={workspace}
                  workspaces={workspaces}
                  activeWorkspaceId={workspaceId || ''}
                  newWorkspaceName={newWorkspaceName}
                  onNewWorkspaceNameChange={setNewWorkspaceName}
                  onCreateWorkspace={createCloudWorkspace}
                  onSwitch={switchWorkspace}
                  onOpenSettings={() => {
                    setSettingsSection('general')
                    setSettingsOpen(true)
                  }}
                />
                <div className="mt-3 flex gap-1.5">
                  <button
                    className="sidebar-action min-w-0 flex-1 whitespace-nowrap px-1"
                    type="button"
                    title={t`New Document`}
                    disabled={!workspace || !canEditContent}
                    onClick={createDocument}
                  >
                    <DocumentPlusIcon className="size-4 shrink-0" />
                    <span className="ml-1 truncate"><Trans>New Document</Trans></span>
                  </button>
                  {inWorkspace && <CalendarButton tools={tools} />}
                  {inWorkspace && <SearchButton search={search} />}
                  <button className="sidebar-action shrink-0 px-2" type="button" disabled={!inWorkspace}
                    title={t`Quick open`} aria-label={t`Quick open`} onClick={() => setQuickOpen(true)}>
                    <MagnifyingGlassIcon className="size-4" />
                  </button>
                </div>
              </div>
              {search.open ? <SearchPanel search={search} /> : <div className="min-h-0 flex-1 overflow-auto">
                {denied && <p role="alert" className="p-3 text-sm text-amber-800">{t`Note access changed. Reload to check access.`}</p>}
                <SavedViews search={search} />
                <WebDocExplorer
                  workspaceId={workspaceId}
                  folders={folders}
                  documents={documents}
                  pdfBlobs={pdfBlobs}
                  selectedDoc={selectedDoc}
                  selectedBlob={selectedBlob}
                  onOpen={openDocument}
                  onOpenBlob={openBlob}
                  onDelete={deleteDocument}
                  onPublish={docId => publishDocumentsByIds([docId])}
                  onUnpublish={docId => unpublishDocumentsByIds([docId])}
                  onDocumentsChange={setDocuments}
                  onFoldersChange={setFolders}
                  onRequestCreate={openCreateDialog}
                  onRename={renameCloudNote}
                  trashItems={trashItems}
                  onRestoreTrash={restoreTrashItem}
                  onDeleteTrash={deleteTrashItem}
                  onEmptyTrash={emptyTrash}
                  query={query}
                  setQuery={setQuery}
                  expanded={expanded}
                  setExpanded={setExpanded}
                  favoriteVersion={favoriteVersion}
                  setFavoriteVersion={setFavoriteVersion}
                  treeContextMenu={treeContextMenu}
                  setTreeContextMenu={setTreeContextMenu}
                  readOnly={!canEditContent}
                />
              </div>}
              <SidebarSettings shortcut={shortcutLabel('Mod+,', navigator.platform)}
                onOpen={() => { setMobileSidebarOpen(false); openPreferences() }} />
            </aside>
          )}

        <section className={`reading-host relative ${focusMode && readingNote ? "reading-focus" : ""} m-2.5 flex min-w-0 flex-col overflow-hidden rounded-2xl bg-[#fbfdfb] shadow-[0_1px_2px_rgba(20,45,38,0.04),0_16px_38px_-24px_rgba(20,45,38,0.22)] ring-1 ring-black/[0.035] max-md:m-0 max-md:rounded-none max-md:shadow-none max-md:ring-0`}>
          {selectedBlob && workspaceId ? (
            <PdfPane
              page={pdfTarget?.path === selectedBlob ? pdfTarget.page : 1}
              zoom={zoom}
              workspaceId={workspaceId}
              relativePath={selectedBlob}
              canEdit={canEditContent}
              onOpenSidebar={openMobileSidebar}
              onDelete={async () => {
                const ok = await confirm(t`Delete this PDF?`, { title: t`Move to trash`, confirmLabel: t`Delete`, destructive: true })
                if (!ok) return
                try { await api.deleteBlob(workspaceId, selectedBlob) } catch { /* ignore */ }
                setSelectedBlob(null)
                await reloadBlobs()
              }}
            />
          ) : selectedDoc ? (
            isBoardFile && selectedDocument && workspaceId ? (
              <WebBoardView
                key={`${workspaceId}:${selectedDoc}`}
                workspaceId={workspaceId}
                boardDocId={selectedDoc}
                boardRelativePath={selectedDocument.relativePath}
                fullscreen={focusMode}
                onToggleFullscreen={() => setFocusMode(p => !p)}
                readOnly={!canEditContent}
                sessionId={wsSessionId}
                subscribe={wsSubscribe}
              />
            ) : (
            <>
              <div hidden={reader.referenceOnly} className="reading-title flex min-h-[56px] items-center justify-between gap-3 bg-white/60 px-5 backdrop-blur-xl">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="flex min-w-0 items-baseline gap-1">
                      {workspace && documentLocation && (
                        <span className="shrink-0 truncate text-xs text-[#9aa6a1]">
                          {workspace.name}
                          {documentLocation ? ` / ${documentLocation.replace(/\//g, " / ")}` : ""}
                          {" / "}
                        </span>
                      )}
                      <p className="truncate text-sm font-semibold text-stone-950">{fileName}</p>
                    </div>
                    {selectedDoc && (
                      <button
                        type="button"
                        className={`editor-tool h-8 w-8 px-0 ${isFavorite ? "text-amber-500 hover:text-amber-600" : ""}`}
                        aria-label={isFavorite ? t`Remove from favorites` : t`Add to favorites`}
                        aria-pressed={isFavorite}
                        title={isFavorite ? t`Remove from favorites` : t`Add to favorites`}
                        onClick={toggleFavorite}
                      >
                        <StarIcon className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} />
                      </button>
                    )}
                    {workspace && selectedDocument?.relativePath && canEditContent && (
                      <button
                        type="button"
                        className="editor-tool h-8 w-8 px-0 hover:text-red-700"
                        aria-label={t`Move to trash`}
                        title={t`Move to trash`}
                        onClick={() => { if (selectedDoc) { void deleteDocument(selectedDoc) } }}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="header-action-group">
                  {!dirty || <span className="status-chip status-chip-warning"><Trans>Unsaved</Trans></span>}
                  {selectedDoc && isMarkdownDoc && canEditContent && (!isPublished || hasUnpublishedChanges) && (
                    <span className="header-tooltip header-tooltip-end group">
                      <button
                        className={`header-icon-button ${
                          hasUnpublishedChanges
                            ? 'header-icon-button-warning'
                            : 'header-icon-button-primary'
                        }`}
                        type="button"
                        aria-label={hasUnpublishedChanges ? t`Republish` : t`Publish`}
                        aria-disabled={saving}
                        {...tooltipProps(hasUnpublishedChanges ? t`Republish` : t`Publish`)}
                        onClick={() => {
                          if (saving) return
                          void publishSelectedDocument()
                        }}
                      >
                        <LinkIcon className="h-4 w-4" />
                      </button>
                    </span>
                  )}
                  {isPublished && isMarkdownDoc && canEditContent && (
                    <button
                      className="header-icon-button header-icon-button-danger"
                      type="button"
                      aria-label={t`Unpublish`}
                      aria-disabled={saving}
                      {...tooltipProps(t`Unpublish`)}
                      onClick={() => {
                        if (saving) return
                        void unpublishSelectedDocument()
                      }}
                    >
                      <LinkSlashIcon className="h-4 w-4" />
                    </button>
                  )}
                  {!canEditContent && <span className="status-chip status-chip-neutral"><Trans>Read-only</Trans></span>}
                  {selectedDoc && (
                    <span className="header-tooltip header-tooltip-end group">
                      <button
                        className={`header-icon-button ${dirty ? 'header-icon-button-primary' : ''}`}
                        type="button"
                        aria-label={dirty ? t`Save` : t`No unsaved changes`}
                        aria-disabled={!dirty || !canEditContent}
                        {...tooltipProps(dirty ? t`Save` : t`No unsaved changes`)}
                        onClick={() => {
                          if (!dirty || !canEditContent) return
                          void saveDocument()
                        }}
                      >
                        <CheckCircleIcon className="h-4 w-4" />
                      </button>
                    </span>
                  )}
                </div>
              </div>
              {workspaceId && canEditContent && <ConflictResolver workspaceId={workspaceId} onResolved={reloadDocumentsAndTrash} />}
              {staleWarning && (
                <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2 flex items-center justify-between text-sm">
                  <span>{staleWarning.conflict ? t`Sync conflict. You have unsaved changes.` : staleWarning.wasDirty ? t`⚠ Modified by ${staleWarning.editedBy || t`another user`}. You have unsaved changes.` : t`⚠ Modified by ${staleWarning.editedBy || t`another user`}`}</span>
                  <div className="flex gap-2">
                    <button onClick={async () => {
                      if (!workspaceId || !selectedDocument) return
                      const doc = await api.getDocument(workspaceId, selectedDocument.id)
                      if (active.current.selectedDoc !== selectedDoc || active.current.docContent !== docContent) return
                      const previous = await pendingFor(selectedDocument.id)
                      if (previous) await acknowledge(previous)
                      if (active.current.selectedDoc !== selectedDoc || active.current.docContent !== docContent) return
                      setDocContent(doc.content)
                      setLoadedContentHash(doc.contentHash)
                      setLoadedContent(doc.content)
                      setDirty(false)
                      setStaleWarning(null)
                    }} className="text-red-600 hover:underline">{staleWarning.wasDirty ? t`Reload (discard)` : t`Reload`}</button>
                    {staleWarning.wasDirty && canEditContent && <button onClick={() => { void saveDocument() }} className="text-blue-600 hover:underline"><Trans>Save mine</Trans></button>}
                  </div>
                </div>
              )}
              {isDiagramFile && selectedDocument ? (
                <div className="min-h-0 flex-1">
                  <DiagramView
                    path={selectedDocument.relativePath}
                    content={docContent}
                    editable={canEditContent}
                    onChange={(next) => { setDocContent(next); setDirty(true) }}
                    onSave={(next) => {
                      setDocContent(next)
                      setDirty(true)
                      void saveDocument(next)
                    }}
                  />
                </div>
              ) : (
              <>
              {focusMode ? <FocusAction active toggle={() => setFocusMode(false)} /> : <ReadingTabs reader={reader} />}
              <div hidden={reader.referenceOnly} className="reading-toolbar editor-toolbar-row flex min-h-12 items-center gap-1 bg-[#fbfdfb] px-5">
                <button
                  type="button"
                  className="editor-tool mr-1 shrink-0 md:hidden"
                  aria-label={t`Open sidebar`}
                  {...tooltipProps(t`Open sidebar`)}
                  onClick={openMobileSidebar}
                >
                  <Bars3Icon className="h-4 w-4" />
                </button>
                <UndoTask undo={tasks.undo} />
                <EditorToolbarButton title={t`Bold (Ctrl+B)`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Bold (Ctrl+B)`)} onClick={() => wrapSelection('**', '**', t`bold text`)}>
                  <BoldIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Italic (Ctrl+I)`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Italic (Ctrl+I)`)} onClick={() => wrapSelection('_', '_', t`italic text`)}>
                  <ItalicIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Link (Ctrl+K)`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Link (Ctrl+K)`)} onClick={() => wrapSelection('[', '](url)', t`link text`)}>
                  <LinkIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Inline code`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Inline code`)} onClick={() => wrapSelection('`', '`', t`code`)}>
                  <CodeBracketIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Insert table (Ctrl+Shift+T)`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Insert table (Ctrl+Shift+T)`)} onClick={() => insertOrEditTable()}>
                  <TableCellsIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Insert formula`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Insert formula`)} onClick={() => insertAtCursor('\n$$\nE = mc^2\n$$\n')}>
                  <VariableIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Insert Mermaid diagram`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Insert Mermaid diagram`)} onClick={() => insertAtCursor('\n```mermaid\nflowchart TD\n  A --> B\n```\n')}>
                  <ShareIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Insert image`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Insert image`)} onClick={() => imageInputRef.current?.click()}>
                  <PhotoIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <EditorToolbarButton title={t`Task list`} disabled={!canEditContent} tooltipProps={tooltipProps(t`Task list`)} onClick={() => insertAtCursor(t`\n- [ ] Task\n`)}>
                  <ClipboardDocumentListIcon className="h-4 w-4" />
                </EditorToolbarButton>
                <div className="ml-auto flex items-center gap-1 rounded-full bg-[#eef5f1] p-1">
                  <button
                    type="button"
                    className={`view-mode-button ${editorMode === 'write' ? 'view-mode-button-active' : ''}`}
                    aria-label={t`Write`}
                    {...tooltipProps(t`Write`)}
                    onClick={() => setEditorMode('write')}
                  >
                    <PencilSquareIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className={`view-mode-button ${editorMode === 'split' ? 'view-mode-button-active' : ''}`}
                    aria-label={t`Split`}
                    {...tooltipProps(t`Split`)}
                    onClick={() => setEditorMode('split')}
                  >
                    <ViewColumnsIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className={`view-mode-button ${editorMode === 'preview' ? 'view-mode-button-active' : ''}`}
                    aria-label={t`Preview`}
                    {...tooltipProps(t`Preview`)}
                    onClick={() => setEditorMode('preview')}
                  >
                    <EyeIcon className="h-4 w-4" />
                  </button>
                </div>
                <HistoryButton tools={tools} />
                <OpenBeside reader={reader} />
                {!reader.paired && <button className="editor-tool" type="button" aria-label={t`Document info`} {...tooltipProps(t`Document info`)} onClick={() => setInfoPanel(p => !p)}>
                  <InformationCircleIcon className="h-4 w-4" />
                </button>}
                <FocusAction active={false} toggle={() => setFocusMode(true)} />
              </div>

              <WikiSuggestions links={search.links} />
              <div className={`reading-grid ${reader.paired ? "paired" : ""} ${reader.secondary ? "show-reference" : ""} grid min-h-0 flex-1 ${infoPanel && !reader.paired && !focusMode ? 'grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_340px]' : 'grid-cols-[minmax(0,1fr)]'}`}>
                <div className={`jtype-document ${getGridClass(editorMode)}`} style={{ position: 'relative', '--jtype-zoom': zoom / 100 } as React.CSSProperties}>
                  <textarea
                    ref={editorRef}
                    id="editor"
                    value={docContent}
                    onChange={canEditContent ? handleEditorInput : undefined}
                    aria-controls={search.links.choices.length ? 'wiki-items' : undefined}
                    aria-activedescendant={search.links.active >= 0 ? 'wiki-item-' + search.links.active : undefined}
                    onInput={e => { if (!(e.nativeEvent as InputEvent).isComposing) search.links.inspect(e.currentTarget) }}
                    onCompositionEnd={e => search.links.inspect(e.currentTarget)}
                    onBlur={search.links.hide} onClick={search.links.hide}
                    onKeyDown={e => { search.links.key(e); applyListKey(e) }}
                    onContextMenu={canEditContent ? handleContextMenu : undefined}
                    onPaste={canEditContent ? handlePaste : undefined}
                    onDrop={canEditContent ? handleImageDrop : undefined}
                    onDragOver={canEditContent ? (e) => { if (e.dataTransfer?.types?.includes('Files')) e.preventDefault() } : undefined}
                    readOnly={!canEditContent}
                    className="h-full w-full min-h-0 resize-none bg-white/40 p-8 text-stone-800 outline-none placeholder:text-[#9aa6a1]"
                    style={{ position: 'relative', zIndex: 2 }}
                    spellCheck={false}
                    aria-label={t`Markdown editor`}
                    placeholder={t`Start writing Markdown...`}
                  />
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/gif,image/webp,image/avif"
                    multiple
                    hidden
                    onChange={(e) => { const files = e.target.files; if (files) for (const f of files) void uploadImageFile(f); e.target.value = '' }}
                  />
                  {editorNotice && (
                    <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-lg bg-stone-900/90 px-3 py-1.5 text-xs text-white shadow-lg">
                      {editorNotice}
                    </div>
                  )}
                  <article
                    ref={previewRef}
                    onClickCapture={tasks.click}
                    onKeyDown={event => { search.links.previewKey(event); tasks.keyDown(event) }}
                    onClick={event => {
                      const el = event.target as HTMLElement
                      const wiki = el.closest('[data-wikilink]')
                      const target = wiki?.getAttribute('data-wikilink') ?? el.closest('a[href]')?.getAttribute('href')
                      if (!target || !selectedDocument || (!wiki && /^(?:[a-z][\w+.-]*:|\/\/)/i.test(target))) return
                      event.preventDefault()
                      const paths = documents.filter(doc => isMarkdownPath(doc.relativePath)).map(doc => doc.relativePath)
                      const matches = matchNotePaths(target, selectedDocument.relativePath, [...paths, ...search.links.pdfs], !!wiki)
                      const { fragment } = linkParts(target)
                      const container = event.currentTarget
                      if (!matches.length) { setStatusMessage(target); return }
                      search.links.follow(matches, target, async (path, valid) => {
                        const doc = documents.find(d => d.relativePath === path)
                        if (!doc) return
                        if (doc.id === selectedDoc) { revealHeading(container, fragment); return true }
                        else {
                          jump.current = fragment ? { id: doc.id, fragment } : null
                          try {
                            const ok = await openDocument(doc.id, false, valid)
                            if (!ok && valid() && jump.current?.id === doc.id) jump.current = null
                            return ok
                          } catch (error) {
                            if (valid() && jump.current?.id === doc.id) jump.current = null
                            throw error
                          }
                        }
                      })
                    }}
                    className="preview empty min-h-0 overflow-y-auto overflow-x-hidden bg-[#f8fbf9] p-10"
                    style={{ position: 'relative', zIndex: 1 }}
                  >
                    <h2><Trans>Select a Markdown file</Trans></h2>
                    <p><Trans>Your rendered document will appear here.</Trans></p>
                  </article>
                </div>

                <ReferencePane reader={reader} zoom={zoom} pdfZoom={prefs.pdfZoom} />
                {infoPanel && !reader.paired && !focusMode && (
                  <div
                    className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/30 md:hidden"
                    aria-hidden="true"
                    onClick={() => setInfoPanel(false)}
                  />
                )}
                {infoPanel && !reader.paired && !focusMode && (
                  <aside className="min-h-0 overflow-y-auto bg-[#f6faf7] p-5 max-md:fixed max-md:bottom-0 max-md:right-0 max-md:top-16 max-md:z-50 max-md:w-[min(86vw,340px)] max-md:shadow-2xl max-md:shadow-stone-900/20">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-semibold text-stone-950"><Trans>Document Info</Trans></p>
                      <button className="subtle-button aspect-square px-0" type="button" title={t`Hide`} onClick={() => setInfoPanel(false)}><XMarkIcon className="h-4 w-4" /></button>
                    </div>
                    {selectedDocument && (
                      <WebPublishSection
                        publishState={publishState}
                        isPublished={isPublished}
                        hasUnpublishedChanges={Boolean(hasUnpublishedChanges)}
                        publishedUrl={documentPublicUrl}
                        canEdit={canEditContent}
                        saving={saving}
                        onPublish={publishSelectedDocument}
                        onUnpublish={unpublishSelectedDocument}
                      />
                    )}
                    <NoteProperties readOnly={!canEditContent}
                      onSave={() => { if (dirty && !saving) void saveDocument() }}
                      content={docContent}
                      onChange={(c) => { setDocContent(c); setDirty(true) }}
                    />
                    <WebOutlineSection content={docContent} />
                    <WebLinksSection content={docContent} />
                  </aside>
                )}
              </div>
              </>
              )}
            </>
            )
          ) : (
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
              <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-10 sm:py-12">
                <button
                  type="button"
                  className="mb-5 inline-flex h-9 items-center gap-2 rounded-lg border border-black/[0.06] bg-white px-3 text-sm font-medium text-[#4b5753] md:hidden"
                  onClick={openMobileSidebar}
                >
                  <Bars3Icon className="h-4 w-4" />
                  <Trans>Files</Trans>
                </button>
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand"><Trans>Vault ready</Trans></p>
                  <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-stone-950">{displayWorkspaceName(workspace)}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5f6d68]">
                    <Trans>Choose a note or create a new one.</Trans>
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <button
                      className="toolbar-button toolbar-button-primary"
                      type="button"
                      onClick={createDocument}
                      disabled={!canEditContent}
                    >
                      <Trans>New Document</Trans>
                    </button>
                    <button
                      className="toolbar-button"
                      type="button"
                      onClick={() => setQuickOpen(true)}
                    >
                      <Trans>Quick open</Trans>
                    </button>
                  </div>
                </div>

                <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
                  <section className="panel-card p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-sm font-semibold text-stone-950"><Trans>Documents</Trans></p>
                      <span className="text-xs text-[#6b7773]">{plural(markdownDocs.length, { one: '# Markdown file', other: '# Markdown files' })}</span>
                    </div>
                    <div className="space-y-1">
                      {markdownDocs.length === 0 ? (
                        <div className="rounded-md border border-dashed border-stone-300 p-4">
                          <p className="text-sm font-semibold text-stone-800"><Trans>No notes yet.</Trans></p>
                          <p className="mt-1 text-sm text-stone-500"><Trans>Create your first Markdown note.</Trans></p>
                        </div>
                      ) : (
                        markdownDocs.slice(0, 12).map(doc => (
                          <button key={doc.id} type="button" className={`command-row ${selectedDoc === doc.id ? 'bg-[#e8f6f2] ring-1 ring-brand/15' : ''}`} onClick={() => openDocument(doc.id)}>
                            <span className="min-w-0">
                              <span className={`block truncate font-semibold ${selectedDoc === doc.id ? 'text-brand' : ''}`}>{doc.relativePath.replace(/\.(md|markdown|mdown|mkd)$/i, '')}</span>
                              <span className="block truncate text-xs text-stone-500">{doc.relativePath}</span>
                            </span>
                            <span className={`shrink-0 text-xs ${selectedDoc === doc.id ? 'text-brand font-semibold' : 'text-stone-500'}`}><Trans>Markdown</Trans></span>
                          </button>
                        ))
                      )}
                    </div>
                  </section>

                  <aside className="panel-card p-5">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-stone-950"><Trans>Publishing</Trans></p>
                      <span className="status-chip status-chip-success"><Trans>{publishedDocuments.length} live</Trans></span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-[#5f6d68]">
                      <div className="rounded-lg bg-[#f4f8f6] p-3">
                        <p className="font-semibold text-stone-900">{publishedDocuments.length}</p>
                        <p className="mt-1"><Trans>Published</Trans></p>
                      </div>
                      <div className="rounded-lg bg-[#f4f8f6] p-3">
                        <p className="font-semibold text-stone-900">{unpublishedDocuments.length}</p>
                        <p className="mt-1"><Trans>Draft only</Trans></p>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <button
                        type="button"
                        className="toolbar-button toolbar-button-primary w-full justify-center gap-2"
                        disabled={!canEditContent || unpublishedDocuments.length === 0 || saving}
                        onClick={() => { void publishDocumentsByIds(unpublishedDocuments.map(doc => doc.id)) }}
                      >
                        <LinkIcon className="h-4 w-4" />
                        <Trans>Publish drafts</Trans>
                      </button>
                      <button
                        type="button"
                        className="toolbar-button w-full justify-center gap-2"
                        disabled={!canEditContent || publishedDocuments.length === 0 || saving}
                        onClick={() => { void publishDocumentsByIds(publishedDocuments.map(doc => doc.id)) }}
                      >
                        <LinkIcon className="h-4 w-4" />
                        <Trans>Republish live docs</Trans>
                      </button>
                      <button
                        type="button"
                        className="toolbar-button w-full justify-center gap-2 text-red-700 hover:text-red-800"
                        disabled={!canEditContent || publishedDocuments.length === 0 || saving}
                        onClick={() => { void unpublishDocumentsByIds(publishedDocuments.map(doc => doc.id)) }}
                      >
                        <LinkSlashIcon className="h-4 w-4" />
                        <Trans>Unpublish live docs</Trans>
                      </button>
                    </div>
                    <button
                      type="button"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-brand-dark"
                      onClick={() => {
                        setSettingsSection('general')
                        setSettingsOpen(true)
                      }}
                    >
                      <Cog6ToothIcon className="h-4 w-4" />
                      <Trans>Site settings</Trans>
                    </button>
                  </aside>

                </div>
              </div>
            </div>
          )}
        </section>
      </div>
      )}

      <div id="operation-log" className="col-span-full flex min-w-0 items-center justify-between bg-transparent px-2 sm:px-5 pb-1.5 pt-1 text-xs text-[#6b7773]">
        {(sidebarCollapsed || focusMode) && <SettingsButton onOpen={openPreferences} />}
        <span className="min-w-0 flex-1 truncate">{statusMessage || (openedPath ? t`Opened ${openedPath}.` : t`Select a document to edit.`)}</span>
        <span className="flex min-w-0 items-center gap-1 sm:shrink-0 sm:gap-3">
          {zoomTarget && (prefs.showZoom || temporary) && (
            <ZoomControls target={zoomTarget} value={zoom} onAdjust={delta => adjustZoom(zoomTarget, delta)}
              onOpen={openPreferences} />
          )}
          <span className="min-w-0 truncate">
            {reconciling ? (
              <span className="flex items-center gap-1.5 font-medium text-yellow-600"><span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" /><Trans>Syncing...</Trans></span>
            ) : wsStatus === 'connected' ? (
              <span className="flex items-center gap-1.5 font-medium text-green-600"><span className="w-2 h-2 rounded-full bg-green-500" /><Trans>Connected</Trans></span>
            ) : wsStatus === 'connecting' ? (
              <span className="flex items-center gap-1.5 font-medium text-yellow-600"><span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" /><Trans>Connecting...</Trans></span>
            ) : (
              <span className="flex items-center gap-1.5 font-medium text-red-500"><span className="w-2 h-2 rounded-full bg-red-500" />{hasPending ? t`Offline (${pendingCount} saved)` : t`Offline`}</span>
            )}
          </span>
          <AppVersion className="max-sm:hidden" />
        </span>
      </div>

      {activeSection === 'documents' && canEditContent && editorContextMenu && (
        <div
          role="menu"
          className="context-menu"
          style={{ left: editorContextMenu.x, top: editorContextMenu.y }}
        >
          <SelectionActions tools={tools} close={() => setEditorContextMenu(null)} />
          <button type="button" className="context-menu-button" onClick={() => { wrapSelection('**', '**', t`bold text`); setEditorContextMenu(null) }}><BoldIcon className="mr-2 h-3.5 w-3.5" /><Trans>Bold</Trans></button>
          <button type="button" className="context-menu-button" onClick={() => { wrapSelection('_', '_', t`italic text`); setEditorContextMenu(null) }}><ItalicIcon className="mr-2 h-3.5 w-3.5" /><Trans>Italic</Trans></button>
          <button type="button" className="context-menu-button" onClick={() => { wrapSelection('[', '](url)', t`link text`); setEditorContextMenu(null) }}><LinkIcon className="mr-2 h-3.5 w-3.5" /><Trans>Insert link</Trans></button>
          <button type="button" className="context-menu-button" onClick={() => { insertOrEditTable(); setEditorContextMenu(null) }}><TableCellsIcon className="mr-2 h-3.5 w-3.5" /><Trans>Insert table</Trans></button>
          <button type="button" className="context-menu-button" onClick={() => { addMarkdownTableRow(); setEditorContextMenu(null) }}><TableCellsIcon className="mr-2 h-3.5 w-3.5" /><Trans>Add table row below</Trans></button>
          <button type="button" className="context-menu-button" onClick={() => { insertAtCursor('\n$$\nE = mc^2\n$$\n'); setEditorContextMenu(null) }}><VariableIcon className="mr-2 h-3.5 w-3.5" /><Trans>Insert formula</Trans></button>
          <button type="button" className="context-menu-button" onClick={() => { insertAtCursor('\n```mermaid\nflowchart TD\n  A --> B\n```\n'); setEditorContextMenu(null) }}><ShareIcon className="mr-2 h-3.5 w-3.5" /><Trans>Insert Mermaid diagram</Trans></button>
        </div>
      )}
      {floatingTooltip && (
        <div className="floating-tooltip" style={{ left: floatingTooltip.x, top: floatingTooltip.y }}>
          {floatingTooltip.label}
        </div>
      )}
    </div>
  )
}

function CloudWorkspaceSwitcher({
  workspace,
  workspaces,
  activeWorkspaceId,
  newWorkspaceName,
  onNewWorkspaceNameChange,
  onCreateWorkspace,
  onSwitch,
  onOpenSettings,
}: {
  workspace: WorkspaceSummary | null
  workspaces: WorkspaceSummary[]
  activeWorkspaceId: string
  newWorkspaceName: string
  onNewWorkspaceNameChange: (value: string) => void
  onCreateWorkspace: () => void
  onSwitch: (id: string) => void
  onOpenSettings: () => void
}) {
  return (
    <Menu as="div" className="relative">
      <MenuButton
        type="button"
        className="flex w-full items-center gap-2 rounded-xl bg-white/75 px-2.5 py-2 text-left shadow-sm shadow-emerald-950/5 ring-1 ring-black/[0.04] transition hover:bg-white hover:ring-brand/20"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#eef7f4] text-sm font-semibold text-brand">
          {displayWorkspaceName(workspace).charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-stone-950">{displayWorkspaceName(workspace)}</span>
          <span className="block truncate text-xs text-[#6b7773]">
            {workspace ? t`${workspace.documentCount} documents` : t`Choose a cloud workspace`}
          </span>
        </span>
        <ChevronDownIcon className="h-4 w-4 shrink-0 text-zinc-400" />
      </MenuButton>

      <MenuItems className="absolute left-0 top-12 z-[100] w-[320px] overflow-hidden rounded-xl border border-black/[0.06] bg-[#fbfdfb] shadow-2xl shadow-stone-900/15">
        <div className="max-h-64 overflow-y-auto p-2">
          {workspaces.length === 0 ? (
            <p className="px-3 py-2 text-xs text-zinc-500"><Trans>No cloud workspaces yet.</Trans></p>
          ) : (
            workspaces.map(ws => (
              <MenuItem key={ws.id}>
                <Link
                  to={`/workspaces/${ws.id}`}
                  onClick={event => {
                    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
                    event.preventDefault()
                    onSwitch(ws.id)
                  }}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition data-[focus]:bg-[#e8f6f2] ${ws.id === activeWorkspaceId ? 'bg-[#e8f6f2] font-semibold text-brand' : 'text-zinc-700'}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-xs font-semibold text-zinc-500 ring-1 ring-black/[0.04]">
                    {displayWorkspaceName(ws).charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{displayWorkspaceName(ws)}</span>
                    <span className="block truncate text-xs font-normal text-zinc-500"><Trans>{ws.documentCount} documents</Trans></span>
                  </span>
                  {ws.id === activeWorkspaceId && <CheckIcon className="h-4 w-4 shrink-0 text-brand" />}
                </Link>
              </MenuItem>
            ))
          )}
        </div>
        <div className="border-t border-black/[0.06] p-2">
          <div className="flex gap-1.5">
            <input
              className="sync-input"
              value={newWorkspaceName}
              onChange={e => onNewWorkspaceNameChange(e.target.value)}
              placeholder={t`New cloud workspace`}
              onKeyDown={e => e.key === 'Enter' && onCreateWorkspace()}
            />
            <button className="sidebar-action gap-1" type="button" onClick={onCreateWorkspace}>
              <PlusIcon className="h-3.5 w-3.5" />
              <Trans>New</Trans>
            </button>
          </div>
        </div>
        <div className="border-t border-black/[0.06] p-2">
          <MenuItem>
            <button
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-zinc-700 transition data-[focus]:bg-[#e8f6f2] data-[focus]:text-brand disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              disabled={!workspace}
              onClick={onOpenSettings}
            >
              <Cog6ToothIcon className="h-4 w-4 shrink-0 text-zinc-500" />
              <span className="min-w-0 text-left">
                <span className="block truncate font-semibold"><Trans>Workspace settings</Trans></span>
                <span className="block truncate text-xs text-zinc-500"><Trans>Members, domains, publishing</Trans></span>
              </span>
            </button>
          </MenuItem>
        </div>
      </MenuItems>
    </Menu>
  )
}

function WorkspaceSettingsDialog({
  workspace,
  active,
  workspaceName,
  publishTitle,
  publicUrl,
  message,
  saving,
  trashItems,
  domains,
  boundDomains,
  verifiedDomains,
  newDomain,
  certDomainId,
  certChainPem,
  privateKeyPem,
  domainMessage,
  open,
  onChange,
  onClose,
  onNameChange,
  onTitleChange,
  onSave,
  onOpenDomains,
  onRestore,
  onDeleteForever,
  onEmpty,
  onNewDomainChange,
  onCertDomainChange,
  onCertChainChange,
  onPrivateKeyChange,
  onAddDomain,
  onVerifyDomain,
  onBindDomain,
  onUploadCertificate,
}: {
  workspace: WorkspaceSummary
  active: WorkspaceSettingsSection
  workspaceName: string
  publishTitle: string
  publicUrl: string
  message: string
  saving: boolean
  trashItems: TrashItem[]
  domains: DomainResponse[]
  boundDomains: DomainResponse[]
  verifiedDomains: DomainResponse[]
  newDomain: string
  certDomainId: string
  certChainPem: string
  privateKeyPem: string
  domainMessage: string
  open: boolean
  onChange: (section: WorkspaceSettingsSection) => void
  onClose: () => void
  onNameChange: (value: string) => void
  onTitleChange: (value: string) => void
  onSave: () => void
  onOpenDomains: () => void
  onRestore: (trashId: string) => void
  onDeleteForever: (trashId: string) => void
  onEmpty: () => void
  onNewDomainChange: (value: string) => void
  onCertDomainChange: (value: string) => void
  onCertChainChange: (value: string) => void
  onPrivateKeyChange: (value: string) => void
  onAddDomain: () => void
  onVerifyDomain: (id: string) => void
  onBindDomain: (domain: DomainResponse, bind: boolean) => void
  onUploadCertificate: () => void
}) {
  const items: Array<{ id: WorkspaceSettingsSection; label: string; description: string }> = [
    { id: 'general', label: t`General`, description: t`Name, publishing identity, and storage` },
    { id: 'site', label: t`Site & theme`, description: t`Theme, custom design, and footer` },
    { id: 'members', label: t`Members`, description: t`Team members and invitations` },
    { id: 'domains', label: t`Domains`, description: t`Custom domains and SSL` },
    { id: 'trash', label: t`Trash`, description: t`Restore or delete cloud documents` },
  ]
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-stone-950/35 px-5 py-6 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center px-5 py-6">
        <DialogPanel className="grid h-[min(760px,92vh)] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/70 bg-[#fbfdfb] shadow-2xl shadow-stone-900/25 md:grid-cols-[240px_minmax(0,1fr)]" aria-label={t`Cloud workspace settings`}>
          <aside className="border-r border-black/[0.04] bg-[#f7faf8] p-4">
            <div className="mb-5 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-semibold text-brand ring-1 ring-black/[0.04]">
                {displayWorkspaceName(workspace).charAt(0).toUpperCase()}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-zinc-950">{displayWorkspaceName(workspace)}</span>
                <span className="block truncate text-xs text-zinc-500"><Trans>Cloud workspace</Trans></span>
              </span>
            </div>
            <nav className="space-y-1">
              {items.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={`w-full rounded-lg px-3 py-2 text-left transition ${active === item.id ? 'bg-white font-semibold text-brand shadow-sm shadow-emerald-950/5 ring-1 ring-brand/10' : 'text-zinc-600 hover:bg-white/80 hover:text-zinc-950'}`}
                  onClick={() => onChange(item.id)}
                >
                  <span className="block text-sm">{item.label}</span>
                  <span className="block text-xs font-normal text-zinc-500">{item.description}</span>
                </button>
              ))}
            </nav>
          </aside>
          <main className="min-h-0 overflow-y-auto p-8">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold text-zinc-950">
                  {active === 'general' ? t`General` : active === 'site' ? t`Site & theme` : active === 'domains' ? t`Domains` : active === 'members' ? t`Members` : t`Trash`}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {active === 'general' ? t`Manage cloud workspace name, publishing title, and storage.` : active === 'site' ? t`Choose a theme, design your own, and set the site footer.` : active === 'domains' ? t`Bind custom domains and manage certificates.` : active === 'members' ? t`Manage team members, invitations, and access.` : t`Restore deleted documents or remove them permanently.`}
                </p>
              </div>
              <button className="subtle-button aspect-square px-0" type="button" title={t`Close`} onClick={onClose}><XMarkIcon className="h-4 w-4" /></button>
            </div>
            {active === 'general' && (
              <WorkspacePublishingPanel
                workspace={workspace}
                workspaceName={workspaceName}
                publishTitle={publishTitle}
                publicUrl={publicUrl}
                message={message}
                saving={saving}
                embedded
                onNameChange={onNameChange}
                onTitleChange={onTitleChange}
                onSave={onSave}
                onOpenDomains={onOpenDomains}
              />
            )}
            {active === 'site' && (
              <SiteThemePanel workspace={workspace} publicUrl={publicUrl} />
            )}
            {active === 'domains' && (
              <WorkspaceDomainsPanel
                workspace={workspace}
                domains={domains}
                boundDomains={boundDomains}
                verifiedDomains={verifiedDomains}
                newDomain={newDomain}
                certDomainId={certDomainId}
                certChainPem={certChainPem}
                privateKeyPem={privateKeyPem}
                message={domainMessage}
                embedded
                onNewDomainChange={onNewDomainChange}
                onCertDomainChange={onCertDomainChange}
                onCertChainChange={onCertChainChange}
                onPrivateKeyChange={onPrivateKeyChange}
                onAddDomain={onAddDomain}
                onVerifyDomain={onVerifyDomain}
                onBindDomain={onBindDomain}
                onUploadCertificate={onUploadCertificate}
              />
            )}
            {active === 'trash' && (
              <WorkspaceTrashPanel
                items={trashItems}
                embedded
                onRestore={onRestore}
                onDeleteForever={onDeleteForever}
                onEmpty={onEmpty}
              />
            )}
            {active === 'members' && (
              <MembersPanel workspace={workspace} onWorkspaceDeleted={onClose} />
            )}
          </main>
        </DialogPanel>
      </div>
    </Dialog>
  )
}

function MembersPanel({
  workspace,
  onWorkspaceDeleted,
}: {
  workspace: WorkspaceSummary
  onWorkspaceDeleted?: () => void
}) {
  const navigate = useNavigate()
  const confirm = useConfirm()
  const [members, setMembers] = useState<MemberInfo[]>([])
  const [pendingInvites, setPendingInvites] = useState<InviteListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('editor')
  const [inviteLink, setInviteLink] = useState<string | null>(null)
  const [inviteMessage, setInviteMessage] = useState('')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteConfirmName, setDeleteConfirmName] = useState('')
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false)
  const [actionMessage, setActionMessage] = useState('')
  const currentUsername = getStoredUsername()
  const isOwner = workspace.role === 'owner'
  const isAdminOrOwner = workspace.role === 'owner' || workspace.role === 'admin'

  const canAdmin = isAdminOrOwner

  useEffect(() => {
    setLoading(true)
    const tasks: Promise<unknown>[] = [
      api.listMembers(workspace.id).then(setMembers),
    ]
    if (canAdmin) {
      tasks.push(api.listInvites(workspace.id).then(setPendingInvites))
    }
    Promise.all(tasks).finally(() => setLoading(false))
  }, [workspace.id, canAdmin])

  async function handleInvite() {
    setInviteMessage('')
    try {
      const result: InviteResponse = await api.createInvite(workspace.id, {
        email: inviteEmail.trim() || undefined,
        role: inviteRole,
      })
      const link = `${window.location.origin}/invites/${result.inviteToken}`
      setInviteLink(link)
      setInviteEmail('')
      setInviteMessage(t`Invite created.`)
      if (canAdmin) {
        const invites = await api.listInvites(workspace.id)
        setPendingInvites(invites)
      }
    } catch (err) {
      setInviteMessage(displayError(err, t`Failed to create invite.`))
    }
  }

  async function handleRevoke(inviteId: string) {
    await api.revokeInvite(workspace.id, inviteId)
    setPendingInvites(invites => invites.filter(i => i.inviteId !== inviteId))
  }

  async function handleRoleChange(userId: string, role: string) {
    await api.updateMemberRole(workspace.id, userId, role)
    setMembers(ms => ms.map(m => m.userId === userId ? { ...m, role } : m))
  }

  async function handleRemove(userId: string) {
    const ok = await confirm(t`Remove this member from the workspace?`, { title: t`Remove member` })
    if (!ok) return
    await api.removeMember(workspace.id, userId)
    setMembers(ms => ms.filter(m => m.userId !== userId))
    setActionMessage(t`Member removed.`)
    setTimeout(() => setActionMessage(''), 3000)
  }

  async function handleLeave() {
    setShowLeaveConfirm(false)
    try {
      await api.leaveWorkspace(workspace.id)
      navigate('/workspaces', { replace: true })
    } catch (err) {
      setActionMessage(displayError(err, t`Failed to leave workspace.`))
      setTimeout(() => setActionMessage(''), 4000)
    }
  }

  async function handleDelete() {
    if (deleteConfirmName !== workspace.name) return
    setShowDeleteConfirm(false)
    try {
      await api.deleteWorkspace(workspace.id)
      navigate('/workspaces', { replace: true })
      onWorkspaceDeleted?.()
    } catch (err) {
      setActionMessage(displayError(err, t`Failed to delete workspace.`))
      setTimeout(() => setActionMessage(''), 4000)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Invite section */}
      <section>
        <p className="mb-3 text-sm font-semibold text-zinc-950"><Trans>Invite people</Trans></p>
        <div className="flex gap-2">
          <input
            className="sync-input flex-1"
            type="email"
            placeholder={t`Email (optional)`}
            value={inviteEmail}
            onChange={e => setInviteEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleInvite()}
          />
          <Menu as="div" className="relative">
            <MenuButton type="button" className="sidebar-action gap-1 capitalize">
              {roleLabel(inviteRole)}
              <ChevronDownIcon className="h-3.5 w-3.5" />
            </MenuButton>
            <MenuItems className="absolute right-0 top-9 z-20 w-36 overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-xl">
              {['editor', 'viewer', 'admin'].map(r => (
                <MenuItem key={r}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm capitalize transition hover:bg-[#e8f6f2] data-[focus]:bg-[#e8f6f2]"
                    onClick={() => setInviteRole(r)}
                  >
                    {inviteRole === r && <CheckIcon className="h-3.5 w-3.5 text-brand" />}
                    <span className={inviteRole === r ? 'text-brand font-semibold' : ''}>{roleLabel(r)}</span>
                  </button>
                </MenuItem>
              ))}
            </MenuItems>
          </Menu>
          <button type="button" className="sidebar-action bg-brand text-white hover:bg-brand/90" onClick={handleInvite}>
            <UserGroupIcon className="h-4 w-4" />
            <span className="ml-1"><Trans>Invite</Trans></span>
          </button>
        </div>
        {inviteMessage && (
          <p className="mt-2 text-xs text-zinc-500">{inviteMessage}</p>
        )}
        {inviteLink && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#eef7f4] px-3 py-2">
            <input
              className="min-w-0 flex-1 bg-transparent text-xs font-mono text-zinc-700 outline-none"
              readOnly
              value={inviteLink}
            />
            <button
              type="button"
              title={t`Copy link`}
              className="shrink-0 text-brand hover:text-brand/80"
              onClick={() => { navigator.clipboard.writeText(inviteLink); setInviteMessage(t`Link copied!`) }}
            >
              <ClipboardIcon className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Pending invites */}
      {canAdmin && pendingInvites.length > 0 && (
        <section>
          <p className="mb-3 text-sm font-semibold text-zinc-950"><Trans>Pending invites</Trans></p>
          <div className="space-y-1">
            {pendingInvites.map(invite => (
              <div key={invite.inviteId} className="flex items-center gap-3 rounded-lg bg-[#f7faf8] px-3 py-2 text-sm">
                <span className="min-w-0 flex-1 truncate text-zinc-600">{invite.email || <span className="text-zinc-400 italic"><Trans>no email</Trans></span>}</span>
                <span className="shrink-0 text-xs capitalize text-zinc-500">{roleLabel(invite.role)}</span>
                <span className="shrink-0 text-xs text-zinc-400">{new Date(invite.createdAt).toLocaleDateString(document.documentElement.lang || undefined)}</span>
                <button
                  type="button"
                  title={t`Revoke invite`}
                  className="shrink-0 text-zinc-400 hover:text-red-600"
                  onClick={() => handleRevoke(invite.inviteId)}
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Members list */}
      <section>
        <p className="mb-3 text-sm font-semibold text-zinc-950"><Trans>Members ({members.length})</Trans></p>
        <div className="space-y-1">
          {members.map(member => {
            const isMe = member.username === currentUsername
            const canEdit = isOwner || (workspace.role === 'admin' && member.role !== 'owner' && member.role !== 'admin')
            return (
              <div key={member.userId} className="flex items-center gap-3 rounded-lg bg-[#f7faf8] px-3 py-2 text-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-xs font-semibold text-zinc-700 ring-1 ring-black/[0.04]">
                  {member.username.charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-zinc-950">{member.username}{isMe && <span className="ml-1 text-xs font-normal text-zinc-400"><Trans>(you)</Trans></span>}</span>
                </span>
                {canEdit && !isMe ? (
                  <Menu as="div" className="relative shrink-0">
                    <MenuButton type="button" className="flex items-center gap-1 rounded-md px-2 py-1 text-xs capitalize text-zinc-600 hover:bg-white hover:ring-1 hover:ring-black/[0.06]">
                      {roleLabel(member.role)}
                      <ChevronDownIcon className="h-3 w-3" />
                    </MenuButton>
                    <MenuItems className="absolute right-0 top-8 z-20 w-32 overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-xl">
                      {['admin', 'editor', 'viewer'].map(r => (
                        <MenuItem key={r}>
                          <button
                            type="button"
                            className="flex w-full items-center gap-2 px-3 py-2 text-sm capitalize hover:bg-[#e8f6f2] data-[focus]:bg-[#e8f6f2]"
                            onClick={() => handleRoleChange(member.userId, r)}
                          >
                            {member.role === r && <CheckIcon className="h-3.5 w-3.5 text-brand" />}
                            <span className={member.role === r ? 'text-brand font-semibold' : ''}>{roleLabel(r)}</span>
                          </button>
                        </MenuItem>
                      ))}
                    </MenuItems>
                  </Menu>
                ) : (
                  <span className="shrink-0 text-xs capitalize text-zinc-500">{roleLabel(member.role)}</span>
                )}
                {canEdit && !isMe && (
                  <button
                    type="button"
                    title={t`Remove member`}
                    className="shrink-0 text-zinc-300 hover:text-red-600"
                    onClick={() => handleRemove(member.userId)}
                  >
                    <UserMinusIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {actionMessage && (
        <p className="text-xs text-zinc-500">{actionMessage}</p>
      )}

      {/* Danger zone */}
      <section className="rounded-xl border border-red-100 bg-red-50/40 p-5">
        <p className="mb-4 text-sm font-semibold text-red-700"><Trans>Danger zone</Trans></p>
        <div className="space-y-3">
          {!isOwner && (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-zinc-950"><Trans>Leave workspace</Trans></p>
                <p className="text-xs text-zinc-500"><Trans>You will lose access to all cloud documents.</Trans></p>
              </div>
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 transition hover:bg-red-100"
                onClick={() => setShowLeaveConfirm(true)}
              >
                <ArrowRightStartOnRectangleIcon className="h-4 w-4" />
                <Trans>Leave</Trans>
              </button>
            </div>
          )}
          {isOwner && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950"><Trans>Transfer ownership</Trans></p>
                  <p className="text-xs text-zinc-500"><Trans>Pass ownership to another admin member.</Trans></p>
                </div>
                <button
                  type="button"
                  title={t`Transfer ownership (select a member above)`}
                  className="flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700 transition hover:bg-zinc-100"
                  onClick={async () => {
                    const admins = members.filter(m => m.role === 'admin')
                    const firstAdmin = admins[0]
                    if (!firstAdmin) {
                      setActionMessage(t`Promote a member to admin first before transferring ownership.`)
                      setTimeout(() => setActionMessage(''), 4000)
                      return
                    }
                    const ok = await confirm(
                      t`Transfer ownership to ${firstAdmin.username}? You will become an admin.`,
                      { title: t`Transfer ownership` },
                    )
                    if (!ok) return
                    try {
                      await api.transferOwnership(workspace.id, firstAdmin.userId)
                      const updated = await api.listMembers(workspace.id)
                      setMembers(updated)
                      setActionMessage(t`Ownership transferred.`)
                      setTimeout(() => setActionMessage(''), 3000)
                    } catch (err) {
                      setActionMessage(displayError(err, t`Transfer failed.`))
                      setTimeout(() => setActionMessage(''), 4000)
                    }
                  }}
                >
                  <ArrowPathIcon className="h-4 w-4" />
                  <Trans>Transfer</Trans>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950"><Trans>Delete workspace</Trans></p>
                  <p className="text-xs text-zinc-500"><Trans>Permanently remove this workspace and all documents.</Trans></p>
                </div>
                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 transition hover:bg-red-100"
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  <ExclamationTriangleIcon className="h-4 w-4" />
                  <Trans>Delete</Trans>
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Leave confirm dialog */}
      <Dialog open={showLeaveConfirm} onClose={() => setShowLeaveConfirm(false)} className="relative z-[60]">
        <div className="fixed inset-0 bg-stone-950/40" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
              <ArrowRightStartOnRectangleIcon className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-zinc-950"><Trans>Leave workspace?</Trans></h3>
            <p className="mb-6 text-sm text-zinc-500">
              <Trans>You will lose access to all cloud documents. Your local files are unaffected.</Trans>
            </p>
            <div className="flex gap-3">
              <button type="button" className="flex-1 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50" onClick={() => setShowLeaveConfirm(false)}><Trans>Cancel</Trans></button>
              <button type="button" className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700" onClick={handleLeave}><Trans>Leave</Trans></button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} className="relative z-[60]">
        <div className="fixed inset-0 bg-stone-950/40" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-zinc-950"><Trans>Delete workspace?</Trans></h3>
            <p className="mb-4 text-sm text-zinc-500">
              <Trans>This will permanently delete <strong>{workspace.name}</strong> and all its documents. This cannot be undone.</Trans>
            </p>
            <p className="mb-2 text-xs font-semibold text-zinc-700"><Trans>Type the workspace name to confirm:</Trans></p>
            <input
              className="sync-input mb-4"
              placeholder={workspace.name}
              value={deleteConfirmName}
              onChange={e => setDeleteConfirmName(e.target.value)}
            />
            <div className="flex gap-3">
              <button type="button" className="flex-1 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50" onClick={() => { setShowDeleteConfirm(false); setDeleteConfirmName('') }}><Trans>Cancel</Trans></button>
              <button
                type="button"
                disabled={deleteConfirmName !== workspace.name}
                className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-40"
                onClick={handleDelete}
              >
                <Trans>Delete</Trans>
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  )
}

function WorkspaceTrashPanel({
  items,
  embedded = false,
  onRestore,
  onDeleteForever,
  onEmpty,
}: {
  items: TrashItem[]
  embedded?: boolean
  onRestore: (trashId: string) => void
  onDeleteForever: (trashId: string) => void
  onEmpty: () => void
}) {
  return (
    <section className={embedded ? "w-full" : "mx-auto mt-8 w-full max-w-5xl rounded-[32px] bg-white/85 p-8 shadow-sm shadow-emerald-950/5 ring-1 ring-black/[0.04] dark:bg-zinc-900/85"}>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand"><Trans>Trash</Trans></p>
          <h1 className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-white"><Trans>Deleted documents</Trans></h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            <Trans>Restore cloud workspace documents or permanently remove them from trash.</Trans>
          </p>
        </div>
        {items.length > 0 && (
          <button className="workspace-card-link text-red-700 hover:text-red-800" type="button" title={t`Empty trash`} onClick={onEmpty}>
            <TrashIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-8 grid gap-3">
        {items.length === 0 ? (
          <div className="rounded-3xl bg-[#f7faf8] p-8 text-center text-sm text-zinc-500"><Trans>Trash is empty.</Trans></div>
        ) : (
          items.map(item => (
            <article key={item.id} className="rounded-3xl bg-[#f7faf8] p-5 ring-1 ring-black/[0.04]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold text-zinc-950">{item.relativePath}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{item.title || t`Untitled document`}</p>
                  <p className="mt-2 text-xs text-zinc-400"><Trans>Deleted {formatDateTime(item.deletedAt)} / Expires {formatDateTime(item.expiresAt)}</Trans></p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="workspace-card-link" type="button" title={t`Restore`} onClick={() => onRestore(item.id)}>
                    <ArrowUturnLeftIcon className="h-4 w-4" />
                  </button>
                  <button className="workspace-card-link text-red-700 hover:text-red-800" type="button" title={t`Delete forever`} onClick={() => onDeleteForever(item.id)}>
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

function WorkspacePublishingPanel({
  workspace,
  workspaceName,
  publishTitle,
  publicUrl,
  message,
  saving,
  embedded = false,
  onNameChange,
  onTitleChange,
  onSave,
  onOpenDomains,
}: {
  workspace: WorkspaceSummary
  workspaceName: string
  publishTitle: string
  publicUrl: string
  message: string
  saving: boolean
  embedded?: boolean
  onNameChange: (value: string) => void
  onTitleChange: (value: string) => void
  onSave: () => void
  onOpenDomains: () => void
}) {
  const usedPct = Math.min(100, (workspace.storageUsedBytes / Math.max(1, workspace.storageBudgetBytes)) * 100)
  return (
    <section className={embedded ? "w-full" : "mx-auto mt-8 w-full max-w-5xl rounded-[32px] bg-white/85 p-8 shadow-sm shadow-emerald-950/5 ring-1 ring-black/[0.04] dark:bg-zinc-900/85"}>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand"><Trans>Publishing</Trans></p>
          <h1 className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-white"><Trans>Workspace identity</Trans></h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            <Trans>Keep the publish name and workspace name here. The workspace slug and storage limit are assigned by the service.</Trans>
          </p>
        </div>
        <a className="rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand" href={publicUrl} target="_blank" rel="noreferrer">
          {publicUrl}
        </a>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <WorkspaceField label={t`Workspace name`} value={workspaceName} onChange={onNameChange} />
        <WorkspaceField label={t`Publish title`} value={publishTitle} onChange={onTitleChange} />
        <ReadOnlyField label={t`Workspace slug`} value={workspace.slug} />
        <ReadOnlyField label={t`Vault space`} value={`${formatBytes(workspace.storageBudgetBytes)} allocated`} />
      </div>

      <div className="mt-7 rounded-3xl bg-[#f7faf8] p-5">
        <div className="mb-2 flex justify-between text-sm text-zinc-500">
          <span><Trans>Storage used</Trans></span>
          <span>{formatBytes(workspace.storageUsedBytes)} / {formatBytes(workspace.storageBudgetBytes)}</span>
        </div>
        <div className="h-2 rounded-full bg-white">
          <div className="h-2 rounded-full bg-brand" style={{ width: `${usedPct}%` }} />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <button className="workspace-card-link" type="button" onClick={onOpenDomains}><Trans>Manage custom domains</Trans></button>
        <div className="flex items-center gap-3">
          {message && <p className="text-sm font-semibold text-brand">{message}</p>}
          <button className="h-10 rounded-xl bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50" onClick={onSave} disabled={saving}>
            {saving ? t`Saving...` : t`Save`}
          </button>
        </div>
      </div>
    </section>
  )
}

function WorkspaceDomainsPanel({
  workspace,
  domains,
  boundDomains,
  verifiedDomains,
  newDomain,
  certDomainId,
  certChainPem,
  privateKeyPem,
  message,
  embedded = false,
  onNewDomainChange,
  onCertDomainChange,
  onCertChainChange,
  onPrivateKeyChange,
  onAddDomain,
  onVerifyDomain,
  onBindDomain,
  onUploadCertificate,
}: {
  workspace: WorkspaceSummary
  domains: DomainResponse[]
  boundDomains: DomainResponse[]
  verifiedDomains: DomainResponse[]
  newDomain: string
  certDomainId: string
  certChainPem: string
  privateKeyPem: string
  message: string
  embedded?: boolean
  onNewDomainChange: (value: string) => void
  onCertDomainChange: (value: string) => void
  onCertChainChange: (value: string) => void
  onPrivateKeyChange: (value: string) => void
  onAddDomain: () => void
  onVerifyDomain: (id: string) => void
  onBindDomain: (domain: DomainResponse, bind: boolean) => void
  onUploadCertificate: () => void
}) {
  return (
    <div className={embedded ? "w-full pb-2" : "mx-auto mt-8 w-full max-w-6xl overflow-y-auto pb-8"}>
      <section className="rounded-[32px] bg-white/85 p-8 shadow-sm shadow-emerald-950/5 ring-1 ring-black/[0.04] dark:bg-zinc-900/85">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand"><Trans>Custom domains</Trans></p>
            <h1 className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-white">{displayWorkspaceName(workspace)} domains</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              <Trans>Add domains, verify DNS ownership, bind them to this workspace, and manage SSL certificates from one place.</Trans>
            </p>
          </div>
          <div className="rounded-2xl bg-[#f7faf8] px-4 py-3 text-sm">
            <span className="font-semibold text-zinc-950">{boundDomains.length}</span>
            <span className="ml-1 text-zinc-500"><Trans>bound</Trans></span>
          </div>
        </div>

        <div className="mt-8 flex gap-2 rounded-2xl bg-[#f7faf8] p-1 ring-1 ring-black/[0.04]">
          <input
            value={newDomain}
            onChange={e => onNewDomainChange(e.target.value)}
            placeholder={t`docs.example.com`}
            className="h-11 flex-1 border-0 bg-transparent px-3 text-sm outline-none placeholder:text-zinc-400"
            onKeyDown={e => e.key === 'Enter' && onAddDomain()}
          />
          <button onClick={onAddDomain} className="h-11 rounded-xl bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-dark" title={t`Add domain`}>
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-4">
          {domains.length === 0 ? (
            <div className="rounded-3xl bg-[#f7faf8] p-8 text-center text-sm text-zinc-500"><Trans>No domains yet.</Trans></div>
          ) : (
            domains.map(domain => (
              <DomainRow
                key={domain.id}
                domain={domain}
                isBound={domain.workspaceId === workspace.id}
                onVerify={() => onVerifyDomain(domain.id)}
                onBind={() => onBindDomain(domain, true)}
                onUnbind={() => onBindDomain(domain, false)}
              />
            ))
          )}
        </div>
      </section>

      <section className="mt-5 rounded-[32px] bg-white/85 p-8 shadow-sm shadow-emerald-950/5 ring-1 ring-black/[0.04] dark:bg-zinc-900/85">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand"><Trans>SSL</Trans></p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-950 dark:text-white"><Trans>Certificate management</Trans></h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              <Trans>Upload a PEM certificate for a verified domain. The private key is stored as a hash in the current backend model.</Trans>
            </p>
          </div>
          {message && <p className="rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">{message}</p>}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400"><Trans>Verified domain</Trans></span>
              <select
                value={certDomainId}
                onChange={e => onCertDomainChange(e.target.value)}
                className="mt-2 h-12 w-full rounded-2xl border-0 bg-[#f7faf8] px-4 text-sm outline-none ring-1 ring-black/[0.04]"
              >
                <option value=""><Trans>Select a domain</Trans></option>
                {verifiedDomains.map(domain => (
                  <option key={domain.id} value={domain.id}>{domain.domain}</option>
                ))}
              </select>
            </label>
            <button
              className="mt-4 h-11 w-full rounded-xl bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
              onClick={onUploadCertificate}
              disabled={!certDomainId || !certChainPem.trim() || !privateKeyPem.trim()}
            >
              <ArrowUpTrayIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <textarea
              value={certChainPem}
              onChange={e => onCertChainChange(e.target.value)}
              placeholder={t`-----BEGIN CERTIFICATE-----`}
              className="min-h-44 rounded-2xl border-0 bg-[#f7faf8] p-4 font-mono text-xs outline-none ring-1 ring-black/[0.04]"
            />
            <textarea
              value={privateKeyPem}
              onChange={e => onPrivateKeyChange(e.target.value)}
              placeholder={t`-----BEGIN PRIVATE KEY-----`}
              className="min-h-44 rounded-2xl border-0 bg-[#f7faf8] p-4 font-mono text-xs outline-none ring-1 ring-black/[0.04]"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function DomainRow({
  domain,
  isBound,
  onVerify,
  onBind,
  onUnbind,
}: {
  domain: DomainResponse
  isBound: boolean
  onVerify: () => void
  onBind: () => void
  onUnbind: () => void
}) {
  const verified = domain.status === 'verified'
  return (
    <article className="rounded-3xl bg-[#f7faf8] p-5 ring-1 ring-black/[0.04]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-950">{domain.domain}</h3>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <Status label={verified ? t`DNS verified` : t`DNS pending`} tone={verified ? 'success' : 'pending'} />
            <Status label={isBound ? t`Bound here` : domain.workspaceName ? t`Bound to ${domain.workspaceName}` : t`Unbound`} tone={isBound ? 'success' : 'neutral'} />
            <Status label={domain.sslStatus ? t`SSL ${statusLabel(domain.sslStatus)}` : t`SSL not configured`} tone={domain.sslStatus ? 'success' : 'neutral'} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {!verified && <button className="workspace-card-link" title={t`Verify DNS`} onClick={onVerify}><CheckCircleIcon className="h-4 w-4" /></button>}
          {isBound ? (
            <button className="workspace-card-link" title={t`Unbind`} onClick={onUnbind}><LinkSlashIcon className="h-4 w-4" /></button>
          ) : (
            <button className="workspace-card-link" title={t`Bind here`} onClick={onBind}><LinkIcon className="h-4 w-4" /></button>
          )}
        </div>
      </div>
      {!verified && (
        <div className="mt-4 rounded-2xl bg-white p-4 text-xs text-zinc-500">
          <Trans>Add TXT record <code className="rounded bg-[#eef3f1] px-1.5 py-1 font-mono text-zinc-800">{domain.dnsTxtRecord}</code>, then verify DNS.</Trans>
        </div>
      )}
      {domain.sslExpiresAt && <p className="mt-3 text-xs text-zinc-500"><Trans>SSL expires at {domain.sslExpiresAt}</Trans></p>}
    </article>
  )
}

function WorkspaceField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">{label}</span>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        className="mt-2 h-12 w-full rounded-2xl border-0 bg-[#f7faf8] px-4 text-sm text-zinc-950 outline-none ring-1 ring-black/[0.04] focus:ring-2 focus:ring-brand/30 dark:bg-zinc-950 dark:text-white"
      />
    </label>
  )
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">{label}</span>
      <div className="mt-2 flex h-12 items-center rounded-2xl bg-[#f7faf8] px-4 text-sm font-semibold text-zinc-600 ring-1 ring-black/[0.04] dark:bg-zinc-950 dark:text-zinc-300">
        {value}
      </div>
    </div>
  )
}

function Status({ label, tone }: { label: string; tone: 'success' | 'pending' | 'neutral' }) {
  const classes = tone === 'success'
    ? 'bg-brand/10 text-brand'
    : tone === 'pending'
      ? 'bg-amber-100 text-amber-800'
      : 'bg-white text-zinc-500'
  return <span className={`rounded-full px-2.5 py-1 font-semibold ${classes}`}>{label}</span>
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`
}

function formatDateTime(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value || t`Unknown`
  return date.toLocaleString(document.documentElement.lang || undefined)
}

function EditorToolbarButton({ title, disabled = false, onClick, tooltipProps, children }: { title: string; disabled?: boolean; onClick: () => void; tooltipProps?: React.HTMLAttributes<HTMLButtonElement>; children: React.ReactNode }) {
  return (
    <button className="editor-tool" type="button" aria-label={title} aria-disabled={disabled} {...tooltipProps} onClick={() => { if (!disabled) onClick() }}>
      {children}
    </button>
  )
}

function WebPublishSection({
  publishState,
  isPublished,
  hasUnpublishedChanges,
  publishedUrl,
  canEdit,
  saving,
  onPublish,
  onUnpublish,
}: {
  publishState: PublishStatusResponse | null
  isPublished: boolean
  hasUnpublishedChanges: boolean
  publishedUrl: string
  canEdit: boolean
  saving: boolean
  onPublish: () => Promise<void>
  onUnpublish: () => Promise<void>
}) {
  return (
    <section className="document-info-section">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-stone-950"><Trans>Publish</Trans></p>
        <span className={`status-chip ${isPublished ? (hasUnpublishedChanges ? 'status-chip-warning' : 'status-chip-success') : 'status-chip-neutral'}`}>
          {isPublished ? (hasUnpublishedChanges ? t`Changed` : t`Published`) : t`Not published`}
        </span>
      </div>
      {publishState?.publishedAt && (
        <p className="mt-2 text-xs text-stone-500"><Trans>Published {new Date(publishState.publishedAt).toLocaleString(document.documentElement.lang || undefined)}</Trans></p>
      )}
      {hasUnpublishedChanges && (
        <p className="mt-2 text-xs text-amber-700"><Trans>The public snapshot is behind the current document.</Trans></p>
      )}
      {isPublished && (
        <a className="mt-3 block truncate text-xs font-semibold text-teal-700" href={publishedUrl} target="_blank" rel="noreferrer">
          <Trans>View public page</Trans>
        </a>
      )}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          className={`sidebar-action ${hasUnpublishedChanges ? 'bg-amber-500 text-white hover:bg-amber-600 hover:text-white' : ''}`}
          type="button"
          title={hasUnpublishedChanges ? t`Republish` : t`Publish`}
          disabled={!canEdit || saving}
          onClick={() => { void onPublish() }}
        >
          <LinkIcon className="h-4 w-4" />
        </button>
        <button
          className="sidebar-action hover:text-red-700"
          type="button"
          title={t`Unpublish`}
          disabled={!canEdit || saving || !isPublished}
          onClick={() => { void onUnpublish() }}
        >
          <LinkSlashIcon className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-3 text-xs text-stone-500"><Trans>Publishing uses a server snapshot; frontmatter status is treated as user metadata.</Trans></p>
    </section>
  )
}

function WebOutlineSection({ content }: { content: string }) {
  const headings = content.split('\n').flatMap((line, index) => {
    const match = line.match(/^(#{1,6})\s+(.+)$/)
    return match ? [{ level: match[1]!.length, title: match[2]!.trim(), line: index }] : []
  })

  return (
    <section className="document-info-section">
      <p className="text-sm font-semibold text-stone-950"><Trans>Outline</Trans></p>
      {headings.length === 0 ? (
        <p className="mt-2 text-xs text-stone-500"><Trans>No headings found.</Trans></p>
      ) : (
        <div className="mt-2 space-y-1">
          {headings.map((h, i) => (
            <button key={i} type="button" className="tree-button" style={{ paddingLeft: `${h.level * 0.5}rem` }}>
              {h.title}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

function WebLinksSection({ content }: { content: string }) {
  const links: Array<{ target: string; line: number }> = []
  content.split('\n').forEach((line, index) => {
    for (const match of line.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      links.push({ target: match[1]!, line: index })
    }
    for (const match of line.matchAll(/\[\[([^\]]+)\]\]/g)) {
      links.push({ target: match[1]!, line: index })
    }
  })

  return (
    <section className="document-info-section">
      <p className="text-sm font-semibold text-stone-950"><Trans>Outgoing links</Trans></p>
      <div className="mt-2 space-y-1">
        {links.length === 0 ? (
          <p className="text-xs text-stone-500"><Trans>No outgoing links.</Trans></p>
        ) : (
          links.map((l, i) => (
            <div key={i} className="rounded-md border border-stone-200 px-2 py-1.5 text-xs">
              <span className="font-semibold text-stone-800">{l.target}</span>
              <span className="ml-2 text-stone-500">line {l.line + 1}</span>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

// -- Folder tree for web dashboard sidebar --

interface WebTreeNode {
  name: string
  path: string
  // A `board` node is a `<name>.board` document unified with its sibling `<name>/`
  // folder (the folder's card files become the board node's children) — mirrors the
  // desktop sidebar, where a board shows as one expandable row with a kanban icon.
  kind: 'folder' | 'document' | 'board' | 'pdf'
  folder?: FolderListItem
  doc?: DocumentListItem
  /** For `pdf` nodes: the blob's vault-relative path (opened via the blob store). */
  blobPath?: string
  children: WebTreeNode[]
}

function buildDocTree(folders: FolderListItem[], documents: DocumentListItem[], pdfBlobs: BlobManifestEntry[] = []): WebTreeNode[] {
  const root: WebTreeNode[] = []
  const folderMap = new Map<string, WebTreeNode>()

  const ensureFolder = (folderPath: string, folder?: FolderListItem): WebTreeNode => {
    if (folderMap.has(folderPath)) {
      const existing = folderMap.get(folderPath)!
      if (folder) existing.folder = folder
      return existing
    }
    const parts = folderPath.split('/')
    const name = parts[parts.length - 1]!
    const node: WebTreeNode = { name, path: folderPath, kind: 'folder', folder, children: [] }
    folderMap.set(folderPath, node)
    if (parts.length > 1) {
      const parent = ensureFolder(parts.slice(0, -1).join('/'))
      parent.children.push(node)
    } else {
      root.push(node)
    }
    return node
  }

  for (const folder of folders) {
    ensureFolder(folder.relativePath, folder)
  }

  for (const doc of documents) {
    const parts = doc.relativePath.split('/')
    const fileName = parts[parts.length - 1]!
    const leaf: WebTreeNode = { name: fileName, path: doc.relativePath, kind: 'document', doc, children: [] }
    if (parts.length > 1) {
      const parent = ensureFolder(parts.slice(0, -1).join('/'))
      parent.children.push(leaf)
    } else {
      root.push(leaf)
    }
  }

  // Binary documents (PDF) — first-class tree leaves from the blob store. They
  // open via the path-keyed blob channel, not a documents-table id.
  for (const blob of pdfBlobs) {
    const parts = blob.relativePath.split('/')
    const fileName = parts[parts.length - 1]!
    const leaf: WebTreeNode = { name: fileName, path: blob.relativePath, kind: 'pdf', blobPath: blob.relativePath, children: [] }
    if (parts.length > 1) {
      const parent = ensureFolder(parts.slice(0, -1).join('/'))
      parent.children.push(leaf)
    } else {
      root.push(leaf)
    }
  }

  // Unify a `<name>.board` file with its sibling `<name>/` folder into a single
  // expandable board node — the board is the surviving row and the folder's card
  // files become its children. Mirrors the desktop sidebar's groupBoardsWithFolders
  // (src/components/sidebar/Sidebar.tsx) so the two ends look the same.
  const mergeBoards = (nodes: WebTreeNode[]): WebTreeNode[] => {
    const boardBases = new Set<string>()
    for (const n of nodes) {
      if (n.kind === 'document' && isBoardPath(n.name)) {
        boardBases.add(n.name.replace(/\.board$/i, ''))
      }
    }
    const folderByName = new Map<string, WebTreeNode>()
    for (const n of nodes) if (n.kind === 'folder') folderByName.set(n.name, n)
    const out: WebTreeNode[] = []
    for (const n of nodes) {
      if (n.kind === 'folder' && boardBases.has(n.name)) continue // absorbed into its board
      if (n.kind === 'document' && isBoardPath(n.name)) {
        const folder = folderByName.get(n.name.replace(/\.board$/i, ''))
        out.push({ ...n, kind: 'board', children: folder ? [...n.children, ...folder.children] : [...n.children] })
      } else {
        out.push(n)
      }
    }
    for (const n of out) if (n.kind === 'folder' || n.kind === 'board') n.children = mergeBoards(n.children)
    return out
  }

  // Folders and boards (containers) sort before plain documents, then alphabetically.
  const sortRank = (kind: WebTreeNode['kind']) => (kind === 'document' || kind === 'pdf' ? 1 : 0)
  const sortNodes = (nodes: WebTreeNode[]) => {
    nodes.sort((a, b) => {
      const ra = sortRank(a.kind)
      const rb = sortRank(b.kind)
      if (ra !== rb) return ra - rb
      return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
    })
    for (const n of nodes) if (n.kind === 'folder' || n.kind === 'board') sortNodes(n.children)
  }
  const merged = mergeBoards(root)
  sortNodes(merged)
  return merged
}

function allFolderPaths(nodes: WebTreeNode[]): Set<string> {
  const paths = new Set<string>()
  const walk = (list: WebTreeNode[]) => {
    for (const n of list) {
      // Folders and boards-with-children are the expandable rows.
      if (n.kind === 'folder' || (n.kind === 'board' && n.children.length > 0)) {
        paths.add(n.path)
        walk(n.children)
      }
    }
  }
  walk(nodes)
  return paths
}

function readFavorites(workspaceId?: string): DocumentListItem[] {
  const key = `web-favorites:${workspaceId || 'global'}`
  const ids: string[] = JSON.parse(localStorage.getItem(key) || '[]')
  return ids.map(id => ({ id, relativePath: id, title: '', isPublished: false, contentHash: '', updatedClock: 0, versionId: null }))
}

function toggleFavoriteDoc(docId: string, workspaceId?: string) {
  const key = `web-favorites:${workspaceId || 'global'}`
  const ids: string[] = JSON.parse(localStorage.getItem(key) || '[]')
  const next = ids.includes(docId) ? ids.filter(i => i !== docId) : [docId, ...ids]
  localStorage.setItem(key, JSON.stringify(next))
}

function WebDocExplorer({
  workspaceId,
  folders,
  documents,
  pdfBlobs,
  selectedDoc,
  selectedBlob,
  onOpen,
  onOpenBlob,
  onDelete,
  onPublish,
  onUnpublish,
  onDocumentsChange,
  onFoldersChange,
  trashItems,
  onRestoreTrash,
  onDeleteTrash,
  onEmptyTrash,
  query,
  setQuery,
  expanded,
  setExpanded,
  favoriteVersion,
  setFavoriteVersion,
  treeContextMenu,
  setTreeContextMenu,
  onRename,
  onRequestCreate,
  readOnly,
}: {
  workspaceId: string | undefined
  folders: FolderListItem[]
  documents: DocumentListItem[]
  pdfBlobs: BlobManifestEntry[]
  selectedDoc: string | null
  selectedBlob: string | null
  onOpen: (docId: string) => void
  onOpenBlob: (relativePath: string) => void
  onDelete: (docId: string) => void
  onPublish: (docId: string) => Promise<void> | void
  onUnpublish: (docId: string) => Promise<void> | void
  onDocumentsChange: (docs: DocumentListItem[]) => void
  onFoldersChange: (folders: FolderListItem[]) => void
  onRename: (doc: DocumentListItem, to: string) => Promise<void>
  onRequestCreate: (baseDir: string) => void
  readOnly: boolean
  trashItems: TrashItem[]
  onRestoreTrash: (id: string) => void
  onDeleteTrash: (id: string) => void
  onEmptyTrash: () => void
  query: string
  setQuery: (q: string) => void
  expanded: Set<string>
  setExpanded: React.Dispatch<React.SetStateAction<Set<string>>>
  favoriteVersion: number
  setFavoriteVersion: React.Dispatch<React.SetStateAction<number>>
  treeContextMenu: { node: WebTreeNode; x: number; y: number } | null
  setTreeContextMenu: (c: { node: WebTreeNode; x: number; y: number } | null) => void
}) {
  const prompt = usePrompt()
  const confirmDialog = useConfirm()
  const tree = useMemo(() => buildDocTree(folders, documents, pdfBlobs), [folders, documents, pdfBlobs])
  const folderPaths = useMemo(() => allFolderPaths(tree), [tree])
  const allExpanded = folderPaths.size > 0 && folderPaths.size === expanded.size

  const toggleExpandCollapse = useCallback(() => {
    if (allExpanded) {
      setExpanded(new Set<string>())
    } else {
      setExpanded(new Set(folderPaths))
    }
  }, [allExpanded, folderPaths, setExpanded])

  const handleToggle = useCallback((path: string) => {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }, [setExpanded])

  const favorites = useMemo(() => {
    const favIds = new Set(readFavorites(workspaceId).map(d => d.id))
    return documents.filter(d => favIds.has(d.id))
  }, [documents, workspaceId, favoriteVersion])

  const filteredResults = useMemo(() => {
    if (!query) return null
    return documents
      .filter(d => `${d.relativePath} ${d.title}`.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 30)
  }, [documents, query])

  const handleCreateFolder = async (parentPath = '') => {
    if (!workspaceId) return
    if (readOnly) return
    const name = await prompt(t`New folder name:`)
    if (!name?.trim()) return
    const relativePath = parentPath ? `${parentPath}/${name.trim()}` : name.trim()
    await api.createFolder(workspaceId, relativePath)
    const folderList = await api.listFolders(workspaceId)
    onFoldersChange(folderList)
    setExpanded(new Set(expanded).add(relativePath))
  }

  const handleDeleteFolder = async (folderPath: string) => {
    if (!workspaceId) return
    if (readOnly) return
    const confirmed = await confirmDialog(t`Delete folder "${folderPath}" and all its contents?`, { title: t`Delete folder`, destructive: true })
    if (!confirmed) return
    try {
      const children = documents.filter(d => d.relativePath.startsWith(folderPath + '/'))
      for (const child of children) {
        await api.deleteDocument(workspaceId, child.id)
      }
      const folder = folders.find(f => f.relativePath === folderPath)
      if (folder) await api.deleteFolder(workspaceId, folder.id)
      for (const childFolder of folders.filter(f => f.relativePath.startsWith(folderPath + '/'))) {
        await api.deleteFolder(workspaceId, childFolder.id).catch(() => undefined)
      }
      const folderList = await api.listFolders(workspaceId)
      const docs = await api.listDocuments(workspaceId)
      onFoldersChange(folderList)
      onDocumentsChange(docs)
    } catch (err) {
      alert(displayError(err))
    }
  }

  const handleRenameDoc = async (doc: DocumentListItem) => {
    setTreeContextMenu(null)
    if (!workspaceId || readOnly) return
    const stem = doc.relativePath.replace(/\.(?:md|markdown|mdown|mkd)$/i, '')
    const value = (await prompt(t`Rename to:`, stem))?.trim()
    if (!value) return
    const to = keepNoteExtension(doc.relativePath, value)
    if (to !== doc.relativePath) await onRename(doc, to)
  }

  return (
    <div className="px-3 pb-4">
      <input
        className="sync-input"
        placeholder={t`Search files...`}
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      {filteredResults ? (
        <div className="mt-3 space-y-1">
          {filteredResults.length === 0 ? (
            <p className="text-xs text-stone-500"><Trans>No matches.</Trans></p>
          ) : (
            filteredResults.map(doc => (
              <button key={doc.id} type="button" className="command-row" onClick={() => onOpen(doc.id)}>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{doc.relativePath.replace(/\.(md|markdown|mdown|mkd)$/i, '')}</span>
                  <span className="block truncate text-xs text-stone-500">{doc.relativePath}</span>
                </span>
              </button>
            ))
          )}
        </div>
      ) : (
        <>
          {favorites.length > 0 && (
            <>
              <div className="mb-2 mt-4 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase text-stone-500"><Trans>Favorites</Trans></p>
                <button
                  className="subtle-button aspect-square px-0"
                  type="button"
                  title={t`Toggle favorite`}
                  disabled={!selectedDoc}
                  onClick={() => {
                    if (selectedDoc) {
                      toggleFavoriteDoc(selectedDoc, workspaceId)
                      setFavoriteVersion(v => v + 1)
                    }
                  }}
                >
                  <StarIcon className="h-4 w-4" />
                </button>
              </div>
              <div id="favorite-list" className="space-y-1">
                {favorites.map(doc => (
                  <button key={doc.id} type="button" className="tree-button text-xs" onClick={() => onOpen(doc.id)}>
                    <span className="text-stone-500"><Trans>Favorite</Trans></span>
                    <span className="truncate font-semibold">{doc.relativePath.replace(/\.(md|markdown|mdown|mkd)$/i, '')}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          <nav className="mt-2" aria-label={t`Workspace files`}>
            <div className="mb-1 flex items-center justify-end gap-0.5">
              <button
                className="subtle-button aspect-square px-0"
                type="button"
                title={t`New folder`}
                disabled={readOnly}
                onClick={() => handleCreateFolder()}
              >
                <FolderPlusIcon className="h-3.5 w-3.5" />
              </button>
              <button
                className="subtle-button aspect-square px-0"
                type="button"
                title={allExpanded ? t`Collapse all` : t`Expand all`}
                onClick={toggleExpandCollapse}
                disabled={folderPaths.size === 0}
              >
                {allExpanded
                  ? <ArrowsPointingInIcon className="h-3.5 w-3.5" />
                  : <ArrowsPointingOutIcon className="h-3.5 w-3.5" />}
              </button>
            </div>
            {tree.length === 0 ? (
              <p className="rounded-md border border-dashed border-stone-300 p-3 text-sm text-stone-500">
                <Trans>No documents yet.</Trans>
              </p>
            ) : (
              <ul className="space-y-1">
                {tree.map(node => (
                  <WebTreeNodeRow
                    key={node.path}
                    node={node}
                    depth={0}
                    expanded={expanded}
                    selectedDoc={selectedDoc}
                    selectedBlob={selectedBlob}
                    onToggle={handleToggle}
                    onOpen={onOpen}
                    onOpenBlob={onOpenBlob}
                    onContextMenu={(n, x, y) => setTreeContextMenu({ node: n, x, y })}
                  />
                ))}
              </ul>
            )}
          </nav>

          <section className="mt-5 border-t border-emerald-900/10 pt-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase text-stone-500"><Trans>Trash</Trans></p>
              {trashItems.length > 0 && (
                <button
                  className="subtle-button aspect-square px-0"
                  type="button"
                  title={t`Empty trash`}
                  disabled={readOnly}
                  onClick={async () => { if (await confirmDialog(t`Permanently delete all items in trash?`, { title: t`Empty trash`, destructive: true })) onEmptyTrash() }}
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="space-y-1">
              {trashItems.length === 0 ? (
                <p className="text-xs text-stone-500"><Trans>No deleted documents.</Trans></p>
              ) : (
                trashItems.map(item => (
                  <div key={item.id} className="rounded-lg px-2.5 py-2 text-xs text-[#4b5753] hover:bg-white/80">
                    <p className="min-w-0 truncate font-semibold">{item.relativePath}</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="truncate text-stone-500">{formatTrashTime(item.deletedAt)}</span>
                      <div className="flex gap-1">
                        <button
                          className="subtle-button aspect-square px-0"
                          type="button"
                          title={t`Restore`}
                          disabled={readOnly}
                          onClick={() => onRestoreTrash(item.id)}
                        >
                          <ArrowUturnLeftIcon className="h-4 w-4" />
                        </button>
                        <button
                          className="subtle-button aspect-square px-0 text-red-400 hover:text-red-600"
                          type="button"
                          title={t`Permanently delete`}
                          disabled={readOnly}
                          onClick={async () => { if (await confirmDialog(t`Permanently delete this item?`, { title: t`Permanently delete`, destructive: true })) onDeleteTrash(item.id) }}
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

      {treeContextMenu && (
        <div
          role="menu"
          className="context-menu"
          style={{ left: treeContextMenu.x, top: treeContextMenu.y }}
          onClick={e => e.stopPropagation()}
        >
          {treeContextMenu.node.kind === 'folder' && (
            <>
              {!readOnly && (
                <>
                  <button
                    type="button"
                    className="context-menu-button"
                    onClick={() => { onRequestCreate(treeContextMenu.node.path); setTreeContextMenu(null) }}
                  >
                    <DocumentPlusIcon className="mr-2 h-3.5 w-3.5" /><Trans>New document</Trans>
                  </button>
                  <button
                    type="button"
                    className="context-menu-button"
                    onClick={() => { void handleCreateFolder(treeContextMenu.node.path); setTreeContextMenu(null) }}
                  >
                    <FolderPlusIcon className="mr-2 h-3.5 w-3.5" /><Trans>New folder</Trans>
                  </button>
                  <div className="my-1 border-t border-stone-200" />
                  <button
                    type="button"
                    className="context-menu-button text-red-700 hover:text-red-800"
                    onClick={() => { void handleDeleteFolder(treeContextMenu.node.path); setTreeContextMenu(null) }}
                  >
                    <TrashIcon className="mr-2 h-3.5 w-3.5" /><Trans>Delete folder</Trans>
                  </button>
                </>
              )}
            </>
          )}
          {(treeContextMenu.node.kind === 'document' || treeContextMenu.node.kind === 'board') && treeContextMenu.node.doc && (
            <>
              <button
                type="button"
                className="context-menu-button"
                onClick={() => { onOpen(treeContextMenu.node.doc!.id); setTreeContextMenu(null) }}
              >
                <FolderOpenIcon className="mr-2 h-3.5 w-3.5" /><Trans>Open</Trans>
              </button>
              {!readOnly && (
                <button
                  type="button"
                  className="context-menu-button"
                  onClick={() => { void handleRenameDoc(treeContextMenu.node.doc!); }}
                >
                  <PencilIcon className="mr-2 h-3.5 w-3.5" /><Trans>Rename</Trans>
                </button>
              )}
              {!readOnly && isMarkdownPath(treeContextMenu.node.doc?.relativePath ?? '') && (
                <>
                  <div className="my-1 border-t border-stone-200" />
                  <button
                    type="button"
                    className="context-menu-button"
                    onClick={() => { void onPublish(treeContextMenu.node.doc!.id); setTreeContextMenu(null) }}
                  >
                    <LinkIcon className="mr-2 h-3.5 w-3.5" />
                    {treeContextMenu.node.doc.isPublished ? t`Republish` : t`Publish`}
                  </button>
                  {treeContextMenu.node.doc.isPublished && (
                    <button
                      type="button"
                      className="context-menu-button text-red-700 hover:text-red-800"
                      onClick={() => { void onUnpublish(treeContextMenu.node.doc!.id); setTreeContextMenu(null) }}
                    >
                      <LinkSlashIcon className="mr-2 h-3.5 w-3.5" /><Trans>Unpublish</Trans>
                    </button>
                  )}
                </>
              )}
              <div className="my-1 border-t border-stone-200" />
              <button
                type="button"
                className="context-menu-button"
                onClick={() => {
                  void navigator.clipboard.writeText(treeContextMenu.node.doc!.relativePath)
                  setTreeContextMenu(null)
                }}
              >
                <ClipboardIcon className="mr-2 h-3.5 w-3.5" /><Trans>Copy path</Trans>
              </button>
              {!readOnly && (
                <button
                  type="button"
                  className="context-menu-button text-red-700 hover:text-red-800"
                  onClick={() => { onDelete(treeContextMenu.node.doc!.id); setTreeContextMenu(null) }}
                >
                  <TrashIcon className="mr-2 h-3.5 w-3.5" /><Trans>Move to trash</Trans>
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

/** Read-only viewer pane for a binary document (PDF) from the blob store. */
function PdfPane({
  page,
  zoom,
  workspaceId,
  relativePath,
  canEdit,
  onOpenSidebar,
  onDelete,
}: {
  page: number
  zoom: number
  workspaceId: string
  relativePath: string
  canEdit: boolean
  onOpenSidebar: () => void
  onDelete: () => void | Promise<void>
}) {
  const [state, setState] = useState<{ status: 'loading' | 'ready' | 'error'; bytes?: Uint8Array }>({ status: 'loading' })
  const fileName = relativePath.split('/').pop() || relativePath

  useEffect(() => {
    let cancelled = false
    setState({ status: 'loading' })
    api.downloadBlob(workspaceId, relativePath)
      .then(buf => { if (!cancelled) setState({ status: 'ready', bytes: new Uint8Array(buf) }) })
      .catch(() => { if (!cancelled) setState({ status: 'error' }) })
    return () => { cancelled = true }
  }, [workspaceId, relativePath])

  return (
    <>
      <div className="flex min-h-[56px] items-center justify-between gap-3 border-b border-black/[0.04] bg-white/60 px-5 backdrop-blur-xl">
        <div className="flex min-w-0 items-center gap-2">
          <button type="button" className="editor-tool mr-1 shrink-0 md:hidden" aria-label={t`Open sidebar`} onClick={onOpenSidebar}>
            <Bars3Icon className="h-4 w-4" />
          </button>
          <DocumentIcon className="h-4 w-4 shrink-0 text-[#8a9691]" />
          <p className="truncate text-sm font-semibold text-stone-950">{fileName}</p>
        </div>
        {canEdit && (
          <button type="button" className="editor-tool h-8 w-8 px-0 hover:text-red-700" aria-label={t`Move to trash`} title={t`Move to trash`} onClick={() => { void onDelete() }}>
            <TrashIcon className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        {state.status === 'loading' && (
          <div className="flex h-full items-center justify-center text-sm text-stone-500"><Trans>Loading PDF…</Trans></div>
        )}
        {state.status === 'error' && (
          <div className="flex h-full items-center justify-center text-sm text-stone-500"><Trans>Could not load this PDF.</Trans></div>
        )}
        {state.status === 'ready' && state.bytes && (
          <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-stone-500"><Trans>Loading viewer…</Trans></div>}>
            <PdfView initialPage={page} data={state.bytes} scale={zoom / 100} />
          </Suspense>
        )}
      </div>
    </>
  )
}

/** Tree icon for a document node, distinguishing diagram resources by type. */
function docTreeIcon(name: string) {
  switch (resourceTypeForPath(name).id) {
    case 'mermaid':
      return ShareIcon
    case 'drawio':
      return RectangleGroupIcon
    case 'excalidraw':
      return PencilSquareIcon
    case 'swagger':
      return CodeBracketIcon
    case 'pdf':
      return DocumentIcon
    default:
      return DocumentTextIcon
  }
}

const WebTreeNodeRow = memo(function WebTreeNodeRow({
  node,
  depth,
  expanded,
  selectedDoc,
  selectedBlob,
  onToggle,
  onOpen,
  onOpenBlob,
  onContextMenu,
}: {
  node: WebTreeNode
  depth: number
  expanded: Set<string>
  selectedDoc: string | null
  selectedBlob: string | null
  onToggle: (path: string) => void
  onOpen: (docId: string) => void
  onOpenBlob: (relativePath: string) => void
  onContextMenu: (node: WebTreeNode, x: number, y: number) => void
}) {
  const isFolder = node.kind === 'folder'
  const isBoard = node.kind === 'board'
  const isPdf = node.kind === 'pdf'
  // A board with merged card children is expandable too (chevron toggles, row opens it).
  const isExpandable = isFolder || (isBoard && node.children.length > 0)
  const isExpanded = isExpandable && expanded.has(node.path)
  const isActive = isPdf ? node.blobPath === selectedBlob : !isFolder && node.doc?.id === selectedDoc

  return (
    <li>
      <button
        type="button"
        className={`tree-button ${isActive ? 'tree-button-active' : ''}`}
        style={{ paddingLeft: `${0.5 + depth * 0.75}rem` }}
        onClick={() => {
          if (isFolder) onToggle(node.path)
          else if (isPdf && node.blobPath) onOpenBlob(node.blobPath)
          else if (node.doc) onOpen(node.doc.id)
        }}
        onContextMenu={e => {
          e.preventDefault()
          e.stopPropagation()
          onContextMenu(node, e.clientX, e.clientY)
        }}
      >
        {isExpandable ? (
          <span
            className="shrink-0 cursor-pointer text-[#8a9691]"
            onClick={e => { e.stopPropagation(); onToggle(node.path) }}
          >
            {isExpanded ? <ChevronDownIcon className="h-3.5 w-3.5" /> : <ChevronRightIcon className="h-3.5 w-3.5" />}
          </span>
        ) : null}
        <span className="shrink-0 text-[#8a9691]">
          {(() => {
            if (isFolder) return <FolderIcon className="h-3.5 w-3.5" />
            if (isBoard) return <ViewColumnsIcon className="h-3.5 w-3.5" />
            const DocIcon = docTreeIcon(node.name)
            return <DocIcon className="h-3.5 w-3.5" />
          })()}
        </span>
        <span className={`truncate ${isFolder ? 'font-semibold text-[#4b5753]' : ''}`}>{node.name}</span>
        {!isFolder && node.doc?.isPublished && (
          <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#008884]" title={t`Published`} />
        )}
      </button>
      {isExpandable && isExpanded && node.children.length > 0 && (
        <ul className="mt-0.5 space-y-0.5">
          {node.children.map(child => (
            <WebTreeNodeRow
              key={child.path}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              selectedDoc={selectedDoc}
              selectedBlob={selectedBlob}
              onToggle={onToggle}
              onOpen={onOpen}
              onOpenBlob={onOpenBlob}
              onContextMenu={onContextMenu}
            />
          ))}
        </ul>
      )}
    </li>
  )
})

function formatTrashTime(value: string | number): string {
  const ts = typeof value === 'string' ? new Date(value).getTime() : value * 1000
  if (Number.isNaN(ts)) return t`Deleted`
  return new Date(ts).toLocaleDateString(document.documentElement.lang || undefined, { month: 'short', day: 'numeric' })
}

function displayWorkspaceName(workspace: WorkspaceSummary | null): string {
  if (!workspace) return 'JType Cloud'
  if (workspace.name === '.jtype') return workspace.publishTitle || 'JType Vault'
  return workspace.name
}

function getEditor(): HTMLTextAreaElement | null {
  return document.querySelector<HTMLTextAreaElement>('#editor')
}

function wrapSelection(prefix: string, suffix: string, fallback: string) {
  const editor = getEditor()
  if (!editor) return
  const start = editor.selectionStart
  const end = editor.selectionEnd
  const selected = editor.value.slice(start, end) || fallback
  const next = `${prefix}${selected}${suffix}`
  editor.setRangeText(next, start, end, 'select')
  editor.dispatchEvent(new Event('input', { bubbles: true }))
  editor.focus()
}

function insertAtCursor(text: string) {
  const editor = getEditor()
  if (!editor) return
  editor.setRangeText(text, editor.selectionStart, editor.selectionEnd, 'end')
  editor.dispatchEvent(new Event('input', { bubbles: true }))
  editor.focus()
}

function currentLineIndex(): number {
  const editor = getEditor()
  if (!editor) return 0
  return editor.value.slice(0, editor.selectionStart).split('\n').length - 1
}

function looksLikeTableLine(line = ''): boolean {
  return line.includes('|') && line.trim().split('|').length >= 3
}

function currentTableRange(): { start: number; end: number } | null {
  const editor = getEditor()
  if (!editor) return null
  const lines = editor.value.split('\n')
  let cursorLine = currentLineIndex()
  if (!looksLikeTableLine(lines[cursorLine]) && looksLikeTableLine(lines[cursorLine - 1])) cursorLine -= 1
  if (!looksLikeTableLine(lines[cursorLine])) return null
  let start = cursorLine
  while (start > 0 && looksLikeTableLine(lines[start - 1])) start -= 1
  let end = cursorLine
  while (end < lines.length - 1 && looksLikeTableLine(lines[end + 1])) end += 1
  if (end - start < 1) return null
  return { start, end }
}

function parseTableCells(line: string): string[] {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
}

function insertOrEditTable() {
  const range = currentTableRange()
  if (range) {
    formatMarkdownTable()
    return
  }
  insertAtCursor('\n| Column | Value |\n| --- | --- |\n| Item | Detail |\n')
}

function formatMarkdownTable() {
  const range = currentTableRange()
  const editor = getEditor()
  if (!range || !editor) return
  const lines = editor.value.split('\n')
  const tableLines = lines.slice(range.start, range.end + 1)
  const dataLines = tableLines.filter((l) => !looksLikeSeparator(l))
  if (dataLines.length === 0) return
  const widths = parseTableCells(dataLines[0]!).map(() => 4)
  for (const line of dataLines) {
    parseTableCells(line).forEach((cell, col) => {
      widths[col] = Math.max(widths[col] ?? 4, cell.length)
    })
  }
  const formatted = tableLines.map((line) => {
    if (looksLikeSeparator(line)) {
      return `| ${widths.map((w) => '-'.repeat(w)).join(' | ')} |`
    }
    const cells = parseTableCells(line)
    return `| ${cells.map((cell, column) => cell.padEnd(widths[column] ?? 4, ' ')).join(' | ')} |`
  })
  const allLines = editor.value.split('\n')
  allLines.splice(range.start, range.end - range.start + 1, ...formatted)
  editor.value = allLines.join('\n')
  editor.dispatchEvent(new Event('input', { bubbles: true }))
  editor.focus()
}

function looksLikeSeparator(line: string): boolean {
  return /^\|?\s*[-:]+/.test(line.trim())
}

function addMarkdownTableRow() {
  const range = currentTableRange()
  const editor = getEditor()
  if (!range || !editor) {
    insertOrEditTable()
    return
  }
  const lines = editor.value.split('\n')
  const cells = parseTableCells(lines[range.start]!)
  const row = `| ${cells.map(() => ' ').join(' | ')} |`
  lines.splice(Math.max(currentLineIndex() + 1, range.start + 2), 0, row)
  editor.value = lines.join('\n')
  editor.dispatchEvent(new Event('input', { bubbles: true }))
  editor.focus()
}
