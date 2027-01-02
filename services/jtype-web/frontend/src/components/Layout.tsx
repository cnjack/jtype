import { profileKeywords, AccountGroup, AccountRow, ProfileEditor } from "@shared/components/Account";
import { roleLabel, displayError } from "@shared/i18n/labels";
import { commandCatalog, shortcutCommand, shortcutRows, webKeys } from '@shared/lib/commandCatalog'
import { CommandPalette, type PaletteItem } from '@shared/components/PaletteModal'
import { usePaletteQuery } from '@shared/hooks/usePaletteQuery'
import { SettingsDialog, SettingsPanel, preferenceSections } from '@shared/components/SettingsPanel'
import { useSettingsPanel } from '@shared/hooks/useSettingsPanel'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Disclosure, DisclosureButton, DisclosurePanel,
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
} from '@headlessui/react'
import { t } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import { useLingui } from '@lingui/react'
import {
  api, getStoredToken,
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
  KeyIcon,
  CheckCircleIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline'
import { LanguageSwitcherMenuPanel } from '@shared/components/LanguageSwitcher'
import { activateLocale, type SupportedLocale } from '@shared/i18n'

export function Layout() {
  const { user, loading, logout } = useAuth()
  const { i18n } = useLingui()
  const navigate = useNavigate()
  const location = useLocation()
  const securityLink = location.pathname === '/settings/security'
  const [settingsTab, setSettingsTab] = useState<string | null>(securityLink ? 'profile' : null)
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
      const next = securityLink ? '?next=' + encodeURIComponent(location.pathname + location.search) : ''
      navigate('/login' + next, { replace: true })
    }
  }, [loading, navigate, user, securityLink, location.pathname, location.search])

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
              <p className="text-xs text-zinc-500">{roleLabel(user?.role)}</p>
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
        <Outlet context={{ openPreferences, setWorkspaceCommands }} />
      </main>

      {paletteOpen && <CommandPalette {...palette} onClose={() => setPaletteOpen(false)} items={[
        { ...commandCatalog()['view.settings'], run: openPreferences },
        ...workspaceCommands,
        ...preferenceSections().filter(section => section.id !== 'appearance').map(section => ({
          id: section.id, title: section.label, detail: t`Settings`, run: () => setSettingsTab(section.id),
        })),
      ]} />}
      {settingsTab && user && <UserSettingsDialog key={user.username} settingsTab={settingsTab} onSelect={setSettingsTab}
        securityLink={securityLink} expectedUser={securityLink ? new URLSearchParams(location.search).get('user') : null}
        onClose={() => { setSettingsTab(null); if (securityLink) navigate('/workspaces', { replace: true }) }} />}
      {adminOpen && <AdminDialog onClose={() => setAdminOpen(false)} />}
    </div>
  )
}

