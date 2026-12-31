import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import { t, msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import { useLingui } from '@lingui/react'
import {
  ArrowLeftOnRectangleIcon,
  ArrowRightIcon,
  Bars3Icon,
  BoltIcon,
  CheckCircleIcon,
  CloudArrowUpIcon,
  CommandLineIcon,
  ComputerDesktopIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  GlobeAltIcon,
  SparklesIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { LanguageSwitcher } from '@shared/components/LanguageSwitcher'
import { useAuth } from '../components/AuthContext'

const markdownLines = () => [
  '---',
  'title: ' + t`Spring release notes`,
  'publish: true',
  '---',
  '',
  '# ' + t`Spring release notes`,
  '',
  t`A quieter editor, faster preview, and a public site that`,
  t`stays in sync with the vault on your machine.`,
  '',
  t`- local-first writing`,
  t`- cloud workspace sync`,
  t`- published read-only site`,
]

const flowSteps = [
  {
    icon: FolderOpenIcon,
    eyebrow: msg`Vault`,
    title: msg`Write where your files live`,
    body: msg`Open a local Markdown vault, keep normal folders, and edit without turning notes into remote-only data.`,
  },
  {
    icon: CloudArrowUpIcon,
    eyebrow: msg`Sync`,
    title: msg`Bind to a cloud workspace`,
    body: msg`Push and pull versions, resolve conflicts, and keep collaboration scoped to the workspace you choose.`,
  },
  {
    icon: GlobeAltIcon,
    eyebrow: msg`Publish`,
    title: msg`Ship a readable site`,
    body: msg`Turn selected documents into a public \`/u/:username\` site while your source stays Markdown.`,
  },
]

const surfaces = [
  {
    icon: ComputerDesktopIcon,
    name: msg`Desktop app`,
    detail: msg`Tauri vault editing with write, split, and preview modes.`,
  },
  {
    icon: CommandLineIcon,
    name: msg`Web dashboard`,
    detail: msg`Cloud workspace admin, devices, sync, and publishing controls.`,
  },
  {
    icon: DocumentTextIcon,
    name: msg`Published pages`,
    detail: msg`Clean read-only output for notes, docs, releases, and guides.`,
  },
]

export function Landing() {
  const { user, loading, logout } = useAuth()
  const { _ } = useLingui()
  const [menuOpen, setMenuOpen] = useState(false)
  const appLink = user ? '/workspaces' : '/login'
  const appCtaLabel = user ? t`Open dashboard` : t`Start writing`
  const appCtaTitle = user ? t`Open JType Cloud dashboard` : t`Start with JType Cloud`

  return (
    <div className="min-h-screen overflow-hidden bg-[#f5f8f6] text-[#0d0d0c]">
      <section className="landing-hero relative isolate min-h-[88svh] overflow-hidden px-4 pb-0 pt-4 sm:px-6 sm:pb-4 lg:px-8">
        <div className="landing-page-grid absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_12%,rgba(0,136,132,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(251,191,36,0.14),transparent_24%),linear-gradient(180deg,rgba(251,253,251,0.78),rgba(245,248,246,0.96))]" />

        <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-xl border border-white/80 bg-white/75 px-3 shadow-sm shadow-emerald-950/5 backdrop-blur-xl">
          <Link
            to="/"
            className="select-none rounded-lg px-2 py-1 transition hover:bg-[#e8f6f2]"
            style={{ fontFamily: "'Arial Black', 'Segoe UI', Arial, sans-serif", fontSize: 18, fontWeight: 900, letterSpacing: 0 }}
          >
            <span className="text-[#8d939d]">[</span>
            <span className="text-brand">J</span>
            <span className="text-[#0d0d0c]">TYPE</span>
            <span className="text-[#8d939d]">]</span>
          </Link>
          <div className="hidden items-center gap-1 text-sm font-medium text-[#5f6d68] md:flex">
            <a className="rounded-lg px-3 py-2 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#flow"><Trans>Flow</Trans></a>
            <a className="rounded-lg px-3 py-2 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#surfaces"><Trans>Surfaces</Trans></a>
            <a className="rounded-lg px-3 py-2 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#ai"><Trans>AI</Trans></a>
            <a className="rounded-lg px-3 py-2 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#publish"><Trans>Publish</Trans></a>
            <Link className="rounded-lg px-3 py-2 transition hover:bg-[#e8f6f2] hover:text-brand-dark" to="/help"><Trans>Help</Trans></Link>
          </div>
          <div className="flex items-center gap-2">
            <Popover className="relative">
              <PopoverButton
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.06] bg-white/80 text-[#4b5753] shadow-sm shadow-emerald-950/5 transition hover:border-brand/30 hover:bg-white hover:text-brand-dark"
                title={t`Language`}
                aria-label={t`Language`}
              >
                <GlobeAltIcon className="h-4 w-4" />
              </PopoverButton>
              <PopoverPanel className="absolute right-0 z-40 mt-2 w-44 rounded-xl border border-black/[0.08] bg-white p-1.5 shadow-xl shadow-emerald-950/10">
                <LanguageSwitcher variant="inline" />
              </PopoverPanel>
            </Popover>
            <a
              href="https://github.com/cnjack/jtype"
              target="_blank"
              className="hidden h-9 items-center justify-center rounded-lg border border-black/[0.06] bg-white/80 px-3 text-sm font-semibold text-[#4b5753] shadow-sm shadow-emerald-950/5 transition hover:border-brand/30 hover:bg-white hover:text-brand-dark sm:inline-flex"
              title={t`Open GitHub`}
            >
              <Trans>GitHub</Trans>
            </a>
            {loading ? (
              <span className="inline-flex h-9 items-center rounded-lg border border-black/[0.06] bg-white/70 px-3 text-sm font-semibold text-[#6b7773]">
                <Trans>Checking session</Trans>
              </span>
            ) : user ? (
              <>
                <Link
                  to="/workspaces"
                  className="inline-flex h-9 items-center rounded-lg border border-brand/20 bg-[#e8f6f2] px-3 text-sm font-semibold text-brand-dark transition hover:border-brand/30 hover:bg-white"
                  title={t`Open JType Cloud dashboard`}
                >
                  {user.username}
                </Link>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.06] bg-white/80 text-[#4b5753] shadow-sm shadow-emerald-950/5 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  title={t`Sign out`}
                  aria-label={t`Sign out`}
                  onClick={logout}
                >
                  <ArrowLeftOnRectangleIcon className="h-4 w-4" />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-brand bg-brand px-3 text-sm font-semibold text-white shadow-sm shadow-brand/15 transition hover:border-brand-dark hover:bg-brand-dark"
                title={t`Sign in`}
              >
                <Trans>Sign in</Trans>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            )}
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.06] bg-white/80 text-[#4b5753] shadow-sm shadow-emerald-950/5 transition hover:border-brand/30 hover:bg-white hover:text-brand-dark md:hidden"
              aria-label={menuOpen ? t`Close menu` : t`Open menu`}
              aria-expanded={menuOpen}
              aria-controls="landing-mobile-menu"
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            id="landing-mobile-menu"
            className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-xl border border-white/80 bg-white/95 p-2 text-sm font-medium text-[#4b5753] shadow-lg shadow-emerald-950/5 backdrop-blur-xl md:hidden"
          >
            <a className="rounded-lg px-3 py-2.5 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#flow" onClick={() => setMenuOpen(false)}><Trans>Flow</Trans></a>
            <a className="rounded-lg px-3 py-2.5 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#surfaces" onClick={() => setMenuOpen(false)}><Trans>Surfaces</Trans></a>
            <a className="rounded-lg px-3 py-2.5 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#ai" onClick={() => setMenuOpen(false)}><Trans>AI</Trans></a>
            <a className="rounded-lg px-3 py-2.5 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="#publish" onClick={() => setMenuOpen(false)}><Trans>Publish</Trans></a>
            <Link className="rounded-lg px-3 py-2.5 transition hover:bg-[#e8f6f2] hover:text-brand-dark" to="/help" onClick={() => setMenuOpen(false)}><Trans>Help</Trans></Link>
            <a className="rounded-lg px-3 py-2.5 transition hover:bg-[#e8f6f2] hover:text-brand-dark" href="https://github.com/cnjack/jtype" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}><Trans>GitHub</Trans></a>
          </div>
        )}

        <div className="relative mx-auto flex max-w-7xl flex-col items-center pt-12 text-center sm:pt-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark shadow-sm shadow-emerald-950/5 backdrop-blur">
            <SparklesIcon className="h-4 w-4" />
            {user ? <Trans>Signed in as {user.username}</Trans> : <Trans>Local-first Markdown vault</Trans>}
          </div>
          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-tight text-[#0d0d0c] sm:text-6xl lg:text-7xl">
            JType
          </h1>
          <p className="mt-5 max-w-3xl text-balance text-base leading-7 text-[#4b5753] sm:text-lg">
            <Trans>Calm desktop writing, workspace-scoped sync, and public Markdown publishing in one product flow.
            Your notes stay local until a cloud workspace has a job to do.</Trans>
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={appLink}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-brand bg-brand px-5 text-sm font-semibold text-white shadow-lg shadow-brand/15 transition hover:border-brand-dark hover:bg-brand-dark"
              title={appCtaTitle}
            >
              {appCtaLabel}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href="#flow"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/[0.06] bg-white/80 px-5 text-sm font-semibold text-[#4b5753] shadow-sm shadow-emerald-950/5 transition hover:border-brand/30 hover:bg-white hover:text-brand-dark"
              title={t`See product flow`}
            >
              <Trans>Watch the flow</Trans>
              <BoltIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-10 max-w-7xl">
          <ProductFilm />
        </div>
      </section>

      <main>
        <section id="flow" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark"><Trans>Product flow</Trans></p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0d0d0c] sm:text-4xl">
                <Trans>The landing story follows the real JType loop.</Trans>
              </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {flowSteps.map((step, i) => (
                <article key={i} className="rounded-xl border border-white/80 bg-white/80 p-5 shadow-sm shadow-emerald-950/5 ring-1 ring-black/[0.03]">
                  <step.icon className="h-6 w-6 text-brand" />
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6b7773]">{_(step.eyebrow)}</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#0d0d0c]">{_(step.title)}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#5f6d68]">{_(step.body)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="surfaces" className="border-y border-black/[0.04] bg-[#fbfdfb] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark"><Trans>Surfaces</Trans></p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0d0d0c] sm:text-4xl">
                <Trans>One Markdown source, three calm surfaces.</Trans>
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#5f6d68]">
                <Trans>One Markdown source shows up everywhere it matters: local files on your machine,
                sync state in the cloud, and published output for readers — all visible at once.</Trans>
              </p>
            </div>
            <div className="grid gap-3">
              {surfaces.map((surface, i) => (
                <article key={i} className="flex items-start gap-4 rounded-xl border border-black/[0.06] bg-white/75 p-4 shadow-sm shadow-emerald-950/5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#e8f6f2] text-brand-dark">
                    <surface.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#0d0d0c]">{_(surface.name)}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#5f6d68]">{_(surface.detail)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ai" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark"><Trans>AI-ready</Trans></p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0d0d0c] sm:text-4xl">
                <Trans>Bring your notes and kanban into any AI agent.</Trans>
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#5f6d68]">
                <Trans>JType ships a built-in MCP server. Connect Claude, Cursor, or any MCP client over a secure
                OAuth flow, then ask it to search your notes, draft a doc, or triage your board. Tokens are scoped,
                expiring, and revocable — and admin always stays off-limits.</Trans>
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Claude', 'Cursor', 'Cline', 'jcode', 'MCP'].map((c) => (
                  <span key={c} className="rounded-full border border-brand/30 bg-[#e8f6f2] px-3 py-1 text-xs font-semibold text-brand-dark">{c}</span>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  to={user ? '/ai' : '/login'}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-brand bg-brand px-5 text-sm font-semibold text-white shadow-sm shadow-brand/15 transition hover:border-brand-dark hover:bg-brand-dark"
                  title={t`Connect your AI`}
                >
                  <Trans>Connect your AI</Trans>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: SparklesIcon, name: t`Notes tools`, detail: t`Search, read, create, update, and append documents.` },
                { icon: BoltIcon, name: t`Kanban tools`, detail: t`List, create, update, and move cards across columns.` },
                { icon: CheckCircleIcon, name: t`OAuth + PKCE`, detail: t`One-click browser approval — no token to paste.` },
                { icon: CommandLineIcon, name: t`CLI + stdio`, detail: t`A jtype CLI and a local stdio MCP bridge.` },
              ].map((f, i) => (
                <article key={i} className="rounded-xl border border-black/[0.06] bg-white/75 p-4 shadow-sm shadow-emerald-950/5">
                  <f.icon className="h-5 w-5 text-brand" />
                  <h3 className="mt-3 text-base font-semibold text-[#0d0d0c]">{f.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#5f6d68]">{f.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="publish" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 rounded-2xl border border-white/80 bg-white/75 p-6 shadow-sm shadow-emerald-950/5 ring-1 ring-black/[0.03] md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark"><Trans>Ready for the cloud layer</Trans></p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0d0d0c]">
                <Trans>Start with a private cloud workspace.</Trans>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5f6d68]">
                <Trans>Create a workspace for sync, publishing, and account settings. Local vault copy stays precise:
                folders are vaults, server-side collaboration is a cloud workspace.</Trans>
              </p>
            </div>
            <Link
              to={appLink}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-brand bg-brand px-5 text-sm font-semibold text-white shadow-sm shadow-brand/15 transition hover:border-brand-dark hover:bg-brand-dark"
              title={appCtaTitle}
            >
              {user ? <Trans>Open JType Cloud</Trans> : <Trans>Go to JType Cloud</Trans>}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

function ProductFilm() {
  return (
    <div className="landing-film relative max-h-[390px] overflow-hidden rounded-2xl border border-white/80 bg-[#fbfdfb]/90 p-3 shadow-2xl shadow-emerald-950/12 ring-1 ring-black/[0.04] backdrop-blur-xl sm:max-h-none">
      <div className="flex h-9 items-center justify-between rounded-xl border border-black/[0.04] bg-white/75 px-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand/70" />
        </div>
        <p className="hidden text-xs font-semibold text-[#6b7773] sm:block">vault / field-guide / spring-release.md</p>
        <span className="rounded-full bg-[#d9f2ed] px-2 py-1 text-[11px] font-semibold uppercase text-brand-dark"><Trans>Synced</Trans></span>
      </div>

      <div className="landing-packet landing-packet-one" />
      <div className="landing-packet landing-packet-two" />

      <div className="mt-3 grid gap-3 lg:grid-cols-[230px_minmax(0,1fr)_290px]">
        <aside className="landing-panel min-h-[330px] rounded-xl border border-black/[0.05] bg-[#f7faf8] p-3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark"><Trans>Vault</Trans></p>
              <p className="text-[11px] text-[#8a9691]">~/notes/field-guide</p>
            </div>
            <FolderOpenIcon className="h-5 w-5 text-brand" />
          </div>
          <div className="space-y-2">
            {['index.md', 'research/', 'spring-release.md', 'product/roadmap.md', 'public/changelog.md'].map((file, index) => (
              <div
                key={file}
                className={`landing-file-row flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm ${index === 2 ? 'landing-file-row-active bg-[#e8f6f2] font-semibold text-brand-dark ring-1 ring-brand/15' : 'bg-white/60 text-[#4b5753]'}`}
              >
                <DocumentTextIcon className="h-4 w-4 shrink-0" />
                <span className="truncate">{file}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-black/[0.04] bg-white/70 p-3">
            <p className="text-xs font-semibold text-[#0d0d0c]"><Trans>Local watcher</Trans></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#edf1ef]">
              <div className="landing-progress h-full rounded-full bg-brand" />
            </div>
            <p className="mt-2 text-[11px] text-[#6b7773]"><Trans>Detected save, queued push.</Trans></p>
          </div>
        </aside>

        <section className="landing-panel min-h-[330px] rounded-xl border border-black/[0.05] bg-white/75">
          <div className="flex min-h-12 items-center justify-between border-b border-black/[0.04] px-4">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-brand-dark shadow-sm"><Trans>Write</Trans></span>
              <span className="rounded-full px-3 py-1 text-[11px] font-semibold text-[#6b7773]"><Trans>Split</Trans></span>
              <span className="rounded-full px-3 py-1 text-[11px] font-semibold text-[#6b7773]"><Trans>Preview</Trans></span>
            </div>
            <span className="rounded-full bg-amber-200 px-2 py-1 text-[11px] font-semibold uppercase text-amber-950"><Trans>Dirty</Trans></span>
          </div>
          <div className="grid min-h-[278px] md:grid-cols-[minmax(0,1fr)_42%]">
            <div className="relative p-4 font-mono text-[12px] leading-5 text-[#27312e]">
              {markdownLines().map((line, index) => (
                <p key={`${line}-${index}`} className="landing-md-line">
                  <span className="mr-4 select-none text-[#9aa6a1]">{String(index + 1).padStart(2, '0')}</span>
                  <span className={line.startsWith('#') ? 'font-semibold text-brand-dark' : ''}>{line || ' '}</span>
                </p>
              ))}
              <span className="landing-cursor absolute left-[118px] top-[146px] h-5 w-px bg-brand" />
            </div>
            <article className="hidden border-l border-black/[0.04] bg-[#f8fbf9] p-5 md:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6b7773]"><Trans>Live preview</Trans></p>
              <h3 className="mt-5 text-2xl font-bold leading-tight text-[#0d0d0c]">{t`Spring release notes`}</h3>
              <p className="mt-4 text-sm leading-6 text-[#4b5753]">
                {t`A quieter editor, faster preview, and a public site that stays in sync with the vault on your machine.`} </p>
              <blockquote className="mt-5 border-l-4 border-brand pl-4 text-sm leading-6 text-[#5f6d68]">
                {t`Local by default. Cloud when the team needs it.`} </blockquote>
            </article>
          </div>
        </section>

        <aside className="landing-panel min-h-[330px] rounded-xl border border-black/[0.05] bg-[#f6faf7] p-3">
          <div className="rounded-xl border border-black/[0.04] bg-white/75 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark"><Trans>Cloud workspace</Trans></p>
              <CloudArrowUpIcon className="h-5 w-5 text-brand" />
            </div>
            <div className="mt-4 space-y-3">
              {[t`version saved`, t`device cursor advanced`, t`publish check passed`].map((item, index) => (
                <div key={item} className="flex items-center gap-3 text-sm text-[#4b5753]">
                  <CheckCircleIcon className={`h-5 w-5 ${index === 2 ? 'landing-check-pop text-brand' : 'text-brand/70'}`} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-black/[0.04] bg-white">
            <div className="border-b border-black/[0.04] bg-[#fbfdfb] px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6b7773]"><Trans>Public site</Trans></p>
              <p className="mt-1 truncate text-xs text-brand-dark">/u/jack/field-guide</p>
            </div>
            <div className="landing-publish-body p-4">
              <p className="text-lg font-semibold text-[#0d0d0c]">{t`Field guide`}</p>
              <div className="mt-4 space-y-2">
                <div className="h-2 rounded-full bg-[#d9f2ed]" />
                <div className="h-2 w-10/12 rounded-full bg-[#edf1ef]" />
                <div className="h-2 w-8/12 rounded-full bg-[#edf1ef]" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="h-16 rounded-lg bg-[#e8f6f2]" />
                <div className="h-16 rounded-lg bg-[#fffbeb]" />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
