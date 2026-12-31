import { commandCatalog, shortcutCommand, shortcutRows, webKeys } from '@shared/lib/commandCatalog'
import { CommandPalette, type PaletteItem } from '@shared/components/PaletteModal'
import { usePaletteQuery } from '@shared/hooks/usePaletteQuery'
import { SettingsDialog, SettingsPanel, preferenceSections } from '@shared/components/SettingsPanel'
import { useSettingsPanel } from '@shared/hooks/useSettingsPanel'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
} from '@headlessui/react'
import { t } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import { useLingui } from '@lingui/react'
import {
  api,
  type DeviceInfo,
  type ProfileResponse,
  type StorageUsageResponse,
} from '../api'
import { useAuth } from './AuthContext'
import { AdminDialog } from '../pages/Admin'
import {
  BookOpenIcon,
  Cog6ToothIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ArrowLeftOnRectangleIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline'
import { LanguageSwitcherMenuPanel } from '@shared/components/LanguageSwitcher'
import { activateLocale, type SupportedLocale } from '@shared/i18n'

export function Layout() {
  const { user, loading, logout } = useAuth()
  const { i18n } = useLingui()
  const navigate = useNavigate()
  const [settingsTab, setSettingsTab] = useState<string | null>(null)
  const openPreferences = () => setSettingsTab('appearance')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const palette = usePaletteQuery(paletteOpen)
  const [workspaceCommands, setWorkspaceCommands] = useState<PaletteItem[]>([])

  useEffect(() => {
    if (!user) return
    function onShortcut(event: KeyboardEvent) {
      const id = shortcutCommand(event, webKeys)
      if (!id) return
      if (id === 'view.settings' || id === 'view.commandPalette') {
        event.preventDefault()
        if (id === 'view.settings') openPreferences()
        else setPaletteOpen(true)
        return
      }
      if ((id.startsWith('editor.') || id.startsWith('insert.')) && event.target !== document.getElementById('editor')) return
      const cmd = workspaceCommands.find(c => c.id === id)
      if (!cmd) return
      event.preventDefault()
      if (!cmd.disabled) cmd.run()
    }
    document.addEventListener('keydown', onShortcut)
    return () => document.removeEventListener('keydown', onShortcut)
  }, [user, workspaceCommands])
  const [adminOpen, setAdminOpen] = useState(false)
  const [showLangPanel, setShowLangPanel] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true })
    }
  }, [loading, navigate, user])

  useEffect(() => {
    if (!user) return
    void loadWorkspaces()
  }, [user])

  async function loadWorkspaces() {
    await api.listWorkspaces()
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const userInitial = (user?.username || 'J').charAt(0).toUpperCase()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f5f8f6]">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand border-t-transparent" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="grid h-screen grid-rows-[4rem_minmax(0,1fr)] overflow-hidden bg-[#f5f8f6] text-zinc-950">
      <header className="relative z-50 flex items-center justify-between gap-4 overflow-visible border-b border-black/[0.04] bg-white/85 px-5 backdrop-blur-xl">
        <div className="flex min-w-0 items-center gap-5">
          <Link
            to="/workspaces"
            className="select-none rounded-lg px-1 py-0.5 transition hover:bg-[#e8f6f2]"
            style={{ fontFamily: "'Arial Black', 'Segoe UI', Arial, sans-serif", fontSize: 18, fontWeight: 900, letterSpacing: 0 }}
          >
            <span className="text-[#8d939d]">[</span>
            <span className="text-brand">J</span>
            <span className="text-[#0d0d0c]">TYPE</span>
            <span className="text-[#8d939d]">]</span>
          </Link>
        </div>

        <Menu as="div" className="relative">
          <MenuButton
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white shadow-sm shadow-brand/20 transition hover:bg-brand-dark"
            aria-label={t`User menu`}
          >
            {userInitial}
          </MenuButton>
          <MenuItems className="absolute right-0 top-12 z-[100] w-56 overflow-hidden rounded-xl border border-black/[0.06] bg-[#fbfdfb] p-1 shadow-2xl shadow-stone-900/15 focus:outline-none">
            <div className="px-3 py-2">
              <p className="truncate text-sm font-semibold text-zinc-950">{user?.username}</p>
              <p className="text-xs text-zinc-500">{user?.role}</p>
            </div>
            <MenuItem>
              <button className="menu-row" type="button" onClick={openPreferences}>
                <Cog6ToothIcon className="h-4 w-4" />
                <Trans>Settings</Trans>
              </button>
            </MenuItem>
            <MenuItem>
              <button className="menu-row" type="button" onClick={() => setSettingsTab('profile')}>
                <UserCircleIcon className="h-4 w-4" />
                <Trans>Profile</Trans>
              </button>
            </MenuItem>
            <MenuItem>
              <Link className="menu-row" to="/ai">
                <SparklesIcon className="h-4 w-4" />
                <Trans>AI Connections</Trans>
              </Link>
            </MenuItem>
            <MenuItem>
              <Link className="menu-row" to="/help">
                <BookOpenIcon className="h-4 w-4" />
                <Trans>Help center</Trans>
              </Link>
            </MenuItem>
            {user?.role === 'admin' && (
              <MenuItem>
                <button
                  className="menu-row"
                  type="button"
                  onClick={() => setAdminOpen(true)}
                >
                  <ShieldCheckIcon className="h-4 w-4" />
                  <Trans>Admin</Trans>
                </button>
              </MenuItem>
            )}
            <div className="my-1 h-px bg-black/[0.06]" />
            <div>
              <button
                className="menu-row"
                type="button"
                onClick={() => setShowLangPanel((v) => !v)}
              >
                <GlobeAltIcon className="h-4 w-4" />
                <span className="flex-1 text-left">{t`Language`}</span>
                <span className="text-xs text-stone-400">{showLangPanel ? '▲' : '▼'}</span>
              </button>
              {showLangPanel && (
                <LanguageSwitcherMenuPanel
                  currentLocale={i18n.locale as SupportedLocale}
                  onSelect={(locale) => activateLocale(locale)}
                />
              )}
            </div>
            <MenuItem>
              <button className="menu-row text-red-700 hover:text-red-800" type="button" onClick={handleLogout}>
                <ArrowLeftOnRectangleIcon className="h-4 w-4" />
                <Trans>Sign out</Trans>
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
      </header>

      <main className="relative z-0 min-h-0 overflow-hidden">
        <Outlet context={{ refreshWorkspaces: loadWorkspaces, openPreferences, setWorkspaceCommands }} />
      </main>

      {paletteOpen && <CommandPalette {...palette} onClose={() => setPaletteOpen(false)} items={[
        { ...commandCatalog()['view.settings'], run: openPreferences },
        ...workspaceCommands,
        ...preferenceSections().filter(section => section.id !== 'appearance').map(section => ({
          id: section.id, title: section.label, detail: t`Settings`, run: () => setSettingsTab(section.id),
        })),
      ]} />}
      {settingsTab && <UserSettingsDialog settingsTab={settingsTab} onSelect={setSettingsTab} onClose={() => setSettingsTab(null)} />}
      {adminOpen && <AdminDialog onClose={() => setAdminOpen(false)} />}
    </div>
  )
}

