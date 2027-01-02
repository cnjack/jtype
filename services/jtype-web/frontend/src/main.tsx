import { displayError } from "@shared/i18n/labels";
import { initializeAppearance } from '@shared/hooks/useAppearance'
import { StrictMode, Suspense, lazy } from 'react'
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom'
import { t } from '@lingui/core/macro'
import { I18nProvider, useLingui } from '@lingui/react'
import './index.css'
import { AuthProvider } from './components/AuthContext'
import { PromptDialogProvider } from '@shared/components/PromptDialogContext'
import {
  i18n,
  activateLocale,
  ensureLocaleActivated,
  getDefaultLocale,
  setLocaleMessagesLoader,
  type SupportedLocale,
} from '@shared/i18n'
import { Layout } from './components/Layout'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Admin } from './pages/Admin'
import { Workspace } from './pages/Workspace'
import { DeviceOAuth } from './pages/DeviceOAuth'
import { ResetPassword } from './pages/ResetPassword'
import { VerifyEmail } from './pages/VerifyEmail'
import { InviteAccept } from './pages/InviteAccept'
import { AiConnections } from './pages/AiConnections'
import { DownloadPromo } from './components/DownloadPromo'
import { api } from './api'

import { HelpSkeleton } from './help/HelpSkeleton'

const HelpApp = lazy(() => import('./help/HelpApp'))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function loadPlatformMessages(locale: SupportedLocale): Promise<Record<string, unknown>> {
  const platformMod: any = await import(`./i18n/locales/${locale}/messages.mjs`)
  const platformMessages =
    platformMod.messages ?? platformMod.default?.messages ?? platformMod.default ?? {}
  return platformMessages
}

/** Resolve a workspace-scoped ticket (`OCCSV-3371`) to its card and open it. */
function TicketRedirect() {
  const { workspaceId, ticket = "" } = useParams<{ workspaceId: string; ticket: string }>()
  const navigate = useNavigate()
  useLingui()
  const key = `${workspaceId}/${ticket}`
  const [failed, setFailed] = useState('')
  useEffect(() => {
    let active = true
    setFailed('')
    if (!workspaceId || !ticket) return
    api.resolveTicket(workspaceId, ticket)
      .then((r) => {
        if (active) navigate(`/workspaces/${workspaceId}?doc=${encodeURIComponent(r.documentId)}`, { replace: true })
      })
      .catch(() => { if (active) setFailed(key) })
    return () => { active = false }
  }, [workspaceId, ticket, navigate, key])
  return <div className="p-10 text-sm text-zinc-500" role="status">
    {failed === key ? t`Ticket ${ticket} not found.` : t`Opening ${ticket}…`}
  </div>
}

// Re-evaluate core macro labels on screens without their own Lingui hooks.
// Keep component identities stable so switching languages preserves form input.
function AppRoutes() {
  useLingui()
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/help/*"
          element={
            <Suspense fallback={<HelpSkeleton />}>
              <HelpApp />
            </Suspense>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/oauth/device" element={<DeviceOAuth />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/invites/:token" element={<InviteAccept />} />
        <Route element={<Layout />}>
          <Route path="/settings/security" element={null} />
          <Route path="/dashboard" element={<WorkspaceRedirect />} />
          <Route path="/workspaces" element={<WorkspaceRedirect />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/ai" element={<AiConnections />} />
          <Route path="/workspaces/:workspaceId" element={<Workspace />} />
          <Route path="/workspaces/:workspaceId/tickets/:ticket" element={<TicketRedirect />} />
        </Route>
      </Routes>
      <DownloadPromo />
    </>
  )
}

function renderApp() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      {/* `i18n` comes from @shared/i18n (root node_modules @lingui/core); the
          provider's type expects web's own copy. They are the same instance at
          runtime (vite dedupes @lingui/core), so cast past the type mismatch. */}
      <I18nProvider i18n={i18n as never}>
        <AuthProvider>
          <PromptDialogProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </PromptDialogProvider>
        </AuthProvider>
      </I18nProvider>
    </StrictMode>,
  )
}

async function bootstrap() {
  initializeAppearance()
  ensureLocaleActivated('en')
  setLocaleMessagesLoader(loadPlatformMessages)

  const locale = getDefaultLocale()

  try {
    await activateLocale(locale)
  } catch (error) {
    console.error('Failed to initialize web locale, falling back to English.', error)
    await activateLocale('en')
  }

  renderApp()
}

void bootstrap().catch(error => {
  console.error('Failed to bootstrap web app i18n.', error)
  renderApp()
})

function WorkspaceRedirect() {
  const navigate = useNavigate()
  const [empty, setEmpty] = useState(false)
  const [workspaceName, setWorkspaceName] = useState('')
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState('')

  const [attempt, setAttempt] = useState(0)
  const [loadError, setLoadError] = useState<unknown>()
  useEffect(() => {
    let active = true
    setLoadError(undefined)
    api.listWorkspaces().then(res => {
      if (!active) return
      if (res.workspaces[0]) {
        navigate(`/workspaces/${res.workspaces[0].id}`, { replace: true })
      } else {
        setEmpty(true)
      }
    }).catch(err => { if (active) setLoadError(err) })
    return () => { active = false }
  }, [navigate, attempt])

  async function createWorkspace() {
    const name = workspaceName.trim()
    if (!name || creating) return
    setCreating(true)
    setError('')
    try {
      const workspace = await api.createWorkspace(name)
      navigate(`/workspaces/${workspace.id}`, { replace: true })
    } catch (err) {
      setError(displayError(err))
    } finally {
      setCreating(false)
    }
  }

  if (loadError) {
    return (
      <div role="alert" className="flex h-full items-center justify-center gap-3">
        {displayError(loadError)}
        <button className="sidebar-action" onClick={() => setAttempt(n => n + 1)}>{t`Retry`}</button>
      </div>
    )
  }
  if (!empty) {
    return (
      <div className="flex h-full items-center justify-center">
        <div role="status" aria-label={t`Loading…`} className="h-6 w-6 animate-spin rounded-full border-2 border-brand border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="flex h-full items-center justify-center bg-[#fbfdfb]">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-2xl font-semibold text-zinc-950">{t`Create a cloud workspace`}</h1>
        <p className="mt-2 text-sm text-zinc-500">
          {t`Start with a private cloud workspace for web editing, sync, publishing, and collaboration.`} </p>
        <div className="mt-6 flex gap-2">
          <input
            className="sync-input text-left"
            value={workspaceName}
            onChange={event => setWorkspaceName(event.target.value)}
            onKeyDown={event => event.key === 'Enter' && createWorkspace()}
            placeholder={t`Workspace name`}
            aria-label={t`Workspace name`}
          />
          <button
            className="sidebar-action shrink-0"
            type="button"
            disabled={!workspaceName.trim() || creating}
            onClick={createWorkspace}
          >
            {creating ? t`Creating...` : t`Create`}
          </button>
        </div>
        {error && <p className="mt-3 text-xs font-medium text-red-600">{error}</p>}
      </div>
    </div>
  )
}

