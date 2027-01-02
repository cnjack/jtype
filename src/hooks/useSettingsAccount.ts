import { httpRequest } from "@shared/lib/http";
import { openUrl } from "@tauri-apps/plugin-opener";
import { msg } from "@lingui/core/macro";
import { useEffect, useMemo, useRef, useState } from "react";
import { emitTo, listen } from "@tauri-apps/api/event";
import { invoke } from "@tauri-apps/api/core";
import { useAppDispatch, useAppState } from "../app/AppState";
import type { AccountDetails, SettingsAccountAction, SettingsAccountView, SettingsRequest } from "../lib/types";
import { isTauriRuntime } from "../lib/utils";
import { useStartVaultSync } from "./useStartVaultSync";
import { useCloudSync } from "./useCloudSync";

// This hook runs once, in the main window. Both the fallback panel and
// the separate webview use the same cloud session and guarded actions.
export function useSettingsAccount() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const sync = useCloudSync();
  const { pending: pendingSync, start, failed, setFailed, busy, runExclusive } = useStartVaultSync(sync);
  const [subscribed, setSubscribed] = useState(false);
  const single = state.mode === "single-file";
  const root = state.workspace?.rootPath;
  const name = state.workspace?.name;
  const local = !!root && state.vaultSettings[root]?.cloudSyncEnabled === false;
  const binding = !local && state.vaultBindings.find(item => item.localVaultPath === root);
  const serviceUrl = sync.getServiceUrl();
  const { isDirty, syncUsername, syncToken, syncSiteUrl, oauthUserCode, oauthStartedAt, isLoading, cloudWorkspaces } = state;
  // A confirmation made against a previous vault or login must not execute
  // on the new one. The opaque ID reveals neither the token nor the path.
  const scope = useMemo(() => crypto.randomUUID(), [
    root, single, local, binding && binding.workspaceId, syncToken, oauthUserCode, isDirty,
  ]);
  const identity = useMemo(() => crypto.randomUUID(), [syncToken, syncUsername, serviceUrl, single]);
  const currentIdentity = useRef(identity);
  currentIdentity.current = identity;
  const [details, setDetails] = useState<{
    identity: string; profile?: AccountDetails; profileStatus: SettingsAccountView["profileStatus"]; profileError?: string;
  }>();
  const requestId = useRef(0);
  const data = details?.identity === identity ? details : undefined;
  async function profile(change?: { name: string; email: string }) {
    if (!syncToken || single || data?.profileStatus === "saving" || (change && !data?.profile)) return;
    const id = ++requestId.current;
    setDetails({ identity, profile: data?.profile, profileStatus: change ? "saving" : "loading" });
    try {
      const response = await httpRequest(serviceUrl + "/api/me/profile", {
        method: change ? "PUT" : "GET", redirect: "error",
        headers: { Authorization: "Bearer " + syncToken, "Content-Type": "application/json" },
        body: change ? JSON.stringify({
          displayName: change.name !== data?.profile?.displayName ? change.name : undefined,
          email: change.email !== data?.profile?.email ? change.email : undefined,
        }) : undefined,
      });
      if (id !== requestId.current || currentIdentity.current !== identity) return;
      if (response.status === 401) {
        setDetails(undefined);
        await sync.disconnectAccount();
        dispatch({ type: "SET_STATUS", message: msg`Sign in again to continue.` });
        return;
      }
      const item = await response.json();
      if (id !== requestId.current || currentIdentity.current !== identity) return;
      if (!response.ok || !item.username || item.username !== syncUsername) {
        setDetails({ identity, profile: data?.profile, profileStatus: "error",
          profileError: ["invalid email", "email already in use", "display name too long"].includes(item.error) ? item.error : undefined });
        return;
      }
      setDetails({ identity, profile: { displayName: item.displayName ?? "", email: item.email ?? "",
        emailVerified: !!item.emailVerified }, profileStatus: change ? "saved" : "ready" });
    } catch {
      if (id === requestId.current && currentIdentity.current === identity) setDetails({ identity, profile: data?.profile, profileStatus: "error" });
    }
  }
  const view = useMemo<SettingsAccountView | null>(() => single ? null : ({
    username: syncToken ? syncUsername : "",
    profile: data?.profile, profileStatus: data?.profileStatus, profileError: data?.profileError,
    scope, serviceUrl, connected: !!syncToken, siteUrl: syncToken ? syncSiteUrl : "",
    userCode: oauthUserCode, startedAt: oauthStartedAt, loading: isLoading || busy, dirty: isDirty,
    pendingSync, failed,
    vault: root ? {
      name: name || root.split(/[\\/]/).pop() || "",
      local, binding: binding ? { workspaceId: binding.workspaceId, workspaceName: binding.workspaceName, workspaceRole: binding.workspaceRole } : null,
    } : null,
    workspaces: syncToken ? cloudWorkspaces.map(({ id, name, slug, role, documentCount, storageBudgetBytes }) =>
      ({ id, name, slug, role, documentCount, storageBudgetBytes })) : [],
  }), [single, scope, data, syncUsername, serviceUrl, syncToken, syncSiteUrl, oauthUserCode, oauthStartedAt, isLoading,
    isDirty, busy, pendingSync, failed, root, name, local, binding, cloudWorkspaces]);

  async function perform(request: SettingsRequest) {
    if (request.kind === "ready") {
      setSubscribed(true);
      if (subscribed) send(view);
      return;
    }
    if (!view || request.scope !== view.scope) return;
    setFailed(false);
    switch (request.kind) {
      case "profile":
        return profile();
      case "saveProfile":
        return profile(request);
      case "verifyEmail":
      case "security": {
        if (!syncToken) return;
        const target = new URL(serviceUrl);
        if (target.username || target.password || (target.protocol !== "https:" &&
          !(target.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(target.hostname)))) {
          setFailed(true);
          return;
        }
        const url = new URL("/settings/security", target);
        url.searchParams.set("user", syncUsername);
        if (request.kind === "verifyEmail") url.searchParams.set("section", "email");
        return openUrl(url.href);
      }
      case "endpoint":
        if (!syncToken && !isLoading && !oauthUserCode) dispatch({ type: "SET_SERVICE_URL", url: request.url });
        break;
      case "login":
        if (!syncToken && !isLoading && await sync.startBrowserOAuth(request.url) === undefined) setFailed(true);
        break;
      case "cancel":
        return sync.cancelBrowserOAuth();
      case "reopen":
        if (oauthUserCode) return sync.reopenBrowser();
        break;
      case "logout":
        if (syncToken) return sync.disconnectAccount();
        break;
      case "sync":
        if (root && syncToken && binding && !isLoading) return runExclusive(() => sync.syncWorkspaceToWeb({ propagateError: true }));
        break;
      case "start":
        if (!root || isLoading || binding) return;
        return start();
      case "disconnect":
        if (binding && root && !isLoading) return runExclusive(sync.disconnectWorkspace);
        break;
      case "bind": {
        const ws = cloudWorkspaces.find(item => item.id === request.id);
        if (ws && root && syncToken && !isLoading) return runExclusive(() => sync.bindCurrentVaultToWorkspace(ws));
        break;
      }
    }
  }

  const handle = (request: SettingsRequest) => {
    void perform(request).catch(error => {
      setFailed(true);
      if (!String(error).includes("UNPUSHED_CHANGES")) dispatch({ type: "SET_STATUS", message: msg`Operation failed: ${String(error)}` });
    });
  };
  const latest = useRef(handle);
  latest.current = handle;
  useEffect(() => {
    if (!isTauriRuntime()) return;
    const requests = listen<SettingsRequest>("settings-account-request", e => latest.current(e.payload), { target: "main" });
    const closed = listen("settings-closed", () => setSubscribed(false), { target: "main" });
    return () => {
      void requests.then(stop => stop());
      void closed.then(stop => stop());
    };
  }, []);
  useEffect(() => {
    if (subscribed) send(view);
  }, [view, subscribed]);
  return { view, onAction: (action: SettingsAccountAction) => latest.current({ ...action, scope }) };
}

function send(view: SettingsAccountView | null) {
  // No broadcast or storage. Only the settings webview needs the display data.
  void emitTo("preferences", "settings-account-view", view).catch(() => {
    // The preferences window may already have closed.
  });
}

export function useRemoteSettingsAccount() {
  const [view, setView] = useState<SettingsAccountView | null>(null);
  const [error, setError] = useState(false);
  function request(payload: SettingsRequest) {
    void invoke("settings_account_request", { request: payload }).catch(() => setError(true));
  }
  useEffect(() => {
    let disposed = false;
    const ready = listen<SettingsAccountView | null>("settings-account-view", e => {
      setView(e.payload);
      setError(false);
    }, { target: "preferences" });
    void ready.then(() => {
      if (!disposed) request({ kind: "ready" });
    }).catch(() => setError(true));
    return () => {
      disposed = true;
      void ready.then(stop => stop(), () => {});
    };
  }, []);
  return { view, error, onAction: (action: SettingsAccountAction) => {
    if (view) request({ ...action, scope: view.scope });
  } };
}