function UserSettingsDialog({ settingsTab, onSelect, onClose }: {
  settingsTab: string
  onSelect: (id: string) => void
  onClose: () => void
}) {
  const panel = useSettingsPanel(true, settingsTab)
  const showAccount = settingsTab === 'profile' || settingsTab === 'email'
  const [profile, setProfile] = useState<ProfileResponse | null>(null)
  const [storage, setStorage] = useState<StorageUsageResponse | null>(null)
  const [devices, setDevices] = useState<DeviceInfo[]>([])
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  // Email binding/verification sub-state.
  const [emailSaving, setEmailSaving] = useState(false)
  const [emailMessage, setEmailMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)
  const [verifySending, setVerifySending] = useState(false)

  const refreshProfile = () => {
    api.getProfile().then(p => {
      setProfile(p)
      setDisplayName(p.displayName || '')
      setEmail(p.email || '')
    })
  }

  useEffect(() => {
    if (!showAccount) return
    refreshProfile()
    api.getStorage().then(setStorage)
    api.getDevices().then(setDevices)
    // Email verification happens in a separate tab (/verify-email). When the
    // user returns to this dialog, re-fetch the profile so the "verified"
    // badge updates without a manual reload.
    const onFocus = () => refreshProfile()
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [showAccount])

  async function handleProfileSubmit(e: FormEvent) {
    e.preventDefault()
    await api.updateProfile({ displayName: displayName || undefined })
    setMessage(t`Profile updated`)
    setTimeout(() => setMessage(''), 2500)
  }

  async function handleEmailSubmit(e: FormEvent) {
    e.preventDefault()
    setEmailSaving(true)
    setEmailMessage(null)
    try {
      const updated = await api.updateProfile({ email: email.trim() || undefined })
      setProfile(updated)
      // A change clears verification; prompt the user to verify.
      setEmailMessage({
        kind: 'ok',
        text: updated.emailVerified
          ? t`Email saved.`
          : t`Email saved. Send a verification email to confirm it.`,
      })
    } catch (err) {
      setEmailMessage({ kind: 'err', text: String(err instanceof Error ? err.message : err) })
    } finally {
      setEmailSaving(false)
    }
  }

  async function handleSendVerification() {
    setVerifySending(true)
    setEmailMessage(null)
    try {
      await api.sendEmailVerification()
      setEmailMessage({ kind: 'ok', text: t`Verification email sent. Check your inbox.` })
    } catch (err) {
      setEmailMessage({ kind: 'err', text: String(err instanceof Error ? err.message : err) })
    } finally {
      setVerifySending(false)
    }
  }

  return (
    <SettingsDialog onClose={onClose}>
      <SettingsPanel {...panel} active={settingsTab} onSelect={onSelect}
        extras={[
          { id: 'profile', label: t`Profile`, icon: UserCircleIcon },
          { id: 'email', label: t`Email`, icon: EnvelopeIcon },
        ]}
        shortcuts={shortcutRows(webKeys)}>
        <h2 className="text-lg font-semibold">{settingsTab === 'profile' ? t`Profile` : t`Email`}</h2>
          {!profile ? (
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand border-t-transparent" />
          ) : (
            <div className="max-w-3xl space-y-8">
              {settingsTab === 'email' ? (
                <EmailSection
                  profile={profile}
                  email={email}
                  setEmail={setEmail}
                  emailSaving={emailSaving}
                  emailMessage={emailMessage}
                  verifySending={verifySending}
                  onSubmit={handleEmailSubmit}
                  onSendVerification={handleSendVerification}
                />
              ) : (
                <>
                  {message && <p className="rounded-lg bg-[#e8f6f2] px-3 py-2 text-sm font-semibold text-brand">{message}</p>}
                  <form onSubmit={handleProfileSubmit} className="space-y-4">
                    <SettingsField label={t`Username`} value={profile.username} disabled />
                    <SettingsField label={t`Display name`} value={displayName} onChange={setDisplayName} />
                    <button type="submit" className="sidebar-action bg-brand text-white hover:bg-brand-dark hover:text-white"><Trans>Save profile</Trans></button>
                  </form>
                </>
              )}

              {settingsTab !== 'email' && storage && (
                <section>
                  <h3 className="text-sm font-semibold text-zinc-950"><Trans>Storage</Trans></h3>
                  <div className="mt-3 rounded-2xl bg-[#f7faf8] p-5 ring-1 ring-black/[0.04]">
                    <div className="mb-2 flex justify-between text-sm text-zinc-500">
                      <span><Trans>{formatBytes(storage.totalUsedBytes)} used</Trans></span>
                      <span><Trans>{formatBytes(storage.totalBudgetBytes)} total</Trans></span>
                    </div>
                    <div className="h-2 rounded-full bg-white">
                      <div className="h-2 rounded-full bg-brand" style={{ width: `${Math.min(100, (storage.totalUsedBytes / Math.max(1, storage.totalBudgetBytes)) * 100)}%` }} />
                    </div>
                  </div>
                </section>
              )}

              {settingsTab !== 'email' && devices.length > 0 && (
                <section>
                  <h3 className="text-sm font-semibold text-zinc-950"><Trans>Connected devices</Trans></h3>
                  <div className="mt-3 space-y-2">
                    {devices.map(device => (
                      <div key={device.deviceId} className="flex items-center justify-between rounded-xl bg-white/80 px-4 py-3 text-sm ring-1 ring-black/[0.04]">
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-zinc-950">{device.deviceId.slice(0, 8)}...</span>
                          <span className="block truncate text-xs text-zinc-500">{device.workspaceName}</span>
                        </span>
                        <span className="shrink-0 text-xs text-zinc-400">{formatDeviceUpdatedAt(device.updatedAt)}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
      </SettingsPanel>
    </SettingsDialog>
  )
}

function EmailSection({ profile, email, setEmail, emailSaving, emailMessage, verifySending, onSubmit, onSendVerification }: {
  profile: ProfileResponse
  email: string
  setEmail: (v: string) => void
  emailSaving: boolean
  emailMessage: { kind: 'ok' | 'err'; text: string } | null
  verifySending: boolean
  onSubmit: (e: FormEvent) => void
  onSendVerification: () => void
}) {
  return (
    <section className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-zinc-950"><Trans>Email</Trans></h3>
        <p className="mt-1 text-xs text-zinc-500">
          <Trans>Bind an email to enable password reset and email-code sign in.</Trans>
        </p>
      </div>

      {/* Verification status badge */}
      {profile.email && (
        <div className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ring-1 ${
          profile.emailVerified
            ? 'bg-[#e8f6f2] text-brand ring-brand/10'
            : 'bg-amber-50 text-amber-700 ring-amber-100'
        }`}>
          {profile.emailVerified
            ? <><CheckCircleIcon className="h-4 w-4" /><Trans>Verified</Trans></>
            : <><ExclamationCircleIcon className="h-4 w-4" /><Trans>Not verified — email-code sign in is disabled until verified.</Trans></>}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <SettingsField label={t`Email address`} value={email} onChange={setEmail} type="email" />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={emailSaving}
            className="sidebar-action bg-brand text-white hover:bg-brand-dark hover:text-white"
          >
            {emailSaving ? t`Saving...` : profile.email ? t`Update email` : t`Bind email`}
          </button>
          {profile.email && !profile.emailVerified && (
            <button
              type="button"
              onClick={onSendVerification}
              disabled={verifySending}
              className="sidebar-action"
            >
              {verifySending ? t`Sending...` : t`Send verification email`}
            </button>
          )}
          {profile.email && profile.emailVerified && (
            <button
              type="button"
              onClick={onSendVerification}
              disabled={verifySending}
              className="sidebar-action"
            >
              {verifySending ? t`Sending...` : t`Resend verification`}
            </button>
          )}
        </div>
      </form>

      {emailMessage && (
        <p className={`rounded-lg px-3 py-2 text-sm font-semibold ${
          emailMessage.kind === 'ok' ? 'bg-[#e8f6f2] text-brand' : 'bg-red-50 text-red-700'
        }`}>
          {emailMessage.text}
        </p>
      )}
    </section>
  )
}

function SettingsField({ label, value, onChange, type = 'text', disabled = false }: {
  label: string
  value: string
  onChange?: (value: string) => void
  type?: string
  disabled?: boolean
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={onChange ? e => onChange(e.target.value) : undefined}
        className="field-input"
      />
    </label>
  )
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`
}

function formatDeviceUpdatedAt(value: string): string {
  const trimmed = value?.trim()
  if (!trimmed) return t`Last seen recently`

  const normalized = trimmed.includes('T')
    ? trimmed
    : trimmed.replace(' ', 'T')
  const date = new Date(normalized)

  if (Number.isNaN(date.getTime())) return t`Last seen recently`

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
