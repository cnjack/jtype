import { expect, type Page } from "@playwright/test";

// Run the two actual React entry points. This test-only bus stands in for
// Tauri's targeted events, separate from the app's preferences channel.
function settingsIpc(label: "main" | "preferences") {
  type Handler = (event: unknown) => void;
  const platform = (window as unknown as { __TAURI_INTERNALS__?: {
    transformCallback: (handler: Handler) => number;
    unregisterCallback: (id: number) => void;
    invoke: (cmd: string, args: Record<string, unknown>) => Promise<unknown>;
  } }).__TAURI_INTERNALS__;
  const bus = new BroadcastChannel("test.settings.ipc");
  const callbacks = new Map<number, Handler>();
  const listeners = new Map<string, number>();
  let next = 0;
  bus.onmessage = ({ data }) => {
    if (data.target !== label) return;
    const id = listeners.get(data.event);
    if (id !== undefined) callbacks.get(id)?.({ ...data, id });
  };
  const reads: string[] = [];
  if (label === "preferences") {
    const get = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key) {
      reads.push(key);
      return get.call(this, key);
    };
  }
  const views: unknown[] = [];
  Object.assign(window, {
    __SETTINGS_VIEWS__: views,
    __SETTINGS_READS__: reads,
    __TAURI_EVENT_PLUGIN_INTERNALS__: { unregisterListener: () => {} },
    __TAURI_INTERNALS__: {
      ...platform,
      metadata: { currentWindow: { label }, currentWebview: { label } },
      transformCallback(fn: Handler) {
        const id = platform?.transformCallback(fn) ?? ++next;
        callbacks.set(id, fn);
        return id;
      },
      unregisterCallback(id: number) {
        callbacks.delete(id);
        platform?.unregisterCallback(id);
      },
      async invoke(cmd: string, args: Record<string, unknown>) {
        if (cmd === "plugin:event|listen") {
          listeners.set(String(args.event), Number(args.handler));
          return platform?.invoke(cmd, args) ?? args.handler;
        }
        if (cmd === "plugin:event|unlisten") return null;
        if (label === "main") {
          if (cmd === "open_settings_window") {
            document.body.dataset.opens = String(Number(document.body.dataset.opens || 0) + 1);
            return;
          }
          if (cmd === "plugin:event|emit_to") {
            const target = (args.target as { label: string }).label;
            if (args.event === "settings-account-view") views.push(args.payload);
            bus.postMessage({ ...args, target });
            return;
          }
          return platform!.invoke(cmd, args);
        }
        if (cmd === "settings_account_request") {
          bus.postMessage({ event: "settings-account-request", target: "main", payload: args.request });
          return;
        }
        if (cmd === "cli_status") return { installed: true, version: "test-cli", onPath: true };
        if (cmd === "uninstall_cli") {
          document.body.dataset.uninstall = String(Number(document.body.dataset.uninstall || 0) + 1);
          await new Promise(resolve => window.addEventListener("finish-cli", resolve, { once: true }));
          return { installed: false };
        }
        if (cmd === "close_settings_window") {
          document.body.dataset.closed = "yes";
          bus.postMessage({ event: "settings-closed", target: "main" });
          return;
        }
        throw new Error(`Unexpected settings command: ${cmd}`);
      },
    },
  });
}

export async function enableSettingsWindow(page: Page) {
  await page.addInitScript(settingsIpc, "main");
  await page.reload();
}

export async function openSettingsWindow(page: Page, count = 1) {
  await expect(page.locator("body")).toHaveAttribute("data-opens", String(count));
  const settings = await page.context().newPage();
  await settings.addInitScript(settingsIpc, "preferences");
  await settings.setViewportSize({ width: 1060, height: 820 });
  await settings.goto("/");
  return settings;
}

export async function assertIsolated(page: Page, settings: Page) {
  const views = await page.evaluate(() =>
    (window as unknown as { __SETTINGS_VIEWS__: unknown[] }).__SETTINGS_VIEWS__);
  const reads = await settings.evaluate(() =>
    (window as unknown as { __SETTINGS_READS__: string[] }).__SETTINGS_READS__);
  expect(reads.filter(name => /^jtype\.(sync\.|lastWorkspacePath|lastFilePath)/.test(name))).toEqual([]);
  expect(views.length).toBeGreaterThan(0);
  expect(JSON.stringify(views)).not.toMatch(/test-token|device-e2e|deviceCode|C:\/workspace|Hello from workspace/i);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(settings.locator("body")).not.toHaveAttribute("data-closed", "yes");
}
