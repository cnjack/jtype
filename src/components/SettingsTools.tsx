import { AccountGroup, AccountRow, ProfileEditor } from "@shared/components/Account";
import { roleLabel, displayError } from "@shared/i18n/labels";
import { useEffect, useRef, useState } from "react";
import { useConfirm } from "@shared/components/PromptDialogContext";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { CloudArrowUpIcon, CommandLineIcon, LinkSlashIcon } from "@heroicons/react/24/outline";
import { tauri, type CliStatus } from "../lib/tauri";
import type { CloudWorkspace, SettingsAccountAction, SettingsAccountView } from "../lib/types";
import { DeviceAuthWaiting } from "./modals/DeviceAuthWaiting";

export function SettingsTools({ activeSection, view, onAction, error }: {
  activeSection: string;
  view: SettingsAccountView | null;
  onAction: (action: SettingsAccountAction) => void;
  error?: boolean;
}) {
  const confirm = useConfirm();
  const endpoint = useRef<HTMLInputElement>(null);
  const [emailDirty, setEmailDirty] = useState(false);
  useEffect(() => setEmailDirty(false), [activeSection, view?.username, view?.profile?.email, view?.profile?.displayName]);
  const action = useRef(onAction);
  action.current = onAction;
  useEffect(() => {
    if (activeSection !== "account" || !view?.connected) return;
    const load = () => action.current({ kind: "profile" });
    load();
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, [activeSection, view?.connected, view?.username, view?.serviceUrl]);
  if (activeSection === "cli") return <CliPage />;
  if (activeSection !== "account" && activeSection !== "workspace") return null;
  if (error && !view) return <p role="alert" className="text-sm text-red-600"><Trans>Cloud request failed</Trans></p>;
  if (!view) return <p role="status"><Trans>Working…</Trans></p>;
  const displaySiteUrl = view.siteUrl.replace("/@", "/u/");
  const activeVaultBinding = view.vault?.binding;
  const isLocalMode = view.vault?.local;
  const canSyncCurrentVault = Boolean(view.vault && view.connected && !isLocalMode);

  const bindWorkspace = async (ws: CloudWorkspace) => {
    if (!view.vault) return;
    if (view.dirty) {
      const confirmed = await confirm(
        t`You have unsaved changes. Switching cloud workspace before saving may cause conflicts.\n\nContinue anyway?`,
        { title: t`Unsaved changes` },
      );
      if (!confirmed) return;
    }
    onAction({ kind: "bind", id: ws.id });
  };

  const disconnectCurrentVault = async () => {
    if (!activeVaultBinding) return;
    const confirmed = await confirm(
      t`Disconnect "${activeVaultBinding.workspaceName}" from this vault?\n\nLocal files will stay on disk. Cloud data and workspace membership are not changed.`,
      { title: t`Disconnect workspace` },
    );
    if (!confirmed) return;
    onAction({ kind: "disconnect" });
  };

  return (
    <>
      {(view.failed || error) && <p role="alert" className="text-sm text-red-600"><Trans>Cloud request failed</Trans></p>}
      {activeSection === "account" && (
        view.userCode && !view.connected ? (
          <DeviceAuthWaiting
            userCode={view.userCode}
            startedAt={view.startedAt}
            onCancel={() => onAction({ kind: "cancel" })}
            onReopenBrowser={() => {
              // If expired, start a fresh flow (new code); otherwise just reopen the same URL.
              if (!view.startedAt || Date.now() - view.startedAt >= 600_000) {
                onAction({ kind: "login", url: view.serviceUrl });
              } else {
                onAction({ kind: "reopen" });
              }
            }}
          />
        ) : (
          <div className="space-y-6">
            {view.connected && <AccountGroup title={t`Profile`}>
              {view.profile ? <ProfileEditor username={view.username} name={view.profile.displayName} email={view.profile.email}
                onEmailDirty={setEmailDirty} busy={view.profileStatus === "saving" || view.profileStatus === "loading"}
                onSave={(name, email) => onAction({ kind: "saveProfile", name, email })}>
                {view.profileStatus === "saved" && <span role="status" className="text-xs text-brand-dark">{t`Profile updated`}</span>}
                {!emailDirty && view.profile.email && !view.profile.emailVerified &&
                  <button type="button" onClick={() => onAction({ kind: "verifyEmail" })} className="text-xs text-brand-dark">{t`Verify email in browser`}</button>}
              </ProfileEditor> :
                <AccountRow label={t`Username`}><span>{view.username}</span></AccountRow>}
              {view.profileStatus === "error" && <div role="alert" className="flex items-center justify-between py-3 text-xs text-red-700">
                {view.profileError ? displayError(new Error(view.profileError)) : t`Cloud request failed`}
                {!view.profile && <button type="button" className="sidebar-action" onClick={() => onAction({ kind: "profile" })}>{t`Retry`}</button>}
              </div>}
              {displaySiteUrl && <AccountRow label={t`Public site`}>
                <a id="account-site-link" className="truncate text-brand-dark" href={displaySiteUrl} target="_blank" rel="noreferrer">{displaySiteUrl}</a>
              </AccountRow>}
            </AccountGroup>}

            <AccountGroup title={t`Server`}>
              <AccountRow label={t`Server address`} hint={view.connected ? t`Disconnect before switching servers.` : undefined}>
                <input className="sync-input w-72 max-w-full" ref={endpoint}
                  key={view.connected ? view.serviceUrl : "edit"} defaultValue={view.serviceUrl}
                  readOnly={view.connected || view.loading}
                  onChange={e => onAction({ kind: "endpoint", url: e.target.value })} aria-label={t`Account service URL`} />
              </AccountRow>
              {view.connected && view.vault && <AccountRow label={t`Cloud sync`} hint={view.vault.name}>
                <button id="account-sync" className="sidebar-action" type="button" disabled={!canSyncCurrentVault || view.loading}
                  onClick={() => activeVaultBinding ? onAction({ kind: "sync" }) : onAction({ kind: "start" })}
                  title={isLocalMode ? t`Enable cloud sync for this vault first` : t`Sync current vault`}>
                  {activeVaultBinding ? t`Sync now` : t`Start sync`}
                </button>
              </AccountRow>}
            </AccountGroup>

            <AccountGroup title={t`Sign-in and security`}>
              <AccountRow label={view.connected ? view.username : t`Sign in`} hint={view.connected ? t`Connected` : t`Sign in through your browser.`}>
                {view.connected
                  ? <button className="sidebar-action" type="button" disabled={view.loading} onClick={() => onAction({ kind: "logout" })}>{t`Disconnect`}</button>
                  : <button className="sidebar-action" type="button" disabled={view.loading}
                    onClick={() => onAction({ kind: "login", url: endpoint.current?.value ?? view.serviceUrl })}>{t`Connect in browser`}</button>}
              </AccountRow>
              {view.connected && <AccountRow label={t`Password`} hint={t`Manage your password in your browser.`}>
                <button type="button" className="sidebar-action" onClick={() => onAction({ kind: "security" })}>{t`Change password`}</button>
              </AccountRow>}
            </AccountGroup>
          </div>
        )
      )}

      {activeSection === "workspace" && (
        <section className="min-w-0">
          <h2 className="px-2 text-base font-semibold"><Trans>General</Trans></h2>
          <p className="mt-1 px-2 text-xs leading-relaxed text-stone-600"><Trans>Bind the current local vault to one cloud workspace.</Trans></p>
          {view.vault && (
            <div className="mt-3 rounded-xl bg-stone-50 p-4 text-sm sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-stone-900"><Trans>Current vault</Trans></p>
                  <p className="mt-1 truncate text-stone-500">{view.vault.name}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-1 font-semibold ${activeVaultBinding ? "bg-brand-soft text-brand-dark" : "bg-stone-100 text-stone-600"}`}>
                  {activeVaultBinding ? t`Cloud sync` : t`Local mode`}
                </span>
              </div>
              <p className="mt-2 text-stone-600">
                {activeVaultBinding?.workspaceRole === "viewer"
                  ? t`Viewer access is read-only.`
                  : activeVaultBinding
                  ? t`Bound to ${activeVaultBinding.workspaceName}. Sync will push and pull this vault.`
                  : isLocalMode
                    ? t`This vault is local-only. You can keep working without cloud sync or enable it below.`
                    : t`Not bound to a cloud workspace yet. Binding starts bidirectional sync for this vault.`}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeVaultBinding && (
                  <>
                    <button className="toolbar-button toolbar-button-primary" type="button" disabled={!view.connected || view.loading} onClick={() => onAction({ kind: "sync" })} title={t`Sync now`}>
                      <CloudArrowUpIcon className="h-4 w-4" />
                      <Trans>Sync now</Trans>
                    </button>
                    <button className="toolbar-button" type="button" disabled={view.loading} onClick={disconnectCurrentVault} title={t`Disconnect cloud sync`}>
                      <LinkSlashIcon className="h-4 w-4" />
                      <Trans>Disconnect</Trans>
                    </button>
                  </>
                )}
                {!activeVaultBinding && (
                  <button className="toolbar-button toolbar-button-primary" type="button" disabled={view.loading || !!view.userCode} onClick={() => onAction({ kind: "start" })} title={isLocalMode ? t`Enable cloud sync` : t`Start cloud sync`}>
                    <CloudArrowUpIcon className="h-4 w-4" />
                    {isLocalMode ? t`Enable cloud sync` : t`Start sync`}
                  </button>
                )}
              </div>
              {view.pendingSync && !view.connected && (
                <p className="mt-3 text-xs text-brand-dark"><Trans>Browser authorization is open. Sync will continue after sign-in completes.</Trans></p>
              )}
            </div>
          )}
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase text-stone-500"><Trans>Cloud workspaces</Trans></p>
            <div id="account-workspace-list" className="space-y-1">
              {!view.connected ? (
                <p className="text-xs text-stone-500"><Trans>Connect to load workspaces.</Trans></p>
              ) : view.workspaces.length === 0 ? (
                <p className="text-xs text-stone-500"><Trans>No cloud workspaces yet. Sync this vault to create one.</Trans></p>
              ) : (
                view.workspaces.map((ws) => {
                  const isBound = activeVaultBinding?.workspaceId === ws.id;
                  const workspaceName = (ws.name || ws.slug || t`Untitled workspace`).replace(/^:/, "");
                  return (
                  <button key={ws.id} className={`workspace-row ${isBound && !isLocalMode ? "workspace-row-bound" : ""}`} type="button" disabled={!view.vault || view.loading} onClick={() => bindWorkspace(ws)}>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{workspaceName}</span>
                      <span className="block truncate text-xs text-stone-500"><Trans>{ws.documentCount ?? 0} documents - {formatBytes(ws.storageBudgetBytes)} budget</Trans></span>
                    </span>
                    <span className="shrink-0 rounded-full bg-stone-100 px-2 py-1 text-xs font-semibold text-stone-600">{isBound && !isLocalMode ? t`Bound` : roleLabel(ws.role)}</span>
                  </button>
                  );
                })
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

// Searches and section changes unmount the page. If the user returns while a
// download is running, follow that operation instead of installing twice.
let cliChange: Promise<CliStatus> | undefined;

function CliPage() {
  const [cli, setCli] = useState<CliStatus | null>(null);
  const [cliBusy, setCliBusy] = useState(!!cliChange);
  const [cliError, setCliError] = useState<string | null>(null);

  useEffect(() => {
    if (tauri.isAvailable) {
      (cliChange ?? tauri.cliStatus()).then(setCli).catch(e => setCliError(displayError(e, t`Command line setup failed`)))
        .finally(() => setCliBusy(false));
    }
  }, []);

  const toggleCli = async () => {
    if (!cli || cliChange) return;
    setCliBusy(true);
    setCliError(null);
    try {
      cliChange = cli.installed ? tauri.uninstallCli() : tauri.installCli();
      setCli(await cliChange);
    } catch (e) {
      setCliError(displayError(e, t`Command line setup failed`));
    } finally {
      cliChange = undefined;
      setCliBusy(false);
    }
  };

  return (
    <section className="min-w-0">
      <h2 className="px-2 text-base font-semibold"><Trans>Command line (jtype)</Trans></h2>
      <p className="mt-1 px-2 text-xs leading-relaxed text-stone-600">
        <Trans>Install the jtype CLI to manage notes and kanban from your terminal and connect AI agents over MCP.</Trans>
      </p>
      {!tauri.isAvailable ? (
        <p className="mt-6 text-sm text-stone-500"><Trans>Available in the desktop app.</Trans></p>
      ) : (
        <div className="mt-3 rounded-xl bg-stone-50 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-semibold text-stone-900">
                <CommandLineIcon className="h-4 w-4 text-brand" />
                <Trans>Install jtype to your PATH</Trans>
              </p>
              <p className="mt-1 text-xs text-stone-500">
                {!cli ? (cliError ? null : <Trans>Working…</Trans>) : cli.installed ? <Trans>Installed</Trans> : <Trans>Not installed</Trans>}
                {cli?.version ? ` — ${cli.version}` : ""}
              </p>
              {cli?.asset && !cli.installed && (
                <p className="mt-1 truncate text-xs text-stone-400"><Trans>Downloads</Trans> <code>{cli.asset}</code></p>
              )}
              {cli?.path && <p className="mt-1 truncate text-xs text-stone-400">{cli.path}</p>}
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={!!cli?.installed}
              disabled={cliBusy || !cli}
              onClick={toggleCli}
              title={cli?.installed ? t`Uninstall jtype CLI` : t`Install jtype CLI`}
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${cli?.installed ? "bg-brand" : "bg-stone-300"} ${cliBusy ? "opacity-60" : ""}`}
            >
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${cli?.installed ? "left-[22px]" : "left-0.5"}`} />
            </button>
          </div>
          {cliBusy && cli && <p className="mt-3 text-xs text-brand-dark"><Trans>Working…</Trans></p>}
          {cli?.installed && !cli.onPath && (
            <p className="mt-3 text-xs text-amber-700"><Trans>Restart your terminal to pick up the updated PATH.</Trans></p>
          )}
          {cliError && <p className="mt-3 text-xs text-red-600">{cliError}</p>}
          <p className="mt-3 text-xs text-stone-500">
            <Trans>Then run `jtype login` to sign in.</Trans>
          </p>
        </div>
      )}
    </section>
  );
}

function formatBytes(bytes = 0) {
  if (!bytes) return "No";
  if (bytes >= 1024 * 1024 * 1024) return `${Math.round(bytes / 1024 / 1024 / 1024)} GB`;
  if (bytes >= 1024 * 1024) return `${Math.round(bytes / 1024 / 1024)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}