function UserSettingsDialog({ settingsTab, onSelect, onClose, securityLink, expectedUser }: {
  securityLink: boolean
  expectedUser: string | null
  settingsTab: string
  onSelect: (id: string) => void
  onClose: () => void
}) {
  const panel = useSettingsPanel(true, settingsTab)
  const showAccount = settingsTab === 'profile'
  const { user, logout, currentSession } = useAuth()
  const [token] = useState(getStoredToken)
  const authorized = () => currentSession() && token === getStoredToken()
  const [, refreshSession] = useState(0)
  useEffect(() => {
    const check = () => refreshSession(n => n + 1)
    window.addEventListener('storage', check)
    return () => window.removeEventListener('storage', check)
  }, [])
  const [profile, setProfile] = useState<ProfileResponse | null>(null)
  const [storage, setStorage] = useState<StorageUsageResponse | null>(null)
  const [devices, setDevices] = useState<DeviceInfo[]>([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [emailDirty, setEmailDirty] = useState(false)
  useEffect(() => setEmailDirty(false), [showAccount, profile?.email, profile?.displayName])
  const [attempt, retry] = useState(0)
  const mismatch = !!expectedUser && user?.username !== expectedUser

  useEffect(() => {
    if (!showAccount || !authorized() || mismatch) return
    let live = true
    setError('')
    api.getProfile().then(p => {
      if (!live || !authorized()) return
      if (p.username !== user?.username) setError(t`Sign in again to continue.`)
      else setProfile(p)
    }).catch(err => { if (live) setError(displayError(err)) })
    api.getStorage().then(s => { if (live && authorized()) setStorage(s) }).catch(() => {})
    api.getDevices().then(d => { if (live && authorized()) setDevices(d) }).catch(() => {})
    // A verification tab can change the badge. Never replace unsaved edits on focus.
    const onFocus = () => {
      if (authorized()) void api.getProfile().then(p => {
        if (live && authorized()) setProfile(prev => prev && prev.id === p.id && prev.email === p.email
          ? { ...prev, emailVerified: p.emailVerified } : prev)
      }).catch(() => {})
    }
    window.addEventListener('focus', onFocus)
    return () => { live = false; window.removeEventListener('focus', onFocus) }
  }, [showAccount, token, user?.username, retry, mismatch, attempt])

  async function update(change?: { name: string; email: string }) {
    if (!profile || saving) return
    setMessage('')
    setError('')
    if (!authorized()) { setError(t`Sign in again to continue.`); return }
    setSaving(true)
    try {
      if (change) {
        const updated = await api.updateProfile({
          displayName: change.name === (profile.displayName ?? '') ? undefined : change.name,
          email: change.email === (profile.email ?? '') ? undefined : change.email,
        })
        if (!authorized() || updated.id !== profile.id) return
        setProfile(updated)
        setMessage(t`Profile updated`)
      } else {
        await api.sendEmailVerification()
        setMessage(t`Verification email sent. Check your inbox.`)
      }
    } catch (err) {
      setError(displayError(err))
    } finally { setSaving(false) }
  }

  return (
    <SettingsDialog onClose={onClose}>
      <SettingsPanel {...panel} active={settingsTab} onSelect={onSelect}
        extras={[{ id: 'profile', keywords: profileKeywords(), label: t`Profile`, icon: UserCircleIcon }]}
        shortcuts={shortcutRows(webKeys)}>
        {!authorized() ? <p role="alert">{t`Account changed. Reload this tab before editing your profile.`}</p> : mismatch ? (
          <AccountGroup title={t`Sign-in and security`}>
            <AccountRow label={t`Sign in with the same account as on your desktop.`}>
              <button type="button" className="sidebar-action" onClick={logout}>{t`Sign out`}</button>
            </AccountRow>
          </AccountGroup>
        ) : !profile ? (
          error ? <div role="alert">{error} <button type="button" className="sidebar-action" onClick={() => retry(n => n+1)}>{t`Retry`}</button></div>
            : <div role="status">{t`Working…`}</div>
        ) : (
          <div className="space-y-6">
            <AccountGroup title={t`Profile`}>
              <ProfileEditor name={profile.displayName ?? ''} username={profile.username} email={profile.email ?? ''}
                onEmailDirty={setEmailDirty} busy={saving} onSave={(name, email) => void update({ name, email })}>
                {!emailDirty && profile.email && (profile.emailVerified
                  ? <span className="flex items-center gap-1 text-xs text-brand-dark"><CheckCircleIcon className="size-4"/>{t`Verified`}</span>
                  : <button type="button" className="text-xs font-medium text-brand-dark" disabled={saving} onClick={() => void update()}>{t`Send verification email`}</button>)}
                {message && <span role="status" className="text-xs text-brand-dark">{message}</span>}
                {error && <span role="alert" className="text-xs text-red-700">{error}</span>}
              </ProfileEditor>
              <AccountRow label={t`Public site`}>
                <a className="truncate text-brand-dark" href={'/u/' + encodeURIComponent(profile.username)} target="_blank" rel="noreferrer">
                  {window.location.origin}/u/{profile.username}
                </a>
              </AccountRow>
            </AccountGroup>
            <AccountGroup title={t`Server`}>
              <AccountRow label={t`Server address`}><span className="truncate">{window.location.origin}</span></AccountRow>
            </AccountGroup>
            <AccountGroup title={t`Sign-in and security`}>
              <AccountRow label={profile.username} hint={t`Connected`}>
                <button type="button" className="sidebar-action" onClick={logout}>{t`Sign out`}</button>
              </AccountRow>
              <Disclosure defaultOpen={securityLink && new URLSearchParams(window.location.search).get("section") !== "email"}>
                <AccountRow label={t`Password`}>
                  <DisclosureButton className="sidebar-action"><KeyIcon className="size-4"/>{t`Change password`}</DisclosureButton>
                </AccountRow>
                <DisclosurePanel><PasswordForm username={profile.username} authorized={authorized} /></DisclosurePanel>
              </Disclosure>
            </AccountGroup>

              {storage && (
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

              {devices.length > 0 && (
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

function PasswordForm({ username, authorized }: { username: string; authorized: () => boolean }) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving) return
    const form = event.currentTarget
    const data = new FormData(form)
    const current = String(data.get('currentPassword'))
    const next = String(data.get('newPassword'))
    setDone(false)
    if (next !== data.get('confirm')) { setError(t`Passwords do not match.`); return }
    if (!authorized()) { setError(t`Sign in again to continue.`); return }
    setSaving(true)
    setError('')
    try {
      await api.changePassword(current, next)
      form.reset()
      setDone(true)
    } catch (err) {
      setError(displayError(err))
    } finally { setSaving(false) }
  }

  return <form onSubmit={submit} className="divide-y divide-stone-200">
    <input type="text" hidden readOnly autoComplete="username" value={username} />
    {([['currentPassword', t`Current password`], ['newPassword', t`New password`], ['confirm', t`Confirm new password`]] as const)
      .map(([name, label]) => <AccountRow key={name} label={label}>
        <input type="password" required name={name} aria-label={label} disabled={saving}
          autoFocus={name === 'currentPassword'} minLength={name === 'currentPassword' ? 1 : 6} autoComplete={name === 'currentPassword' ? 'current-password' : 'new-password'}
          className="sync-input w-64 max-w-full" />
      </AccountRow>)}
    <div className="flex flex-wrap items-center gap-3 py-4">
      <p className="min-w-36 flex-1 text-xs text-stone-600">{t`Changing your password signs out other sessions and revokes API tokens.`}</p>
      <button type="submit" className="sidebar-action" disabled={saving}>{t`Save password`}</button>
    </div>
    {error && <p role="alert" className="pb-3 text-xs text-red-700">{error}</p>}
    {done && <p role="status" className="pb-3 text-xs text-brand-dark">{t`Password changed.`}</p>}
  </form>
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

  return date.toLocaleDateString(document.documentElement.lang || undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
