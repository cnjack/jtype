import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAppState } from "../app/AppState";
import type { useCloudSync } from "./useCloudSync";

// Both the first-vault prompt and Settings can initiate this workflow.
// A later, independent login must never resume a failed sync request.
export function useStartVaultSync(sync: ReturnType<typeof useCloudSync>) {
  const state = useAppState();
  const root = state.workspace?.rootPath;
  const binding = state.vaultBindings.find(item => item.localVaultPath === root);
  const enabled = root && state.vaultSettings[root]?.cloudSyncEnabled;
  const server = state.serviceUrl.trim().replace(/\/$/, "");
  const target = useMemo(() => Symbol(), [root, server, enabled, binding?.workspaceId]);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState<{ target: symbol; token?: string }>();
  const active = useRef(false);
  const [busy, setBusy] = useState(false);

  // Two actions can reach the main window before it has rendered the
  // disabled controls in the other webview. Never queue a second binding.
  const runExclusive = useCallback(async (operation: () => Promise<unknown>) => {
    if (active.current) return;
    active.current = true;
    setBusy(true);
    setFailed(false);
    try {
      if (await operation() === false) setFailed(true);
    } finally {
      active.current = false;
      setBusy(false);
    }
  }, []);

  function start() {
    if (!root || state.isLoading || pending || state.oauthUserCode) return;
    if (state.syncToken) return runExclusive(sync.autoCreateAndBindWorkspace);
    return runExclusive(async () => {
      const attempt = { target };
      setPending(attempt);
      const token = await sync.startBrowserOAuth();
      setPending(current => current !== attempt ? current : token ? { target, token } : undefined);
      return token !== undefined;
    });
  }

  useEffect(() => {
    if (!pending) return;
    if (target !== pending.target) {
      setPending(undefined);
    } else if (!busy && pending.token && state.syncToken) {
      setPending(undefined);
      if (pending.token === state.syncToken) void runExclusive(sync.autoCreateAndBindWorkspace);
    }
  }, [pending, target, state.syncToken, busy, runExclusive, sync.autoCreateAndBindWorkspace]);

  return { pending: !!pending && pending.target === target, start, failed, setFailed, busy, runExclusive };
}
