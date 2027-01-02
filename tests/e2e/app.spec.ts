import { checkFragment, checkLongSplit, checkTreeEnd, deepSetup, longIntro } from "./performance";
import { checkUndoneRecovery, checkRecovery, clipboard } from "./recovery";
import { assertIsolated, enableSettingsWindow, openSettingsWindow } from "./desktopSettings";
import { checkReading, checkTabOverflow, longTabs, sampleNote } from "./reading";
import { editTasks, toggled } from "./markdownTasks";
import { checkLocalizedPropertyLabels, checkNoteProperties } from "./noteProperties";
import { checkAppearance, checkPdfZoom } from "./appearance";
import { expect, test } from "@playwright/test";

declare global {
  interface Window {
    __NATIVE_MENU__?: Record<string, string>;
    __E2E_FS__: Record<string, string>;
    __E2E_PDF__?: number[];
    __E2E_TREE_SIZE__?: number;
    __E2E_IMAGE_READY__?: () => void;
    __REQUEST_CLOSE__: () => void;
    __CLOSE_TRACE__: string[];
    __RELEASE_HISTORY__: () => void;
    __DROP_PDF__: () => void;
    __RELEASE_IMPORT__?: () => void;
    __VAULT_CHANGED__: () => void;
    __DELAY_REFRESH__?: boolean;
    __RELEASE_REFRESH__?: () => void;
    __NEXT_VAULT__?: string;
    __DEFER_READ__?: string;
    __RELEASE_READ__?: () => void;
    __REJECT_READ__?: () => void;
    __SYNC_REQUESTS__: unknown[];
    __SYNC_BASES__: Record<string, string>;
    __SYNC_FOLDER_BASES__: string[];
    __SYNC_PUSH_ERROR__: string | null;
    __BOARD_WRITE_REQUESTS__: Array<{ path: string; content: string }>;
    __DEFER_BOARD_READS__: boolean;
    __DEFER_BOARD_SCANS__: boolean;
    __BOARD_READ_COUNT__: number;
    __BOARD_SCAN_COUNT__: number;
    __RELEASE_BOARD_READS__: () => void;
    __RELEASE_BOARD_SCANS__: () => void;
    __TRASH_METADATA__: {
      lastSyncedClock: number;
      pendingTrashOps: Array<{ type: string; trashId?: string }>;
    };
    __VAULT_BINDINGS__: unknown[];
    __VAULT_SETTINGS__: Record<string, { cloudSyncEnabled: boolean; syncPromptDismissedAt: string | null; syncDisabledPermanently: boolean }>;
  }
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const files: Record<string, string> = {
      "C:/workspace/intro.md": "# Intro\n\nHello from workspace.",
      "C:/workspace/guides/setup.md": "# Setup\n\nInstall and run.",
      "C:/workspace/roadmap.board": JSON.stringify({
        id: "roadmap",
        title: "Product roadmap",
        columns: [
          { key: "todo", name: "To do" },
          { key: "doing", name: "Doing" },
          { key: "done", name: "Done" },
        ],
        doneColumn: "done",
      }),
    };

    const workspace = {
      rootPath: "C:/workspace",
      name: "workspace",
      metadataCreated: false,
      entries: [
        {
          name: ".jtype",
          path: "C:/workspace/.jtype",
          relativePath: ".jtype",
          kind: "folder",
          children: [],
        },
        {
          name: "guides",
          path: "C:/workspace/guides",
          relativePath: "guides",
          kind: "folder",
          children: [
            {
              name: "setup.md",
              path: "C:/workspace/guides/setup.md",
              relativePath: "guides/setup.md",
              kind: "markdown",
              children: [],
            },
          ],
        },
        {
          name: "roadmap.board",
          path: "C:/workspace/roadmap.board",
          relativePath: "roadmap.board",
          kind: "board",
          children: [],
        },
        {
          name: "intro.md",
          path: "C:/workspace/intro.md",
          relativePath: "intro.md",
          kind: "markdown",
          children: [],
        },
      ],
    };

    const callbacks = new Map<number, (event: unknown) => void>();
    let callbackId = 0;
    let eventId = 0;
    const pendingBoardReads: Array<() => void> = [];
    const pendingBoardScans: Array<() => void> = [];
    const trashItems: Array<{ trashId: string; relativePath: string; name: string; trashedAt: number; content: string }> = [];
    const workspaceSnapshot = () => {
      const vault = JSON.parse(JSON.stringify(workspace));
      for (let i = 0; i < (window.__E2E_TREE_SIZE__ ?? 0); ++i) {
        const name = "z" + String(i).padStart(4, "0") + ".md";
        vault.entries.push({ name, path: "C:/workspace/" + name, relativePath: name, kind: "markdown", children: [] });
      }
      if (window.__E2E_FS__["C:/workspace/chart.mmd"]) vault.entries.push({
        name: "chart.mmd", path: "C:/workspace/chart.mmd", relativePath: "chart.mmd", kind: "diagram", children: [],
      });
      if (window.__E2E_PDF__) vault.entries.push({
        name: "sample.pdf", path: "C:/workspace/sample.pdf", relativePath: "sample.pdf", kind: "asset", children: [],
      });
      return vault;
    };
    const removeWorkspaceEntry = (entries: Array<{ relativePath: string; path: string; children: unknown[] }>, relativePath: string): boolean => {
      const index = entries.findIndex((entry) => entry.relativePath === relativePath);
      if (index >= 0) {
        entries.splice(index, 1);
        return true;
      }
      return entries.some((entry) => removeWorkspaceEntry(entry.children as Array<{ relativePath: string; path: string; children: unknown[] }>, relativePath));
    };
    const hasWorkspaceEntry = (entries: Array<{ relativePath: string; children: unknown[] }>, relativePath: string): boolean =>
      entries.some((entry) =>
        entry.relativePath === relativePath ||
        hasWorkspaceEntry(entry.children as Array<{ relativePath: string; children: unknown[] }>, relativePath),
      );

    Object.assign(window, {
      isTauri: true,
      __E2E_FS__: files,
      __CLOSE_TRACE__: [],
      __SYNC_REQUESTS__: [],
      __SYNC_BASES__: {},
      __SYNC_FOLDER_BASES__: [],
      __SYNC_PUSH_ERROR__: null,
      __BOARD_WRITE_REQUESTS__: [],
      __DEFER_BOARD_READS__: false,
      __DEFER_BOARD_SCANS__: false,
      __BOARD_READ_COUNT__: 0,
      __BOARD_SCAN_COUNT__: 0,
      __RELEASE_BOARD_READS__: () => {
        window.__DEFER_BOARD_READS__ = false;
        pendingBoardReads.splice(0).forEach((resolve) => resolve());
      },
      __RELEASE_BOARD_SCANS__: () => {
        window.__DEFER_BOARD_SCANS__ = false;
        pendingBoardScans.splice(0).forEach((resolve) => resolve());
      },
      __TRASH_METADATA__: { lastSyncedClock: 0, pendingTrashOps: [] },
      __VAULT_BINDINGS__: [],
      __VAULT_SETTINGS__: {
        "C:/workspace": {
          cloudSyncEnabled: true,
          syncPromptDismissedAt: new Date().toISOString(),
          syncDisabledPermanently: false,
        },
      },
      __TAURI_EVENT_PLUGIN_INTERNALS__: {
        unregisterListener: () => undefined,
      },
      __TAURI_INTERNALS__: {
        metadata: {
          currentWindow: { label: "main" },
          currentWebview: { label: "main" },
        },
        transformCallback: (callback: (event: unknown) => void) => {
          callbacks.set(++callbackId, callback);
          return callbackId;
        },
        unregisterCallback: (id: number) => callbacks.delete(id),
        convertFileSrc: (path: string) => path,
        invoke: async (cmd: string, args: Record<string, unknown>) => {
          if (cmd === "initial_open_paths") {
            return JSON.parse((window as unknown as { __INITIAL_OPEN_PATHS_JSON__?: string }).__INITIAL_OPEN_PATHS_JSON__ ?? "[]");
          }
          if (cmd === "load_cloud_profile") {
            return { serverUrl: "http://localhost:13345", username: "", siteUrl: "", token: "", deviceId: "dev_e2e" };
          }
          if (cmd === "save_cloud_profile") return args.profile;
          if (cmd === "list_vault_bindings") return window.__VAULT_BINDINGS__;
          if (cmd === "bind_cloud_workspace") {
            const binding = args.binding as { workspaceId: string; localVaultPath: string };
            window.__VAULT_BINDINGS__ = [
              ...window.__VAULT_BINDINGS__
                .filter((item) => (item as { workspaceId: string }).workspaceId !== binding.workspaceId)
                .filter((item) => (item as { localVaultPath: string }).localVaultPath !== binding.localVaultPath),
              args.binding,
            ];
            return window.__VAULT_BINDINGS__;
          }
          if (cmd === "unbind_cloud_workspace") {
            window.__VAULT_BINDINGS__ = window.__VAULT_BINDINGS__.filter(
              (item) => {
                const binding = item as { workspaceId: string; localVaultPath: string };
                return !(binding.workspaceId === args.workspaceId && binding.localVaultPath === args.vaultPath);
              },
            );
            window.__SYNC_BASES__ = {};
            return null;
          }
          if (cmd === "clear_sync_bases") {
            window.__SYNC_BASES__ = {};
            return null;
          }
          if (cmd === "load_vault_settings") {
            return window.__VAULT_SETTINGS__[String(args.vaultPath)] ?? null;
          }
          if (cmd === "save_vault_settings") {
            window.__VAULT_SETTINGS__[String(args.vaultPath)] = args.settings as { cloudSyncEnabled: boolean; syncPromptDismissedAt: string | null; syncDisabledPermanently: boolean };
            return null;
          }
          if (cmd === "open_default_vault") return { ...workspaceSnapshot(), rootPath: "C:/Users/Jack/Documents/.jtype", name: ".jtype", metadataCreated: true };
          if (cmd === "plugin:event|listen") {
            const id = ++eventId;
            if (args.event === "tauri://drag-drop") {
              window.__DROP_PDF__ = () => callbacks.get(Number(args.handler))!({
                id, event: args.event, payload: { paths: ["C:/downloads/sample.pdf"], position: { x: 0, y: 0 } },
              });
            }
            if (args.event === "vault-file-changed") {
              window.__VAULT_CHANGED__ = () => callbacks.get(Number(args.handler))!({ id, event: args.event, payload: [] });
            }
            if (args.event === "tauri://close-requested") {
              window.__REQUEST_CLOSE__ = () => callbacks.get(Number(args.handler))!({ id, event: args.event, payload: null });
            }
            return id;
          }
          if (cmd === "plugin:window|close") {
            window.__CLOSE_TRACE__.push("close");
            window.__REQUEST_CLOSE__();
            return null;
          }
          if (cmd === "plugin:window|destroy") {
            window.__CLOSE_TRACE__.push("destroy");
            return null;
          }
          if (cmd === "plugin:event|unlisten") return null;
          if (cmd === "plugin:updater|check") return null;
          if (cmd === "plugin:dialog|open") {
            const options = args.options as { directory?: boolean };
            return options.directory ? (window.__NEXT_VAULT__ ?? "C:/workspace") : "C:/workspace/intro.md";
          }
          if (cmd === "plugin:dialog|save") {
            // "Save as" used by the draft flow when no workspace is open.
            const options = args.options as { defaultPath?: string };
            const name = (options.defaultPath ?? "Untitled.md").replace(/\\/g, "/");
            const path = /^[a-z]:/i.test(name) ? name : name.includes("/") ? `C:${name.startsWith("/") ? "" : "/"}${name}` : `C:/workspace/${name}`;
            return path;
          }
          if (cmd === "read_text_file") return window.__E2E_FS__[String(args.path)];
          if (cmd === "read_binary_file" && args.path === "C:/workspace/sample.pdf" && window.__E2E_PDF__) {
            return Uint8Array.from(window.__E2E_PDF__).buffer;
          }
          if (cmd === "read_binary_file" && /\/(slow|fast)\.png$/.test(String(args.path))) {
            if (String(args.path).endsWith("/slow.png")) await new Promise<void>(resolve => { window.__E2E_IMAGE_READY__ = resolve; });
            return new Uint8Array([1, 2, 3]).buffer;
          }
          if (cmd === "import_external_paths") {
            await new Promise<void>(done => { window.__RELEASE_IMPORT__ = done; });
            return [workspaceSnapshot(), ["sample.pdf"]];
          }
          if (cmd === "open_workspace") {
            if (window.__DELAY_REFRESH__) {
              window.__DELAY_REFRESH__ = false;
              await new Promise<void>(done => { window.__RELEASE_REFRESH__ = done; });
            }
            if (args.path === "C:/second") return { ...workspaceSnapshot(), rootPath: args.path, name: "second", files: [] };
            if (args.path === "C:/missing") throw new Error("Vault unavailable");
            return workspaceSnapshot();
          }
          if (cmd === "read_board_file") {
            window.__BOARD_READ_COUNT__ += 1;
            if (window.__DEFER_BOARD_READS__) {
              await new Promise<void>((resolve) => pendingBoardReads.push(resolve));
            }
            return files[String(args.path)] ?? "";
          }
          if (cmd === "write_board_file") {
            const path = String(args.path);
            const content = String(args.content);
            window.__BOARD_WRITE_REQUESTS__.push({ path, content });
            files[path] = content;
            return null;
          }
          if (cmd === "scan_board_cards") {
            window.__BOARD_SCAN_COUNT__ += 1;
            if (window.__DEFER_BOARD_SCANS__) {
              await new Promise<void>((resolve) => pendingBoardScans.push(resolve));
            }
            return [
              {
                relativePath: "roadmap/desktop-card.md",
                path: "C:/workspace/roadmap/desktop-card.md",
                title: "Desktop card",
                status: "todo",
                position: 0,
                priority: "high",
                assignee: "Jack",
                tags: ["desktop"],
                body: "Verify the desktop board.",
              },
            ];
          }
          if (cmd === "scan_card_templates") return [];
          if (cmd === "read_markdown_file") {
            if (args.path === "C:/workspace/removed.md") throw new Error("Note has moved");
            if (window.__DEFER_READ__ === args.path) await new Promise<void>((resolve, reject) => {
              window.__RELEASE_READ__ = resolve;
              window.__REJECT_READ__ = () => reject(new Error("Delayed read failed"));
            });
            return files[String(args.path)] ?? "";
          }
          if (cmd === "create_vault_note") {
            const path = args.rootPath + "/" + args.relativePath;
            if (path in files) {
              if (!args.daily && files[path] !== args.content) throw new Error("Already exists");
            } else {
              if (args.readOnly) throw new Error("Read only");
              files[path] = String(args.content);
              workspace.entries.push({name: String(args.relativePath), relativePath: String(args.relativePath), path, kind: "markdown", children: []});
            }
            return;
          }
          if (cmd === "write_markdown_file") {
            const path = String(args.path);
            if (args.createOnly && path in files) throw new Error("Already exists");
            if (args.expectedContent !== undefined && files[path] !== args.expectedContent && files[path] !== args.content) return false;
            files[path] = String(args.content);
            return true;
          }
          if (cmd === "load_sync_bases") return window.__SYNC_BASES__;
          if (cmd === "save_sync_bases") {
            const docs = args.documents as Array<{ relativePath: string; content: string }>;
            for (const doc of docs) window.__SYNC_BASES__[doc.relativePath] = doc.content;
            return null;
          }
          if (cmd === "delete_sync_bases") {
            const relativePaths = args.relativePaths as string[];
            for (const relativePath of relativePaths) delete window.__SYNC_BASES__[relativePath];
            return null;
          }
          if (cmd === "load_sync_folder_bases") return window.__SYNC_FOLDER_BASES__;
          if (cmd === "save_sync_folder_bases") {
            window.__SYNC_FOLDER_BASES__ = [...(args.folders as string[])];
            return null;
          }
          if (cmd === "delete_sync_folder_bases") {
            const relativePaths = new Set(args.relativePaths as string[]);
            window.__SYNC_FOLDER_BASES__ = window.__SYNC_FOLDER_BASES__.filter((path) => !relativePaths.has(path));
            return null;
          }
          if (cmd === "load_trash_metadata_cmd") return window.__TRASH_METADATA__;
          if (cmd === "save_trash_metadata_cmd") {
            window.__TRASH_METADATA__ = args.metadata as typeof window.__TRASH_METADATA__;
            return null;
          }
          if (cmd === "create_workspace_entry") {
            const relativePath = String(args.relativePath);
            const path = `C:/workspace/${relativePath}`;
            files[path] = "";
            workspace.entries.push({
              name: relativePath.split("/").pop() ?? relativePath,
              path,
              relativePath,
              kind: "markdown",
              children: [],
            });
            return workspaceSnapshot();
          }
          if (cmd === "rename_workspace_entry") {
            const from = String(args.fromRelativePath);
            const to = String(args.toRelativePath);
            const oldPath = "C:/workspace/" + from;
            const nextPath = "C:/workspace/" + to;
            const edits = args.edits as Array<{relativePath: string; before: string; after: string}>;
            if (files[nextPath] !== undefined || files[oldPath] === undefined) throw new Error("collision");
            for (const e of edits) if (files["C:/workspace/" + e.relativePath] !== e.before) throw new Error("stale");
            if (args.validateOnly) return workspaceSnapshot();
            for (const e of edits) files["C:/workspace/" + e.relativePath] = e.after;
            files[nextPath] = files[oldPath];
            delete files[oldPath];
            const node = workspace.entries.find(n => n.relativePath === from);
            if (node) Object.assign(node, { name: to, relativePath: to, path: nextPath });
            return workspaceSnapshot();
          }
          if (cmd === "delete_workspace_entry") return workspaceSnapshot();
          if (cmd === "trash_workspace_entry") {
            const relativePath = String(args.relativePath);
            const path = `C:/workspace/${relativePath}`;
            const content = files[path] ?? "";
            delete files[`C:/workspace/${relativePath}`];
            removeWorkspaceEntry(workspace.entries, relativePath);
            trashItems.push({
              trashId: `${Date.now()}/${relativePath}`,
              relativePath,
              name: relativePath.split("/").pop() ?? relativePath,
              trashedAt: Math.floor(Date.now() / 1000),
              content,
            });
            return workspaceSnapshot();
          }
          if (cmd === "list_workspace_trash") {
            return trashItems.map(({ content: _content, ...item }) => item);
          }
          if (cmd === "restore_workspace_trash") {
            const trashId = String(args.trashId);
            const index = trashItems.findIndex((item) => item.trashId === trashId);
            if (index >= 0) {
              const [item] = trashItems.splice(index, 1);
              const path = `C:/workspace/${item.relativePath}`;
              files[path] = item.content;
              workspace.entries.push({
                name: item.name,
                path,
                relativePath: item.relativePath,
                kind: "markdown",
                children: [],
              });
            }
            return workspaceSnapshot();
          }
          if (cmd === "empty_workspace_trash") {
            trashItems.splice(0, trashItems.length);
            return workspaceSnapshot();
          }
          if (cmd === "export_static_site") {
            return { outputDir: "C:/workspace/.jtype/dist", pages: ["intro.html", "guides/setup.html"] };
          }
          if (cmd === "validate_workspace") {
            return { errors: [], warnings: [] };
          }
          if (cmd === "plugin:opener|open_path") return null;
          if (cmd === "plugin:opener|open_url") {
            document.body.dataset.openUrl = String(args.url);
            return null;
          }
          if (cmd === "build_ai_index") {
            return { outputFile: "C:/workspace/.jtype/ai-context.jsonl", documents: 2, chunks: 2, links: 1, assets: 1 };
          }
          if (cmd === "collect_sync_documents") {
            return Object.entries(files)
              .filter(([path]) => path.startsWith("C:/workspace/") && path.endsWith(".md"))
              .map(([path, content]) => {
                const relativePath = path.slice("C:/workspace/".length);
                const title = relativePath === "intro.md" ? "Intro" : "Setup";
                return { relativePath, title, status: "published", content };
              });
          }
          if (cmd === "collect_sync_folders") {
            const collectFolders = (entries: Array<{ relativePath: string; kind: string; children: unknown[] }>): Array<{ relativePath: string }> =>
              entries.flatMap((entry) => [
                ...(entry.kind === "folder" && entry.relativePath !== ".jtype" ? [{ relativePath: entry.relativePath }] : []),
                ...collectFolders(entry.children as Array<{ relativePath: string; kind: string; children: unknown[] }>),
              ]);
            return collectFolders(workspace.entries);
          }
          if (cmd === "apply_cloud_documents") {
            const docs = args.documents as { relativePath: string; content: string }[];
            for (const doc of docs) {
              files[`C:/workspace/${doc.relativePath}`] = doc.content;
              if (!hasWorkspaceEntry(workspace.entries, doc.relativePath)) {
                workspace.entries.push({
                  name: doc.relativePath.split("/").pop() ?? doc.relativePath,
                  path: `C:/workspace/${doc.relativePath}`,
                  relativePath: doc.relativePath,
                  kind: "markdown",
                  children: [],
                });
              }
            }
            return { workspace: workspaceSnapshot(), writtenPaths: docs.map((doc) => doc.relativePath) };
          }
          if (cmd === "apply_deleted_cloud_folders") return workspaceSnapshot();
          if (cmd === "collect_asset_paths") return [];
          if (cmd === "load_asset_sync_state") return { clock: 0, bases: {} };
          if (cmd === "save_asset_sync_state") return null;
          if (cmd === "start_cloud_listener" || cmd === "stop_cloud_listener" || cmd === "cloud_ws_send") return null;
          if (cmd === "update_settings_language") {
            window.__NATIVE_MENU__ = args.labels as Record<string, string>;
            return null;
          }
          throw new Error(`Unhandled invoke: ${cmd}`);
        },
      },
    });

    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith("/api/me/profile")) {
        if (document.body.dataset.expired) return Response.json({}, { status: 401 });
        if (init?.method === "PUT") {
          const patch = JSON.parse(String(init.body));
          document.body.dataset.accountUpdate = JSON.stringify(patch);
          Object.assign(account, patch);
        }
        return Response.json(account);
      }
      if (url.endsWith("/api/register") || url.endsWith("/api/login")) {
        return new Response(
          JSON.stringify({
            token: "test-token",
            username: "jack",
            siteUrl: "http://localhost:8080/u/jack/workspace",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.endsWith("/api/oauth/device/start")) {
        return new Response(
          JSON.stringify({
            deviceCode: "device-e2e",
            userCode: "123456",
            verificationUrl: "http://localhost:13345/oauth/device?code=123456",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.endsWith("/api/oauth/device/poll")) {
        return new Response(
          JSON.stringify({
            token: "test-token",
            username: "jack",
            siteUrl: "http://localhost:8080/u/jack/workspace",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.endsWith("/api/v1/workspaces")) {
        if (init?.method === "POST") {
          const body = JSON.parse(String(init.body ?? "{}")) as { name?: string };
          return new Response(
            JSON.stringify({
              id: "workspace-e2e",
              name: body.name || "workspace",
              slug: "workspace",
              role: "owner",
              documentCount: 0,
              storageBudgetBytes: 1073741824,
              storageUsedBytes: 0,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } },
          );
        }
        return new Response(JSON.stringify({ workspaces: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url.endsWith("/api/sync/workspace")) {
        window.__SYNC_REQUESTS__.push(JSON.parse(String(init?.body)));
        return new Response(
          JSON.stringify({
            workspaceId: "workspace-e2e",
            workspaceName: "workspace",
            documentCount: 2,
            siteUrl: "http://localhost:8080/u/jack/workspace",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/sync/pull")) {
        return new Response(
          JSON.stringify({ workspaceId: "workspace-e2e", documents: [], deletedPaths: [], conflicts: [] }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/sync/push")) {
        if (window.__SYNC_PUSH_ERROR__) {
          return new Response(window.__SYNC_PUSH_ERROR__, { status: 500 });
        }
        window.__SYNC_REQUESTS__.push(JSON.parse(String(init?.body)));
        return new Response(
          JSON.stringify({
            workspaceId: "workspace-e2e",
            accepted: 2,
            documents: [
              {
                relativePath: "intro.md",
                title: "Intro",
                status: "published",
                content: "# Intro\n\nHello from workspace.",
                contentHash: "abc123",
                versionId: "v1",
                updatedClock: 1,
                mergeStatus: "accepted",
              },
              {
                relativePath: "guides/setup.md",
                title: "Setup",
                status: "published",
                content: "# Setup\n\nInstall and run.",
                contentHash: "def456",
                versionId: "v2",
                updatedClock: 2,
                mergeStatus: "accepted",
              },
            ],
            conflicts: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/manifest")) {
        return new Response(JSON.stringify({ documents: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents$/) && (!init?.method || init.method === "GET")) {
        const documents = Object.keys(files)
          .filter((path) => path.startsWith("C:/workspace/") && path.endsWith(".md"))
          .map((path, index) => ({
            id: `doc-${index + 1}`,
            relativePath: path.slice("C:/workspace/".length),
          }));
        return new Response(JSON.stringify(documents), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (
        url.match(/\/api\/v1\/workspaces\/[^/]+\/documents\/[^/]+\/publish$/) &&
        (!init?.method || init.method === "GET")
      ) {
        const segments = new URL(url).pathname.split("/");
        return new Response(
          JSON.stringify({
            documentId: segments.at(-2),
            isPublished: false,
            publishedAt: null,
            currentHash: "",
            publishedHash: null,
            hasUnpublishedChanges: false,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/blobs?sinceClock=")) {
        return new Response(JSON.stringify([]), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      throw new Error(`Unhandled fetch: ${url}`);
    };
  });

  await page.goto("/");
});

async function delayNextWrite(page: import("@playwright/test").Page) {
  await page.evaluate(() => {
    const internals = (window as any).__TAURI_INTERNALS__;
    const invoke = internals.invoke;
    internals.invoke = async (cmd: string, args: Record<string, unknown>) => {
      if (cmd === "write_markdown_file" && !document.body.dataset.writing) {
        document.body.dataset.writing = "true";
        await new Promise<void>(resolve => window.addEventListener("finish-save", () => resolve(), { once: true }));
      }
      return invoke(cmd, args);
    };
  });
}

async function openWorkspace(page: import("@playwright/test").Page) {
  await page.locator("#welcome-open-folder").click();
}

async function openFile(page: import("@playwright/test").Page) {
  await expect(page.locator("#welcome-screen")).toBeVisible();
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("open markdown");
  await page.locator("#command-results").getByRole("button", { name: /Open Markdown file/ }).click();
}

async function openProfileSettings(page: import("@playwright/test").Page) {
  await page.locator("#sync-panel-button").click();
  await page.getByRole("menuitem", { name: "Profile" }).click();
}

// Start an in-memory draft via the command palette. We don't use Ctrl+N here
// because Chromium intercepts it as a browser-level "new window" shortcut and
// never delivers the keydown to the page. The Tauri desktop shell does not
// intercept it, so the binding itself is exercised manually.
async function createDraft(page: import("@playwright/test").Page) {
  // Wait for the app shell to render before firing the shortcut — pressing it
  // during the initial async startup (vault restore, etc.) is a no-op.
  await expect(page.locator("main")).toBeVisible();
  await page.keyboard.press("Control+Shift+P");
  const search = page.getByLabel("Search commands");
  await search.waitFor();
  await search.fill("untitled");
  await page.locator("#command-results").getByRole("button", { name: /untitled/i }).click();
}

test("opens a workspace and renders a markdown file", async ({ page }) => {
  await expect(page.locator("#welcome-screen")).toContainText("Create a vault or edit one Markdown file");
  await openWorkspace(page);
  await expect(page.locator("#workspace-name")).toHaveText("workspace");
  await expect(page.locator("#vault-home")).toBeVisible();
  await expect(page.locator("#open-folder")).toBeHidden();

  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();

  await expect(page.getByLabel("Markdown editor")).toHaveValue("# Intro\n\nHello from workspace.");
  await expect(page.locator("#preview")).toContainText("Hello from workspace.");
});

test("opens a desktop board and manages status columns from the shared toolbar", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /roadmap\.board/ }).click();

  await expect(page.getByText("Product roadmap")).toBeVisible();
  const swimlanes = page.getByLabel("Swimlanes", { exact: true });
  await expect(swimlanes.locator('option[value="status"]')).toHaveText("Swimlanes: Status");
  await page.getByRole("button", { name: "Manage statuses" }).click();

  const dialog = page.getByRole("dialog", { name: "Manage statuses" });
  await dialog.getByRole("button", { name: "Add status" }).click();
  await dialog.getByRole("textbox", { name: "Status name" }).fill("Review");
  await dialog.getByRole("button", { name: "Add", exact: true }).click();

  await expect
    .poll(async () =>
      page.evaluate(() => JSON.parse(window.__E2E_FS__["C:/workspace/roadmap.board"]).columns.map((column: { name: string }) => column.name)),
    )
    .toContain("Review");
  await expect(dialog).toBeHidden();
  await expect(page.locator('[data-col-key="review"]')).toBeVisible();

  const boardBeforePersonalChange = await page.evaluate(
    () => window.__E2E_FS__["C:/workspace/roadmap.board"],
  );
  await swimlanes.selectOption("priority");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const key = Object.keys(localStorage).find((item) => item.startsWith("jtype.board-view.v1:"));
        return key ? JSON.parse(localStorage.getItem(key) ?? "{}").groupBy : null;
      }),
    )
    .toBe("priority");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/roadmap.board"])).toBe(
    boardBeforePersonalChange,
  );

  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.locator("#workspace-sidebar").getByRole("button", { name: /roadmap\.board/ }).click();
  await expect(page.getByLabel("Swimlanes", { exact: true })).toHaveValue("priority");
  const card = page.locator('[data-card-id="C:/workspace/roadmap/desktop-card.md"]');
  const cardShell = card.locator("..");
  const target = page.locator('[data-col-key="urgent"]');
  const cardBox = await card.boundingBox();
  const targetBox = await target.boundingBox();
  expect(cardBox).not.toBeNull();
  expect(targetBox).not.toBeNull();

  await page.mouse.move(cardBox!.x + cardBox!.width / 2, cardBox!.y + cardBox!.height / 2);
  await page.mouse.down();
  await page.mouse.move(cardBox!.x + cardBox!.width / 2 + 8, cardBox!.y + cardBox!.height / 2, { steps: 4 });
  await expect(cardShell).toHaveClass(/opacity-40/);
  await page.mouse.move(targetBox!.x + targetBox!.width / 2, targetBox!.y + 80, { steps: 12 });
  await expect(target).toHaveClass(/border-brand\/40/);
  await page.mouse.up();

  await expect
    .poll(() =>
      page.evaluate(() => window.__E2E_FS__["C:/workspace/roadmap/desktop-card.md"] ?? ""),
    )
    .toContain("priority: urgent");
});

test("a failed desktop board refresh disables stale mutations until a valid snapshot loads", async ({ page }) => {
  const boardPath = "C:/workspace/roadmap.board";
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /roadmap\.board/ }).click();
  await expect(page.getByText("Product roadmap")).toBeVisible();

  const validBoard = await page.evaluate((path) => window.__E2E_FS__[path], boardPath);
  const invalidBoard = JSON.stringify({ id: "roadmap", title: "Broken", columns: "invalid" });

  // Leave a config mutation waiting for user confirmation. This models an old
  // UI action that started while the snapshot was still valid.
  const todoHeader = page.locator('[data-col-key="todo"] > div').first();
  await todoHeader.locator("button").nth(1).click();
  await page.getByRole("menuitem", { name: "Rename", exact: true }).click();
  const rename = page.getByRole("dialog", { name: "Rename column" });
  const renameInput = rename.locator("input");
  await expect(renameInput).toBeVisible();
  await renameInput.fill("Must not overwrite");

  // Simulate another process leaving the .board invalid, then invoke the real
  // toolbar refresh underneath the pending prompt.
  await page.evaluate(({ path, content }) => {
    window.__E2E_FS__[path] = content;
    const refresh = document.querySelector<HTMLButtonElement>('button[title="Refresh"]');
    if (!refresh) throw new Error("Board refresh button was not found");
    refresh.click();
  }, { path: boardPath, content: invalidBoard });

  await expect(page.getByText(/latest board snapshot could not be loaded/i)).toBeVisible();
  await expect(page.getByText("Desktop card", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage statuses" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "New card" })).toHaveCount(0);

  // Completing the already-open prompt must hit the dynamic writable guard,
  // not persist the stale config over the externally invalid document.
  await rename.getByRole("button", { name: "OK" }).click();
  await expect(renameInput).toBeHidden();
  await page.waitForTimeout(100);
  expect(await page.evaluate(() => window.__BOARD_WRITE_REQUESTS__)).toEqual([]);
  expect(await page.evaluate((path) => window.__E2E_FS__[path], boardPath)).toBe(invalidBoard);

  // A successful real refresh is the only transition that makes mutations
  // available again.
  await page.evaluate(
    ({ path, content }) => {
      window.__E2E_FS__[path] = content;
    },
    { path: boardPath, content: validBoard },
  );
  await page.getByRole("button", { name: "Refresh" }).click();
  await expect(page.getByText(/latest board snapshot could not be loaded/i)).toBeHidden();
  await expect(page.getByRole("button", { name: "Manage statuses" })).toBeVisible();

  await page.getByRole("button", { name: "Manage statuses" }).click();
  const recovered = page.getByRole("dialog", { name: "Manage statuses" });
  await recovered.getByRole("button", { name: "Add status" }).click();
  await recovered.getByRole("textbox", { name: "Status name" }).fill("Recovered");
  await recovered.getByRole("button", { name: "Add", exact: true }).click();

  await expect
    .poll(() => page.evaluate(() => window.__BOARD_WRITE_REQUESTS__.length))
    .toBe(1);
  await expect
    .poll(() =>
      page.evaluate((path) =>
        JSON.parse(window.__E2E_FS__[path]).columns.map((column: { name: string }) => column.name),
      boardPath),
    )
    .toContain("Recovered");
});

test("a desktop board refresh revokes write trust while config and cards are loading", async ({ page }) => {
  const boardPath = "C:/workspace/roadmap.board";
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /roadmap\.board/ }).click();
  await expect(page.getByText("Product roadmap")).toBeVisible();

  // Start a config edit against the current generation, but leave its prompt
  // open while an external writer changes the board document.
  const todoHeader = page.locator('[data-col-key="todo"] > div').first();
  await todoHeader.locator("button").nth(1).click();
  await page.getByRole("menuitem", { name: "Rename", exact: true }).click();
  const rename = page.getByRole("dialog", { name: "Rename column" });
  const renameInput = rename.locator("input");
  await renameInput.fill("Must stay stale");

  const baseline = await page.evaluate(() => ({
    reads: window.__BOARD_READ_COUNT__,
    scans: window.__BOARD_SCAN_COUNT__,
  }));
  await page.evaluate((path) => {
    const external = JSON.parse(window.__E2E_FS__[path]);
    external.title = "Concurrent roadmap";
    window.__E2E_FS__[path] = JSON.stringify(external);
    window.__DEFER_BOARD_READS__ = true;
    window.__DEFER_BOARD_SCANS__ = true;
    const refresh = document.querySelector<HTMLButtonElement>('button[title="Refresh"]');
    if (!refresh) throw new Error("Board refresh button was not found");
    refresh.click();
  }, boardPath);

  // Trust is revoked synchronously, before the deferred board read resolves.
  await expect
    .poll(() => page.evaluate(() => window.__BOARD_READ_COUNT__))
    .toBeGreaterThan(baseline.reads);
  await expect(page.getByRole("button", { name: "Manage statuses" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "New card" })).toHaveCount(0);

  // Completing an edit that began under the old generation must hit the
  // dynamic guard. It may request a recovery reload, but it cannot write.
  await rename.getByRole("button", { name: "OK" }).click();
  await expect(renameInput).toBeHidden();
  await page.waitForTimeout(50);
  expect(await page.evaluate(() => window.__BOARD_WRITE_REQUESTS__)).toEqual([]);

  // Releasing only the config read is not enough: the card scan is part of the
  // same snapshot generation, so the old UI remains read-only until it lands.
  await page.evaluate(() => window.__RELEASE_BOARD_READS__());
  await expect
    .poll(() => page.evaluate(() => window.__BOARD_SCAN_COUNT__))
    .toBeGreaterThan(baseline.scans);
  await expect(page.getByRole("button", { name: "Manage statuses" })).toHaveCount(0);
  expect(await page.evaluate(() => window.__BOARD_WRITE_REQUESTS__)).toEqual([]);

  await page.evaluate(() => window.__RELEASE_BOARD_SCANS__());
  await expect(page.getByText("Concurrent roadmap")).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage statuses" })).toBeVisible();
  expect(await page.evaluate(() => window.__BOARD_WRITE_REQUESTS__)).toEqual([]);

  // The successful latest generation restores mutations.
  await page.getByRole("button", { name: "Manage statuses" }).click();
  const recovered = page.getByRole("dialog", { name: "Manage statuses" });
  await recovered.getByRole("button", { name: "Add status" }).click();
  await recovered.getByRole("textbox", { name: "Status name" }).fill("Recovered after load");
  await recovered.getByRole("button", { name: "Add", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => window.__BOARD_WRITE_REQUESTS__.length))
    .toBe(1);
});

test("an initially invalid desktop board keeps a discoverable refresh path", async ({ page }) => {
  const boardPath = "C:/workspace/roadmap.board";
  const validBoard = await page.evaluate((path) => window.__E2E_FS__[path], boardPath);
  await page.evaluate((path) => {
    window.__E2E_FS__[path] = JSON.stringify({ id: "roadmap", columns: "invalid" });
  }, boardPath);

  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /roadmap\.board/ }).click();

  await expect(page.getByRole("alert")).toContainText(/latest board snapshot could not be loaded/i);
  const retry = page.getByRole("button", { name: "Refresh", exact: true });
  await expect(retry).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage statuses" })).toHaveCount(0);

  await page.evaluate(
    ({ path, content }) => {
      window.__E2E_FS__[path] = content;
    },
    { path: boardPath, content: validBoard },
  );
  await retry.click();

  await expect(page.getByText("Product roadmap")).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage statuses" })).toBeVisible();
});

test("opens an initial markdown file passed by the OS", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __INITIAL_OPEN_PATHS_JSON__?: string }).__INITIAL_OPEN_PATHS_JSON__ = JSON.stringify(["C:/workspace/intro.md"]);
  });
  await page.reload();

  await expect(page.locator("#workspace-sidebar")).toBeHidden();
  await expect(page.locator("#app-context-title")).toHaveText("Markdown file");
  await expect(page.getByLabel("Markdown editor")).toHaveValue("# Intro\n\nHello from workspace.");
  await expect(page.locator("#preview")).toContainText("Hello from workspace.");
});

test("opens the default vault from welcome", async ({ page }) => {
  await page.locator("#welcome-default-vault").click();
  await expect(page.locator("#workspace-name")).toHaveText(".jtype");
  await expect(page.locator("#vault-home")).toContainText("C:/Users/Jack/Documents/.jtype");
  await expect(page.locator("#operation-log")).toContainText("Default vault created");
});

test("edits and saves the current markdown file", async ({ page }) => {
  await openFile(page);
  await expect(page.locator("#workspace-sidebar")).toBeHidden();
  await expect(page.locator("#sync-panel-button")).toBeHidden();
  await expect(page.locator("#app-context-title")).toHaveText("Markdown file");
  await page.getByLabel("Markdown editor").fill("# Intro\n\nUpdated content.");

  await expect(page.getByText("Unsaved changes")).toBeVisible();
  await page.getByRole("button", { name: "Save" }).click();

  await expect(page.getByRole("button", { name: "No unsaved changes" })).toBeDisabled();
  await expect(page.locator("#operation-log")).toContainText("Saved intro.md.");
  const savedContent = await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"]);
  expect(savedContent).toBe("# Intro\n\nUpdated content.");
});

test("exports Markdown from the editor toolbar", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();

  await page.getByRole("button", { name: "Export", exact: true }).click();
  await page.getByRole("menuitem", { name: "Markdown", exact: true }).click();
  await expect(page.locator("#operation-log")).toContainText("Exported Markdown to C:/workspace/intro.md.");
});

test("connects in browser and syncs a vault to the web service", async ({ page }) => {
  await openWorkspace(page);
  await openProfileSettings(page);

  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack", { timeout: 5000 });

  await page.locator("#account-sync").click();
  await expect(page.locator("#operation-log")).toContainText("Synced");
  await expect(page.locator("#account-site-link")).toHaveAttribute("href", "http://localhost:8080/u/jack/workspace");

  const requestCount = await page.evaluate(() => window.__SYNC_REQUESTS__.length);
  expect(requestCount).toBeGreaterThanOrEqual(1);
  const bindings = await page.evaluate(() => window.__VAULT_BINDINGS__);
  expect(bindings).toEqual([
    {
      workspaceId: "workspace-e2e",
      workspaceName: "workspace",
      workspaceSlug: "workspace",
      workspaceRole: "owner",
      localVaultPath: "C:/workspace",
      lastPulledClock: 0,
    },
  ]);
});

test("keeps an initial sync failure visible after binding", async ({ page }) => {
  await openWorkspace(page);
  await page.evaluate(() => {
    window.__SYNC_PUSH_ERROR__ = "initial sync failed";
  });
  await openProfileSettings(page);

  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack", { timeout: 5000 });
  await page.locator("#account-sync").click();

  await expect(page.locator("#operation-log")).toContainText("initial sync failed");
  await expect(page.locator("#operation-log")).not.toContainText('Synced "workspace"');
});

test("shows sync prompt for an unconfigured vault and can keep it local", async ({ page }) => {
  await page.addInitScript(() => {
    window.__VAULT_SETTINGS__ = {};
  });
  await page.goto("/");

  await openWorkspace(page);
  await expect(page.getByRole("heading", { name: 'Sync "workspace" to cloud?' })).toBeVisible();
  await page.getByRole("button", { name: "Local only" }).click();

  await expect(page.locator("#operation-log")).toContainText("local-only");
  const settings = await page.evaluate(() => window.__VAULT_SETTINGS__["C:/workspace"]);
  expect(settings).toEqual({
    cloudSyncEnabled: false,
    syncPromptDismissedAt: null,
    syncDisabledPermanently: true,
  });
});

test("disconnects a bound cloud workspace and keeps the vault local", async ({ page }) => {
  await page.addInitScript(() => {
    window.__VAULT_BINDINGS__ = [
      {
        workspaceId: "workspace-e2e",
        workspaceName: "workspace",
        workspaceSlug: "workspace",
        localVaultPath: "C:/workspace",
        lastPulledClock: 7,
      },
    ];
    window.__SYNC_BASES__ = {
      "intro.md": "# Intro\n\nHello from workspace.",
    };
  });
  await page.goto("/");

  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "General" }).click();
  await page.getByRole("button", { name: "Disconnect" }).click();
  await expect(page.getByRole("heading", { name: "Disconnect workspace" })).toBeVisible();
  const layers = await page.locator('[role="dialog"]').evaluateAll(nodes =>
    nodes.map(node => Number(getComputedStyle(node).zIndex)));
  expect(layers[1]).toBeGreaterThan(layers[0]);
  await page.screenshot({ path: test.info().outputPath("disconnect-confirmation.png") });
  await page.getByRole("button", { name: "OK" }).click();

  await expect(page.locator("#operation-log")).toContainText("Disconnected cloud sync");
  const result = await page.evaluate(() => ({
    bindings: window.__VAULT_BINDINGS__,
    bases: window.__SYNC_BASES__,
    settings: window.__VAULT_SETTINGS__["C:/workspace"],
  }));
  expect(result.bindings).toEqual([]);
  expect(result.bases).toEqual({});
  expect(result.settings.cloudSyncEnabled).toBe(false);
});

test("uses command palette to run save", async ({ page }) => {
  await openFile(page);
  await page.getByLabel("Markdown editor").fill("# Intro\n\nSaved from command palette.");

  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("save");
  await page.locator("#command-results").getByRole("button", { name: /Save current file/ }).click();

  await expect(page.getByRole("button", { name: "No unsaved changes" })).toBeDisabled();
  await expect(page.locator("#operation-log")).toContainText("Saved intro.md.");
  const savedContent = await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"]);
  expect(savedContent).toBe("# Intro\n\nSaved from command palette.");
});

test("uses quick switcher to open a workspace document", async ({ page }) => {
  await openWorkspace(page);

  await page.locator("#vault-home").getByRole("button", { name: "Quick open" }).click();
  await page.getByLabel("Open or create Document").fill("setup");
  await page.locator("#quick-results").getByRole("button", { name: /setup\.md/ }).click();

  await expect(page.getByLabel("Markdown editor")).toHaveValue("# Setup\n\nInstall and run.");
});

test("edits frontmatter properties and shows outline", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await expect(page.getByLabel("Markdown editor")).toHaveValue("# Intro\n\nHello from workspace.");

  await page.locator("#properties-panel").getByLabel("Title").fill("Intro Title");
  await page.locator("#properties-panel").getByLabel("Title").blur();

  await expect(page.getByLabel("Markdown editor")).toHaveValue(/title: Intro Title/);

  await expect(page.locator("#outline-panel")).toContainText("Intro");
});

test("toggles favorite and renders document publish panel", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.getByRole("button", { name: "Add to favorites" }).click();

  await expect(page.locator("#favorite-list")).toContainText("intro.md");
  await expect(page.locator("#publish-panel").getByText("Publish", { exact: true })).toBeVisible();
  await expect(page.locator("#publish-panel")).toContainText("Not published");
});

test("moves the current document to trash", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();

  await page.getByRole("button", { name: "Move to trash" }).click();
  await expect(page.getByRole("heading", { name: "Move to trash" })).toBeVisible();
  await page.getByRole("button", { name: "OK" }).click();

  await expect(page.locator("#vault-home")).toBeVisible();
  await expect(page.locator("#operation-log")).toContainText("Moved to trash.");
  await expect(page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ })).toHaveCount(0);
  await expect(page.locator("#workspace-sidebar")).toContainText("Trash");
  await expect(page.locator("#workspace-sidebar")).toContainText("intro.md");

  await page.locator("#workspace-sidebar").getByRole("button", { name: "Restore" }).click();
  await expect(page.locator("#operation-log")).toContainText("Restored from trash.");
  await expect(page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ })).toBeVisible();
});

test("supports split preview, formulas, mermaid, and table editing", async ({ page }) => {
  await openFile(page);
  const editor = page.getByLabel("Markdown editor");
  await editor.click();
  await editor.fill("# Diagram\n\n$E = mc^2$\n\n```mermaid\nflowchart TD\n  A --> B\n```\n");
  await editor.press("End");

  await expect(page.locator("#preview")).toContainText("Diagram");
  await expect(page.locator("#preview .katex")).toBeVisible();
  await expect(page.locator("#preview svg")).toBeVisible();

  const beforeTable = await editor.inputValue();
  expect(beforeTable).toContain("A --> B");

  await page.keyboard.press("Control+Shift+T");
  await expect(editor).toHaveValue(/\| Column\s+\| Value/);

  const afterTable = await editor.inputValue();
  expect(afterTable).toContain("| Column | Value |");
  expect(afterTable).toContain("| --- | --- |");

  await editor.click({ button: "right" });
  await page.getByRole("menu").getByRole("button", { name: "Add table row below" }).click();
  await expect(editor).toHaveValue(/\| Column\s+\| Value\s+\|[\s\S]+\|\s+\|\s+\|[\s\S]+\| Item\s+\| Detail\s+\|/);
});

test("pulls cloud edits into local vault after sync", async ({ page }) => {
  await page.addInitScript(() => {
    window.__SYNC_BASES__["intro.md"] = window.__E2E_FS__["C:/workspace/intro.md"];
    window.__VAULT_BINDINGS__ = [
      {
        workspaceId: "workspace-e2e",
        workspaceName: "workspace",
        workspaceSlug: "workspace",
        localVaultPath: "C:/workspace",
        lastPulledClock: 0,
      },
    ];
    const origFetch = window.fetch;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/sync/pull")) {
        return new Response(
          JSON.stringify({
            workspaceId: "workspace-e2e",
            documents: [
              {
                relativePath: "intro.md",
                title: "Intro",
                status: "published",
                content: "# Intro\n\nUpdated from cloud.",
                contentHash: "abc123",
                versionId: "v1",
                updatedClock: 5,
              },
              {
                relativePath: "cloud-note.md",
                title: "Cloud Note",
                status: "published",
                content: "# Cloud Note\n\nCreated on web.",
                contentHash: "def456",
                versionId: "v2",
                updatedClock: 6,
              },
            ],
            conflicts: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/sync/push")) {
        return new Response(
          JSON.stringify({ workspaceId: "workspace-e2e", accepted: 2, documents: [], conflicts: [] }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      return origFetch(input, init);
    };
  });
  await page.goto("/");

  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack", { timeout: 5000 });
  await page.locator("#account-sync").click();

  await expect(page.locator("#operation-log")).toContainText("Synced");
  const cloudContent = await page.evaluate(() => window.__E2E_FS__["C:/workspace/cloud-note.md"]);
  expect(cloudContent).toBe("# Cloud Note\n\nCreated on web.");
  const updatedIntro = await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"]);
  expect(updatedIntro).toBe("# Intro\n\nUpdated from cloud.");
});

test("pushes desktop edits to cloud workspace", async ({ page }) => {
  await page.addInitScript(() => {
    let pushReceived: unknown = null;
    const origFetch = window.fetch;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/sync/pull")) {
        return new Response(
          JSON.stringify({ workspaceId: "workspace-e2e", documents: [], conflicts: [] }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/sync/push")) {
        pushReceived = JSON.parse(String(init?.body));
        return new Response(
          JSON.stringify({ workspaceId: "workspace-e2e", accepted: 2, documents: [], conflicts: [] }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      return origFetch(input, init);
    };
    Object.defineProperty(window, "__PUSH_RECEIVED__", { get: () => pushReceived, configurable: true });
    window.__VAULT_BINDINGS__ = [
      {
        workspaceId: "workspace-e2e",
        workspaceName: "workspace",
        workspaceSlug: "workspace",
        localVaultPath: "C:/workspace",
        lastPulledClock: 0,
      },
    ];
  });
  await page.goto("/");

  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.getByLabel("Markdown editor").fill("# Intro\n\nEdited locally for push.");
  await page.getByRole("button", { name: "Save" }).click();

  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack", { timeout: 5000 });
  await page.locator("#account-sync").click();

  await expect(page.locator("#operation-log")).toContainText("Synced");
  const pushData = await page.evaluate(() => (window as unknown as { __PUSH_RECEIVED__: { documents: { relativePath: string }[] } }).__PUSH_RECEIVED__);
  expect(pushData).toBeTruthy();
  expect(pushData.documents.length).toBeGreaterThanOrEqual(1);
  const introDoc = pushData.documents.find((d: { relativePath: string }) => d.relativePath === "intro.md");
  expect(introDoc).toBeTruthy();
});

test("pushes local deletions to cloud workspace trash", async ({ page }) => {
  await page.addInitScript(() => {
    const pushRequests: Array<{ deletedPaths?: Array<{ relativePath: string }> }> = [];
    const origFetch = window.fetch;
    window.__SYNC_BASES__ = {
      "intro.md": "# Intro\n\nHello from workspace.",
      "guides/setup.md": "# Setup\n\nInstall and run.",
    };
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/sync/pull")) {
        const { sinceClock = 0 } = JSON.parse(String(init?.body)) as { sinceClock?: number };
        return new Response(
          JSON.stringify({
            workspaceId: "workspace-e2e",
            documents: sinceClock < 5
              ? [
                  {
                    relativePath: "intro.md",
                    title: "Intro",
                    status: "published",
                    content: "# Intro\n\nCloud should not resurrect this.",
                    contentHash: "cloud-intro",
                    versionId: "cloud-v1",
                    updatedClock: 5,
                  },
                ]
              : [],
            deletedPaths: [],
            conflicts: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/sync/push")) {
        const request = JSON.parse(String(init?.body)) as {
          deletedPaths?: Array<{ relativePath: string }>;
        };
        pushRequests.push(request);
        const deletedPaths = request.deletedPaths?.some(({ relativePath }) => relativePath === "intro.md")
          ? [{ relativePath: "intro.md", deletedClock: 7 }]
          : [];
        return new Response(
          JSON.stringify({
            workspaceId: "workspace-e2e",
            accepted: 2,
            documents: [],
            deletedPaths,
            conflicts: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      return origFetch(input, init);
    };
    Object.defineProperty(window, "__PUSH_REQUESTS__", { get: () => pushRequests, configurable: true });
    window.__VAULT_BINDINGS__ = [
      {
        workspaceId: "workspace-e2e",
        workspaceName: "workspace",
        workspaceSlug: "workspace",
        localVaultPath: "C:/workspace",
        lastPulledClock: 0,
      },
    ];
  });
  await page.goto("/");

  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack", { timeout: 5000 });
  await page.getByRole("button", { name: "Close account dialog" }).click();
  await page.waitForFunction(() =>
    window.__VAULT_BINDINGS__.some(
      (binding) => (binding as { lastPulledClock?: number }).lastPulledClock === 5,
    ),
  );

  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.getByRole("button", { name: "Move to trash" }).click();
  await expect(page.getByRole("heading", { name: "Move to trash" })).toBeVisible();
  await page.getByRole("button", { name: "OK" }).click();

  await page.waitForFunction(() =>
    (
      window as unknown as {
        __PUSH_REQUESTS__: Array<{ deletedPaths?: Array<{ relativePath: string }> }>;
      }
    ).__PUSH_REQUESTS__.some((request) =>
      request.deletedPaths?.some(({ relativePath }) => relativePath === "intro.md"),
    ),
  );
  const pushRequests = await page.evaluate(
    () =>
      (window as unknown as {
        __PUSH_REQUESTS__: Array<{ deletedPaths?: Array<{ relativePath: string }> }>;
      }).__PUSH_REQUESTS__,
  );
  expect(
    pushRequests.some((request) =>
      request.deletedPaths?.some(({ relativePath }) => relativePath === "intro.md"),
    ),
  ).toBe(true);
  await page.waitForFunction(() => window.__SYNC_BASES__["intro.md"] === undefined);
  const bases = await page.evaluate(() => window.__SYNC_BASES__);
  expect(bases["intro.md"]).toBeUndefined();
  const resurrected = await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"]);
  expect(resurrected).toBeUndefined();
});

test("shows and resolves sync conflicts", async ({ page }) => {
  await page.addInitScript(() => {
    const origFetch = window.fetch;
    let conflictResolved = false;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/sync/pull")) {
        return new Response(
          JSON.stringify({ workspaceId: "workspace-e2e", documents: [], conflicts: [] }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/sync/push")) {
        return new Response(
          JSON.stringify({
            workspaceId: "workspace-e2e",
            accepted: 1,
            documents: [],
            conflicts: [
              {
                conflictId: "conflict-1",
                relativePath: "intro.md",
                localContent: "# Intro\n\nLocal version.",
                cloudContent: "# Intro\n\nCloud version.",
                baseContent: "# Intro\n\nOriginal.",
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.includes("/conflicts/conflict-1/resolve")) {
        conflictResolved = true;
        return new Response(
          JSON.stringify({
            relativePath: "intro.md",
            title: "Intro",
            status: "published",
            content: "# Intro\n\nCloud version.",
            contentHash: "resolved123",
            versionId: "v3",
            updatedClock: 10,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      return origFetch(input, init);
    };
    Object.defineProperty(window, "__CONFLICT_RESOLVED__", { get: () => conflictResolved, configurable: true });
    window.__VAULT_BINDINGS__ = [
      {
        workspaceId: "workspace-e2e",
        workspaceName: "workspace",
        workspaceSlug: "workspace",
        localVaultPath: "C:/workspace",
        lastPulledClock: 0,
      },
    ];
  });
  await page.goto("/");

  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack", { timeout: 5000 });
  await page.locator("#account-sync").click();

  await page.getByRole("button", { name: "Close account dialog" }).click();
  await page.getByRole("button", { name: /1 conflict/ }).click();
  await page.getByRole("button", { name: "⚠ intro.md" }).click();
  await expect(page.getByText("Local (yours)")).toBeVisible();
  await page.getByRole("button", { name: "Accept cloud" }).click();

  await expect(page.locator("#operation-log")).toContainText("Resolved conflict in intro.md");
  const resolved = await page.evaluate(() => (window as unknown as { __CONFLICT_RESOLVED__: boolean }).__CONFLICT_RESOLVED__);
  expect(resolved).toBe(true);
  const content = await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"]);
  expect(content).toBe("# Intro\n\nCloud version.");
});

test("accepts workspace invite and creates local vault binding", async ({ page }) => {
  await page.addInitScript(() => {
    const origFetch = window.fetch;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith("/api/v1/workspaces")) {
        return new Response(
          JSON.stringify({
            workspaces: [
              {
                id: "ws-invited",
                name: "Team Docs",
                slug: "team-docs",
                role: "editor",
                documentCount: 3,
                storageBudgetBytes: 1073741824,
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      return origFetch(input, init);
    };
  });
  await page.goto("/");

  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack", { timeout: 5000 });

  await page.getByRole("button", { name: "General" }).click();
  await expect(page.locator("#account-workspace-list")).toContainText("Team Docs");
  await expect(page.locator("#account-workspace-list")).toContainText("Editor");

  await page.locator("#account-workspace-list").getByRole("button", { name: "Team Docs" }).click();
  const bindings = await page.evaluate(() => window.__VAULT_BINDINGS__);
  expect(bindings).toEqual([
    expect.objectContaining({
      workspaceId: "ws-invited",
      workspaceName: "Team Docs",
      localVaultPath: "C:/workspace",
    }),
  ]);
});

test("creates a draft via Cmd+N from the welcome screen", async ({ page }) => {
  await expect(page.locator("#welcome-screen")).toBeVisible();
  await createDraft(page);
  // Draft renders the editor with an "Untitled" title instead of the welcome screen.
  await expect(page.locator("#app-context-title")).toHaveText("Untitled");
  await expect(page.getByLabel("Markdown editor")).toBeVisible();
  // No vault is open, so the sidebar stays hidden in draft mode.
  await expect(page.locator("#workspace-sidebar")).toBeHidden();
});

test("draft inside a vault shows the sidebar", async ({ page }) => {
  await openWorkspace(page);
  await createDraft(page);
  // Draft editor renders…
  await expect(page.locator("#app-context-title")).toHaveText("Untitled");
  // …and the vault sidebar stays visible so the user can browse notes.
  await expect(page.locator("#workspace-sidebar")).toBeVisible();
});

test("last vault tab saves and returns home, stays closed on reload and can reopen", async ({ page }) => {
  await openWorkspace(page);
  const tree = page.locator("#workspace-sidebar");
  const note = tree.getByRole("button", { name: "intro.md", exact: true });
  const home = page.locator("#vault-home");
  await note.click();
  await page.locator("#editor").fill("# A saved visit");
  const close = page.getByRole("button", { name: "Close tab intro.md", exact: true });
  await page.screenshot({ path: test.info().outputPath("last-tab.png") });
  await close.click();
  await expect(home).toBeVisible();
  await expect(tree).toBeVisible();
  await expect(page.locator("#editor, .reading-tab")).toHaveCount(0);
  await expect(page.locator("#operation-log")).toContainText("Vault opened.");
  expect(await page.evaluate(() => ({
    content: window.__E2E_FS__["C:/workspace/intro.md"],
    root: JSON.parse(localStorage.getItem("jtype.lastWorkspacePath")!),
    last: JSON.parse(localStorage.getItem("jtype.lastFilePath")!),
    tabs: JSON.parse(localStorage.getItem("jtype.reading.v1.vault:C:/workspace")!).tabs,
    close: window.__CLOSE_TRACE__,
  }))).toEqual({ content: "# A saved visit", root: "C:/workspace", last: "", tabs: [], close: [] });
  await page.screenshot({ path: test.info().outputPath("vault-home.png") });
  await note.click();
  await expect(page.locator("#editor")).toHaveValue("# A saved visit");
  await page.keyboard.press("Control+w");
  await expect(home).toBeVisible();
  expect(await page.evaluate(() => window.__CLOSE_TRACE__)).toEqual([]);
  await page.reload();
  await expect(home).toBeVisible();
  await expect(page.locator("#editor")).toHaveCount(0);
  await page.keyboard.press("Meta+w");
  await expect.poll(() => page.evaluate(() => window.__CLOSE_TRACE__)).toEqual(["close", "destroy"]);
});

test("last vault tab stays open if typing continues during the closing save", async ({ page }) => {
  await openWorkspace(page);
  await delayNextWrite(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: "intro.md", exact: true }).click();
  const editor = page.locator("#editor");
  const saved = () => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"]);
  await editor.fill("first write");
  await page.keyboard.press("Meta+w");
  await expect(page.locator("body")).toHaveAttribute("data-writing", "true");
  await editor.fill("newer edits");
  await page.evaluate(() => window.dispatchEvent(new Event("finish-save")));
  await expect.poll(saved).toBe("newer edits");
  await expect(editor).toHaveValue("newer edits");
  await expect(page.locator(".reading-tab")).toHaveCount(1);
  await page.keyboard.press("Meta+w");
  await expect(page.locator("#vault-home")).toBeVisible();
  expect(await page.evaluate(() => window.__CLOSE_TRACE__)).toEqual([]);
});

test("last vault tab keeps unsaved edits when the disk revision changed", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(page.locator("#editor")).toHaveValue(/Intro/);
  await page.evaluate(() => { window.__E2E_FS__["C:/workspace/intro.md"] = "external"; });
  await page.locator("#editor").fill("my unsaved changes");
  await page.keyboard.press("Meta+w");
  const conflict = page.getByRole("dialog", { name: "File changed on disk" });
  await expect(conflict.getByLabel("Your edits")).toBeVisible();
  await expect(page.locator("#editor")).toHaveValue("my unsaved changes");
  await expect(page.locator(".reading-tab")).toHaveCount(1);
  expect(await page.evaluate(() => window.__CLOSE_TRACE__)).toEqual([]);
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("external");
});

test("last vault tab handles a lone draft and returns from PDF without a window close", async ({ page }) => {
  await page.evaluate(bytes => { window.__E2E_PDF__ = bytes; }, Array.from(await page.pdf()));
  await openWorkspace(page);
  const home = page.locator("#vault-home");
  await expect(home).toBeVisible();
  await createDraft(page);
  await page.getByLabel("Markdown editor").fill("unsaved draft");
  const dialog = page.getByRole("dialog", { name: "Discard draft" });
  await page.keyboard.press("Meta+w");
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByLabel("Markdown editor")).toHaveValue("unsaved draft");
  await page.keyboard.press("Meta+w");
  await dialog.getByRole("button", { name: "OK" }).click();
  await expect(home).toBeVisible();
  await page.locator("#workspace-sidebar").getByRole("button", { name: /sample\.pdf/ }).click();
  await expect(page.locator("canvas").first()).toBeVisible();
  await page.getByRole("button", { name: "Close tab sample.pdf", exact: true }).click();
  await expect(home).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(await page.evaluate(() => window.__CLOSE_TRACE__)).toEqual([]);
});

test("Cmd+W respects draft cancellation and returns to the last note", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await expect(page.locator("#editor")).toHaveValue(/Intro/);
  await createDraft(page);
  await page.getByLabel("Markdown editor").fill("keep draft");
  await page.keyboard.press("Meta+w");
  const dialog = page.getByRole("dialog", { name: "Discard draft" });
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByLabel("Markdown editor")).toHaveValue("keep draft");
  await expect(dialog).toHaveCount(0);
  await page.keyboard.press("Meta+w");
  await dialog.getByRole("button", { name: "OK" }).click();
  await expect(page.locator("#editor")).toHaveValue(/Intro/);
  expect(await page.evaluate(() => window.__CLOSE_TRACE__)).toEqual([]);
});

test("draft is dirty after editing and can be discarded", async ({ page }) => {
  await createDraft(page);
  await page.getByLabel("Markdown editor").fill("# Hello draft");
  // Header shows the "Unsaved" status chip while the draft has content.
  await expect(page.locator("header").getByText("Unsaved")).toBeVisible();
  // Discard via the header close button. The confirm dialog is a React
  // Headless-UI Dialog (not a native window.confirm), so click its OK button.
  await page.getByRole("button", { name: "Discard draft" }).click();
  await page.getByRole("button", { name: "OK", exact: true }).click();
  // After discarding we return to the welcome screen.
  await expect(page.locator("#welcome-screen")).toBeVisible();
});

test("saves a draft to the vault via the name dialog", async ({ page }) => {
  await openWorkspace(page);
  await createDraft(page);
  await page.getByLabel("Markdown editor").fill("# Draft content");
  // Trigger the "save as" flow — the save button routes drafts to the dialog.
  await page.getByRole("button", { name: "Save as…" }).click();
  // The dialog skips the kind picker and goes straight to naming.
  await expect(page.getByText("Save draft as…")).toBeVisible();
  await page.getByPlaceholder("Document name").fill("Saved Draft");
  await page.getByRole("button", { name: "Create" }).click();

  // The draft is promoted to a real file inside the vault.
  await expect(page.locator("#operation-log")).toContainText("Saved");
  const saved = await page.evaluate(() => window.__E2E_FS__["C:/workspace/Saved Draft.md"]);
  expect(saved).toBe("# Draft content");
});

test("saves a draft via OS dialog when no workspace is open", async ({ page }) => {
  await createDraft(page);
  await page.getByLabel("Markdown editor").fill("# Standalone draft");
  await page.getByRole("button", { name: "Save as…" }).click();
  // plugin:dialog|save mock returns C:/workspace/Untitled.md.
  await expect(page.locator("#operation-log")).toContainText("Saved");
  const saved = await page.evaluate(() => window.__E2E_FS__);
  expect(Object.values(saved)).toContain("# Standalone draft");
});

test("second Cmd+N focuses the existing draft instead of replacing it", async ({ page }) => {
  await createDraft(page);
  await page.getByLabel("Markdown editor").fill("keep this content");
  // Trigger the draft command again while a draft is already open.
  await createDraft(page);
  // Single-draft semantics: the existing content is preserved.
  await expect(page.getByLabel("Markdown editor")).toHaveValue("keep this content");
});

test("Cmd+/- zooms the markdown editor and resets with Cmd+0", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.getByLabel("Markdown editor");
  await expect(editor).toBeVisible();
  const before = await editor.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));

  await page.keyboard.press("Control+Equal"); // Cmd/Ctrl + = (zoom in)
  const after = await editor.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(after).toBeGreaterThan(before);

  await page.keyboard.press("Control+0"); // reset
  const reset = await editor.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(reset).toBeCloseTo(before, 0);
});

test("zoom indicator appears and its buttons change the level", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await expect(page.locator("#zoom-indicator")).toHaveText("100%");
  await page.keyboard.press("Control+Equal");
  const indicator = page.locator("#zoom-indicator");
  await expect(indicator).toBeVisible();
  // The percentage readout reflects the new level (110%).
  await expect(indicator).toContainText("110%");

  await indicator.getByRole("button", { name: "Zoom in" }).click();
  await expect(indicator).toContainText("120%");

  await indicator.getByRole("button", { name: "Reset zoom" }).first().click();
  await expect(indicator).toContainText("100%");
});

test("Cmd+F opens the find bar and highlights matches in preview", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  // Switch to preview mode via the command palette. Control+R (the shortcut)
  // is intercepted by Chromium as page reload in the test browser, so we drive
  // the same command through the palette.
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("preview");
  await page.locator("#command-results").getByRole("button", { name: /Toggle preview/ }).click();
  await expect(page.locator("#preview")).toContainText("Intro");

  // Chromium intercepts Ctrl+F as its own find UI, so drive the find bar via
  // the command palette instead. The Cmd+F shortcut itself is exercised in the
  // Tauri desktop shell (which doesn't ship a native find bar).
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("find");
  await page.locator("#command-results").getByRole("button", { name: /Find in document/ }).click();
  await expect(page.locator("#find-bar")).toBeVisible();
  await page.locator("#find-input").fill("Intro");
  // At least one highlight mark should appear inside the preview.
  await expect(page.locator("#preview mark.find-highlight").first()).toBeVisible();
});

test("appearance settings retire old zoom and survive reopening a vault", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("jtype.ui.zoomLevel", "2.5"));
  await page.reload();
  await openWorkspace(page);
  await page.locator("#sync-panel-button").click();
  await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Settings" }).getByRole("heading", { name: "Fonts" })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  expect(await page.evaluate(() => localStorage.getItem("jtype.ui.zoomLevel"))).toBeNull();
  await checkAppearance(page, async () => {
    await expect(page.locator("#workspace-sidebar")).toBeVisible();
    await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  });
});

test("appearance settings are reachable without a vault and respect single-file mode", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "BroadcastChannel", { value: undefined });
  });
  await page.reload();
  const dialog = page.getByRole("dialog", { name: "Settings" });
  await page.locator("#sync-panel-button").click();
  await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
  await expect(dialog.getByRole("heading", { name: "Fonts" })).toBeVisible();
  await page.keyboard.press("Escape");
  await openFile(page);
  await expect(page.locator("#editor")).toHaveValue(/Hello from workspace/);
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("settings");
  await page.locator("#command-results").getByRole("button", { name: /Open settings/ }).click();
  await expect(dialog.getByRole("heading", { name: "Fonts" })).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Profile" })).toHaveCount(0);
  await expect(dialog.getByRole("button", { name: "General" })).toHaveCount(0);
});

test("appearance settings isolate PDF and Markdown zoom in a local vault", async ({ page }) => {
  const pdf = await page.pdf({ width: "400px", height: "400px" });
  await page.evaluate(bytes => { window.__E2E_PDF__ = bytes; }, Array.from(pdf));
  await openWorkspace(page);
  const tree = page.locator("#workspace-sidebar");
  await checkPdfZoom(page,
    () => tree.getByRole("button", { name: /intro\.md/ }).click(),
    () => tree.getByRole("button", { name: /sample\.pdf/ }).click());
});

test("desktop profile persists through the main session and password stays in the browser", async ({ page }) => {
  await enableSettingsWindow(page);
  await openWorkspace(page);
  await openProfileSettings(page);
  const settings = await openSettingsWindow(page);
  await settings.getByRole("button", { name: "Connect in browser" }).click();
  await expect(settings.getByLabel("Username", { exact: true })).toHaveValue("jack");
  await expect(settings.getByLabel("Username", { exact: true })).not.toBeEditable();
  await settings.getByLabel("Display name").fill("Oak");
  await settings.getByLabel("Email address").fill("oak@example.com");
  await settings.getByRole("button", { name: "Save profile" }).click();
  await expect(settings.getByText("Profile updated")).toBeVisible();
  expect(JSON.parse((await page.locator("body").getAttribute("data-account-update"))!)).toEqual({
    displayName: "Oak", email: "oak@example.com",
  });
  await settings.getByRole("button", { name: "Appearance", exact: true }).click();
  await settings.getByRole("button", { name: "Profile", exact: true }).click();
  await expect(settings.getByLabel("Email address")).toHaveValue("oak@example.com");
  await expect(settings.locator('input[type="password"]')).toHaveCount(0);
  await settings.getByRole("button", { name: "Change password" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-open-url", /\/settings\/security\?user=jack$/);
  await assertIsolated(page, settings);
  await page.evaluate(() => { document.body.dataset.expired = "true"; });
  await settings.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(settings.getByRole("button", { name: "Connect in browser" })).toBeVisible();
  await expect(settings.getByLabel("Display name")).toHaveCount(0);
});

test("one desktop settings window keeps all sections, login and sync in place", async ({ page }) => {
  await enableSettingsWindow(page);
  await openWorkspace(page);
  await page.locator("#sync-panel-button").click();
  await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
  const settings = await openSettingsWindow(page);
  const origin = await settings.evaluate(() => performance.timeOrigin);
  const section = (name: string) => settings.getByRole("navigation").getByRole("button", { name, exact: true });
  await expect(settings.getByRole("heading", { name: "Fonts" })).toBeVisible();
  await section("Profile").click();
  await expect(settings.getByLabel("Account service URL")).toBeEditable();
  await section("General").click();
  await expect(settings.getByText("Current vault")).toBeVisible();
  await section("Command line").click();
  await expect(settings.getByText("Installed — test-cli")).toBeVisible();
  await settings.getByTitle("Uninstall jtype CLI").click();
  await section("Appearance").click();
  await section("Command line").click();
  await expect(settings.getByRole("switch")).toBeDisabled();
  await settings.evaluate(() => window.dispatchEvent(new Event("finish-cli")));
  await expect(settings.getByTitle("Install jtype CLI")).toBeEnabled();
  await expect(settings.locator("body")).toHaveAttribute("data-uninstall", "1");
  await section("Keyboard shortcuts").click();
  await expect(settings.getByRole("heading", { name: "Keyboard shortcuts" })).toBeVisible();
  await section("Appearance").click();
  await expect(settings.getByRole("heading", { name: "Fonts" })).toBeVisible();
  await assertIsolated(page, settings);

  await page.locator("#sync-panel-button").click();
  await page.getByRole("menuitem", { name: "Sign in" }).click();
  await settings.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack");
  await expect(settings.getByLabel("Account service URL")).not.toBeEditable();
  await settings.locator("#account-sync").click();
  await expect(page.locator("#operation-log")).toContainText("Synced");
  expect(await page.evaluate(() => window.__SYNC_REQUESTS__.length)).toBeGreaterThan(0);
  await page.getByTitle(/^Cloud workspace:/).click();
  await settings.getByTitle("Disconnect cloud sync").click();
  const confirm = settings.getByRole("dialog", { name: "Disconnect workspace" });
  await expect(confirm.getByRole("button", { name: "OK" })).toBeVisible();
  await settings.keyboard.press("Escape");
  await expect(confirm).toHaveCount(0);
  await assertIsolated(page, settings);
  expect(await page.evaluate(() => window.__VAULT_BINDINGS__)).toHaveLength(1);

  await settings.getByTitle("Disconnect cloud sync").click();
  await expect(confirm.getByRole("button", { name: "OK" })).toBeVisible();
  await openProfileSettings(page);
  await expect(confirm).toHaveCount(0);
  await expect(settings.locator("#account-site-link")).toHaveAttribute("href", "http://localhost:8080/u/jack/workspace");
  await page.keyboard.press("Control+,");
  await expect(section("Appearance")).toHaveAttribute("aria-current", "page");
  expect(await settings.evaluate(() => performance.timeOrigin)).toBe(origin);
  await assertIsolated(page, settings);
  await settings.keyboard.press("Escape");
  await expect(settings.locator("body")).toHaveAttribute("data-closed", "yes");
  await settings.close();
});

test("desktop profile opens directly on first launch and restores appearance on reopen", async ({ page }) => {
  await enableSettingsWindow(page);
  await openWorkspace(page);
  await openProfileSettings(page);
  const settings = await openSettingsWindow(page);
  await expect(settings.getByLabel("Account service URL")).toBeVisible();
  await settings.getByRole("searchbox", { name: "Search settings" }).fill("general");
  await settings.getByRole("button", { name: "General", exact: true }).last().click();
  await expect(settings.getByText("Current vault")).toBeVisible();
  await assertIsolated(page, settings);
  await settings.keyboard.press("Escape");
  await expect(settings.locator("body")).toHaveAttribute("data-closed", "yes");
  await settings.close();
  await page.locator("#sync-panel-button").click();
  await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
  const reopened = await openSettingsWindow(page, 2);
  await expect(reopened.getByRole("heading", { name: "Fonts" })).toBeVisible();
  await reopened.getByRole("button", { name: "Profile", exact: true }).click();
  await expect(reopened.getByLabel("Account service URL")).toBeVisible();
  await assertIsolated(page, reopened);
  await reopened.close();
});


test("a failed sync authorization cannot start syncing after an independent login", async ({ page }) => {
  await enableSettingsWindow(page);
  await openWorkspace(page);
  await page.evaluate(() => {
    const original = window.fetch;
    let fail = true;
    window.fetch = async (input, init) => {
      const url = String(input);
      if (url.endsWith("/api/oauth/device/start")) {
        if (fail) {
          fail = false;
          return new Response("test unavailable", { status: 503 });
        }
        document.body.dataset.endpoint = url;
        await new Promise(resolve => window.addEventListener("continue-login", resolve, { once: true }));
      }
      if (url.endsWith("/api/v1/workspaces") && init?.method === "POST") document.body.dataset.created = "yes";
      return original(input, init);
    };
  });
  await page.getByTitle("Local vault mode", { exact: true }).click();
  const settings = await openSettingsWindow(page);
  await settings.getByTitle("Start cloud sync").click();
  await expect(page.locator("#operation-log")).toContainText("test unavailable");
  await expect(settings.getByRole("alert")).toHaveText("Cloud request failed");
  await expect(settings.getByText(/Sync will continue after sign-in/)).toHaveCount(0);
  await settings.getByRole("button", { name: "Profile", exact: true }).click();
  const endpoint = settings.getByLabel("Account service URL");
  await endpoint.fill("http://localhost:13346");
  await settings.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-endpoint", "http://localhost:13346/api/oauth/device/start");
  await expect(endpoint).not.toBeEditable();
  await page.evaluate(() => window.dispatchEvent(new Event("continue-login")));
  await expect(page.locator("#operation-log")).toContainText("Connected as jack");
  await expect(endpoint).toHaveValue("http://localhost:13346");
  await expect(settings.locator("#account-sync")).toHaveText("Start sync");
  await expect(page.locator("body")).not.toHaveAttribute("data-created", "yes");
  expect(await page.evaluate(() => window.__VAULT_BINDINGS__)).toHaveLength(0);
  await assertIsolated(page, settings);
  await settings.close();
});

test("cancelling a pending device poll ignores late responses and supports an explicit retry", async ({ page }) => {
  await enableSettingsWindow(page);
  await openWorkspace(page);
  await page.evaluate(() => {
    const original = window.fetch;
    let delayed = true;
    window.fetch = async (input, init) => {
      if (delayed && String(input).endsWith("/api/oauth/device/poll")) {
        delayed = false;
        document.body.dataset.poll = "waiting";
        await new Promise(resolve => window.addEventListener("complete-poll", resolve, { once: true }));
        document.body.dataset.poll = "finished";
      }
      return original(input, init);
    };
  });
  await openProfileSettings(page);
  const settings = await openSettingsWindow(page);
  await settings.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-poll", "waiting");
  await settings.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator("#operation-log")).toContainText("authorization canceled");
  await page.evaluate(() => window.dispatchEvent(new Event("complete-poll")));
  await expect(page.locator("body")).toHaveAttribute("data-poll", "finished");
  await expect(settings.getByLabel("Account service URL")).toBeEditable();
  await settings.getByRole("button", { name: "General", exact: true }).click();
  await settings.getByTitle("Start cloud sync").click();
  await expect(page.locator("#operation-log")).toContainText("Synced");
  expect(await page.evaluate(() => window.__VAULT_BINDINGS__)).toHaveLength(1);
  await expect(settings.getByTitle("Disconnect cloud sync")).toBeEnabled();
  await assertIsolated(page, settings);
  await settings.close();
});


test("desktop settings accept just one workspace binding while the disk write is pending", async ({ page }) => {
  await enableSettingsWindow(page);
  await openWorkspace(page);
  await page.evaluate(() => {
    const original = window.fetch;
    window.fetch = async (input, init) => {
      if (String(input).endsWith("/api/v1/workspaces") && !init?.method) {
        return Response.json({ workspaces: ["Alpha", "Beta"].map(name => ({ id: name, name, role: "owner" })) });
      }
      return original(input, init);
    };
    const api = (window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string, args: Record<string, unknown>) => Promise<unknown> };
    }).__TAURI_INTERNALS__;
    const invoke = api.invoke;
    api.invoke = async (cmd, args) => {
      if (cmd === "bind_cloud_workspace") {
        document.body.dataset.writes = String(Number(document.body.dataset.writes || 0) + 1);
        await new Promise(resolve => window.addEventListener("finish-write", resolve, { once: true }));
      }
      return invoke(cmd, args);
    };
  });
  await openProfileSettings(page);
  const settings = await openSettingsWindow(page);
  await settings.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Connected as jack");
  await settings.getByRole("button", { name: "General", exact: true }).click();
  const rows = settings.locator("#account-workspace-list button");
  await expect(rows).toHaveCount(2);
  await rows.evaluateAll(buttons => buttons.forEach(button => (button as HTMLButtonElement).click()));
  await expect(rows.last()).toBeDisabled();
  await expect(page.locator("body")).toHaveAttribute("data-writes", "1");
  await page.evaluate(() => window.dispatchEvent(new Event("finish-write")));
  await expect(rows.first()).toContainText("Bound");
  expect(await page.evaluate(() => window.__VAULT_BINDINGS__)).toMatchObject([{ workspaceId: "Alpha" }]);
  await settings.keyboard.press("Escape");
  await expect(settings.locator("body")).toHaveAttribute("data-closed", "yes");
  await settings.close();
  await page.getByTitle(/^Cloud workspace: Alpha/).click();
  const reopened = await openSettingsWindow(page, 2);
  await expect(reopened.getByText(/Bound to Alpha/)).toBeVisible();
  await assertIsolated(page, reopened);
  await reopened.close();
});

test("desktop settings show a saved viewer binding but cannot sync it while signed out", async ({ page }) => {
  await page.addInitScript(() => {
    window.__VAULT_BINDINGS__ = [{
      workspaceId: "read", workspaceName: "Read", workspaceSlug: "read",
      workspaceRole: "viewer", localVaultPath: "C:/workspace", lastPulledClock: 0,
    }];
  });
  await enableSettingsWindow(page);
  await openWorkspace(page);
  await page.getByTitle(/^Cloud workspace: Read/).click();
  const settings = await openSettingsWindow(page);
  await expect(settings.getByText("Viewer access is read-only.")).toBeVisible();
  await expect(settings.getByTitle("Sync now")).toBeDisabled();
  await assertIsolated(page, settings);
  await settings.close();
});


test("appearance settings synchronize the desktop preferences window with an unsaved file", async ({ page, context }) => {
  await openFile(page);
  const editor = page.locator("#editor");
  await editor.fill("Keep these unsaved edits");
  await page.keyboard.press("Control+Equal");
  const settings = await context.newPage();
  await settings.addInitScript(() => {
    Object.assign(window, {
      __TAURI_INTERNALS__: {
        metadata: { currentWindow: { label: "preferences" }, currentWebview: { label: "preferences" } },
        transformCallback: () => 1,
        invoke: async (cmd: string) => {
          if (cmd === "close_settings_window") document.body.dataset.closed = "yes";
          return 1;
        },
      },
    });
  });
  await settings.setViewportSize({ width: 1060, height: 820 });
  await settings.goto("/");
  await expect(settings.getByText(/Currently 110%/)).toBeVisible();
  await expect(settings.getByRole("button", { name: "Profile" })).toHaveCount(0);
  await settings.getByTitle("Text font · Font order").click();
  const search = settings.getByRole("searchbox", { name: "Find or enter a font" });
  await search.fill("Noto Sans");
  await search.press("Enter");
  await expect(settings.getByRole("listitem")).toHaveText("Noto Sans");
  await search.fill("Noto Sans");
  await search.press("Enter");
  await expect(settings.getByRole("listitem")).toHaveCount(1);
  await settings.keyboard.press("Escape");
  await expect(search).toBeHidden();
  await expect(settings.locator("body")).not.toHaveAttribute("data-closed", "yes");
  await settings.getByRole("button", { name: "Reset all to 100%" }).click();
  await expect(page.locator("#zoom-indicator")).toHaveText("100%");
  await settings.getByRole("button", { name: "Editor", exact: true }).click();
  await settings.getByRole("switch", { name: "Use monospace in the editor" }).click();
  await expect(editor).toHaveCSS("font-family", /ui-monospace/);
  await settings.getByRole("combobox", { name: "Line height" }).selectOption("2");
  await expect(editor).toHaveCSS("line-height", "32px");
  await settings.getByRole("combobox", { name: "Line height" }).selectOption("1.75");
  await settings.getByRole("button", { name: "About" }).click();
  await settings.getByLabel("Language", { exact: true }).selectOption("zh");
  await settings.getByRole("button", { name: "外观", exact: true }).click();
  await expect(settings.getByRole("group", { name: "Markdown 缩放" })).toHaveText("100%");
  await settings.screenshot({ path: test.info().outputPath("desktop-appearance.png") });
  await settings.getByRole("button", { name: "编辑器", exact: true }).click();
  await expect(settings.getByRole("switch", { name: "编辑时使用等宽字体" })).toBeChecked();
  await settings.screenshot({ path: test.info().outputPath("desktop-editor.png") });
  await settings.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      Storage.prototype.setItem = original;
      throw new DOMException("Storage full", "QuotaExceededError");
    };
  });
  await settings.getByRole("switch", { name: "编辑时使用等宽字体" }).click();
  await expect(settings.getByRole("alert")).toBeVisible();
  await expect(editor).not.toHaveCSS("font-family", /ui-monospace/);
  await settings.getByRole("switch", { name: "编辑时使用等宽字体" }).click();
  await expect(settings.getByRole("alert")).toHaveCount(0);
  await expect(editor).toHaveCSS("font-family", /ui-monospace/);
  await settings.close();
  await expect(page.locator("#zoom-indicator").getByTitle("打开缩放设置")).toBeVisible();
  await expect(editor).toHaveValue("Keep these unsaved edits");
});

test("undoing an automatic recovery never silently reapplies the old draft", async ({ page }) => {
  await openWorkspace(page);
  await checkUndoneRecovery(page, true,
    () => page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click());
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).not.toContain("unwanted");
});

test("desktop protects a divergent draft when copying or discarding fails", async ({ page }) => {
  await openWorkspace(page);
  await checkRecovery(page, ["desktop", "C:/workspace/intro.md"],
    () => page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click());
});

test("property editing preserves list metadata and body after reopening", async ({ page }) => {
  await openWorkspace(page);
  const tree = page.locator("#workspace-sidebar");
  await tree.getByRole("button", { name: /intro\.md/ }).click();
  const expected = await checkNoteProperties(page, false);
  await page.keyboard.press("Control+o");
  await page.locator("#quick-results").getByRole("button", { name: /setup\.md/ }).click();
  await expect(page.locator("#editor")).toHaveValue(/Setup/);
  await tree.getByRole("button", { name: /intro\.md/ }).click();
  await expect(page.locator("#editor")).toHaveValue(expected);
});

test("disk conflict reveals a late difference, copies both originals and preserves an existing copy", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const prefix = "Line kept by both editors.\n".repeat(85);
  const edits = prefix + "JType draft", disk = prefix + "External change";
  await page.locator("#editor").fill(edits);
  await page.evaluate(disk => {
    window.__E2E_FS__["C:/workspace/intro.md"] = disk;
    window.__E2E_FS__["C:/workspace/intro (copy).md"] = "Keep me";
  }, disk);
  await page.keyboard.press("Control+s");
  const dialog = page.getByRole("dialog", { name: "File changed on disk" });
  await expect(dialog.getByText("First difference on line 86")).toBeInViewport();
  await expect(dialog.locator("mark")).toHaveText(["External change", "JType draft"]);
  const copyLocal = dialog.getByRole("button", { name: "Copy your edits" });
  await clipboard(page, "denied");
  await copyLocal.click();
  await expect(dialog.getByRole("alert")).toContainText("Could not copy");
  await clipboard(page, "allowed");
  await copyLocal.click();
  await expect(page.locator("body")).toHaveAttribute("data-last-copy", edits);
  await dialog.getByRole("button", { name: "Copy disk version" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-last-copy", disk);
  await expect(dialog.getByRole("status")).toHaveText("Copied");
  await page.screenshot({ path: test.info().outputPath("disk-comparison.png") });
  await dialog.getByRole("button", { name: "Save a copy and reload" }).click();
  await expect(dialog.getByRole("alert")).toContainText("Already exists");
  expect(await page.evaluate(() => window.__E2E_FS__)).toMatchObject({
    "C:/workspace/intro.md": disk, "C:/workspace/intro (copy).md": "Keep me",
  });
  await dialog.getByRole("button", { name: "Keep editing" }).click();
  await expect(page.locator("#editor")).toHaveValue(edits);
});

test("an empty disk file is distinct from an unreadable version and cannot clear the clipboard", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.locator("#editor").fill("edited");
  await page.evaluate(() => { window.__E2E_FS__["C:/workspace/intro.md"] = ""; });
  await page.keyboard.press("Control+s");
  const dialog = page.getByRole("dialog", { name: "File changed on disk" });
  await expect(dialog.getByRole("button", { name: "Copy disk version" })).toBeDisabled();
  await expect(dialog.getByRole("textbox", { name: "On disk" })).toHaveValue("");
  await expect(dialog.locator("mark")).toHaveText(["End of file", "edited"]);
});

test("a failed disk read never displays a blank file as the saved version", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.evaluate(() => {
    const api = (window as any).__TAURI_INTERNALS__, invoke = api.invoke;
    api.invoke = async (cmd: string, args: Record<string, unknown>) => {
      if (cmd === "write_markdown_file" || cmd === "read_markdown_file") throw new Error("Unavailable");
      return invoke(cmd, args);
    };
  });
  await page.locator("#editor").fill("Unsaved change");
  await page.keyboard.press("Control+s");
  const dialog = page.getByRole("dialog", { name: "Could not save" });
  await expect(dialog.getByText("The file on disk could not be read.")).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Copy disk version" })).toHaveCount(0);
  await expect(dialog.getByRole("textbox")).toHaveValue("Unsaved change");
  await expect(dialog.locator("mark")).toHaveCount(0);
});

test("external Markdown changes survive save and local edits can be saved separately", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.locator("#editor").fill("# Local C");
  await page.evaluate(() => { window.__E2E_FS__["C:/workspace/intro.md"] = "# External D"; });
  await page.keyboard.press("Control+s");
  const dialog = page.getByRole("dialog", { name: "File changed on disk" });
  await expect(dialog.getByLabel("Your edits")).toHaveValue("# Local C");
  await expect(dialog.getByLabel("On disk")).toHaveValue("# External D");
  await page.screenshot({ path: test.info().outputPath("disk-conflict.png") });
  await dialog.getByRole("button", { name: "Save a copy and reload" }).click();
  await expect(page.locator("#editor")).toHaveValue("# External D");
  expect(await page.evaluate(() => window.__E2E_FS__)).toMatchObject({
    "C:/workspace/intro.md": "# External D", "C:/workspace/intro (copy).md": "# Local C",
  });
});

for (const trigger of ["switch", "close"] as const)
test(`named Markdown flushes before quick open, autosaves idle edits and blocks a conflicted ${trigger}`, async ({ page }) => {
  await openWorkspace(page);
  const note = page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ });
  const editor = page.locator("#editor");
  const switchToSetup = async () => {
    await page.keyboard.press("Control+o");
    await page.locator("#quick-results").getByRole("button", { name: /setup\.md/ }).click();
  };
  await note.click();
  await editor.fill("FAST-319");
  await switchToSetup();
  await expect(editor).toHaveValue(/Setup/);
  await note.click();
  await expect(editor).toHaveValue("FAST-319");
  await editor.fill("IDLE-472");
  await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("IDLE-472");
  await editor.fill("KEEP-821");
  await page.evaluate(() => { window.__E2E_FS__["C:/workspace/intro.md"] = "external"; });
  if (trigger === "close") await page.keyboard.press("Meta+w");
  else await switchToSetup();
  await expect(page.getByRole("dialog", { name: "File changed on disk" }).getByLabel("Your edits")).toBeVisible();
  await expect(page.locator(".reading-tabs [aria-current=page]")).toContainText("intro.md");
  await expect(page.locator(".reading-tab")).toHaveCount(2);
  await expect(editor).toHaveValue("KEEP-821");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("external");
});

test("named Markdown recovers from a reload before idle and preserves a divergent revision", async ({ page }) => {
  await openWorkspace(page);
  const note = page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ });
  await note.click();
  const editor = page.locator("#editor");
  await editor.fill("RESTART-603");
  await page.reload();
  // Reload reopens the vault automatically. A transient welcome frame is
  // not a prompt to start a second, competing open.
  await expect(page.locator("#workspace-sidebar")).toBeVisible();
  await expect(editor).toHaveValue("RESTART-603");
  await page.evaluate(() => {
    localStorage.setItem('jtype.note-recovery.v1:["desktop","C:/workspace/guides/setup.md"]', JSON.stringify({ base: "old revision", content: "stale draft" }));
  });
  await page.keyboard.press("Control+o");
  await page.locator("#quick-results").getByRole("button", { name: /setup\.md/ }).click();
  await expect(page.getByRole("dialog").getByRole("textbox")).toHaveValue("stale draft");
  await expect(editor).toHaveValue(/Setup/);
  await page.screenshot({ path: test.info().outputPath("desktop-recovery.png") });
});

test("vault rename previews five links, preserves code and favorites and supports guarded undo", async ({ page }) => {
  await openWorkspace(page);
  const sample = "[[intro]]\n[[intro.md]]\n[[intro|账本]]\n[[intro#Batches]]\n[费用](../intro.md)\n`[[intro.md]]`";
  await page.evaluate(body => { window.__E2E_FS__["C:/workspace/guides/setup.md"] = body; }, sample);
  const tree = page.locator("#workspace-sidebar");
  const note = tree.getByRole("button", { name: "intro.md", exact: true });
  await note.click();
  await page.getByRole("button", { name: "Add to favorites" }).click();
  const rename = async () => {
    await note.click({ button: "right" });
    await page.getByRole("button", { name: "Rename", exact: true }).click();
    const name = page.getByRole("dialog").locator("input");
    await expect(name).toHaveValue("intro");
    await name.fill("Finance");
    await name.press("Enter");
    await expect(page.getByText(/Links: 5 · Files: 1/)).toBeVisible();
  };
  await rename();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(note).toBeVisible();
  await rename();
  await page.screenshot({ path: test.info().outputPath("rename-impact.png") });
  await page.getByRole("button", { name: "Rename and update links" }).click();
  await expect(page.locator("#favorite-list")).toContainText("Finance.md");
  expect(await page.evaluate(() => localStorage.getItem("jtype.recent"))).toContain("Finance.md");
  await page.keyboard.press("Control+o");
  await page.locator("#quick-results").getByRole("button", { name: /setup\.md/ }).click();
  await expect(page.locator("#editor")).toHaveValue(sample.replaceAll("intro","Finance").replace("`[[Finance.md]]`", "`[[intro.md]]`"));
  await expect(page.locator("#preview [data-wikilink]")).toHaveCount(4);
  const references = page.locator("#preview [data-wikilink], #preview a");
  await expect(references).toHaveCount(5);
  for (let index = 0; index < 5; index++) {
    if (index) {
      await page.keyboard.press("Control+o");
      await page.locator("#quick-results").getByRole("button", { name: /setup\.md/ }).click();
      await expect(references).toHaveCount(5);
    }
    await references.nth(index).click();
    await expect(page.locator("#editor")).toHaveValue(/Hello from workspace/);
  }
  await page.getByRole("button", { name: "Undo rename" }).click();
  await expect(page.locator("#favorite-list")).toContainText("intro.md");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/guides/setup.md"])).toBe(sample);
});

for (const occupied of [false, true]) {
  test("bound desktop receives a cloud rename " + (occupied ? "without overwriting a local file" : "without resurrecting the old name"), async ({ page }) => {
    await page.addInitScript(occupied => {
      const content = "# Intro\n\nHello from workspace.";
      window.__VAULT_BINDINGS__ = [{
        workspaceId: "workspace-e2e", workspaceName: "workspace", workspaceSlug: "workspace",
        localVaultPath: "C:/workspace", lastPulledClock: 5,
      }];
      window.__SYNC_BASES__["intro.md"] = content;
      if (occupied) window.__E2E_FS__["C:/workspace/Visit.md"] = "important local data";
      const original = window.fetch;
      const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/sync/pull")) return Response.json({
          workspaceId: "workspace-e2e",
          documents: [{ documentId: "trip", relativePath: "Visit.md", content, title: "Intro",
            status: "published", contentHash: "same", versionId: "v1", updatedClock: 6 }],
          renamedPaths: [{ documentId: "trip", fromRelativePath: "intro.md", toRelativePath: "Visit.md", movedClock: 6 }],
          deletedPaths: [{ relativePath: "intro.md", deletedClock: 6 }], conflicts: [],
        });
        if (url.includes("/sync/push")) {
          const request = JSON.parse(String(init?.body));
          if (request.documents.some((d: { relativePath: string }) => d.relativePath === "intro.md")) throw new Error("stale upload");
          return Response.json({ workspaceId: "workspace-e2e", accepted: 0, documents: [], conflicts: [] });
        }
        return original(input, init);
      };
    }, occupied);
    await page.goto("/");
    await openWorkspace(page);
    await openProfileSettings(page);
    await page.getByRole("button", { name: "Connect in browser" }).click();
    if (occupied) {
      await expect(page.locator("#operation-log")).toContainText("Local file occupies the renamed path: Visit.md");
    } else {
      await expect(page.locator("#account-sync")).toBeEnabled();
      await page.locator("#account-sync").click();
      await expect(page.locator("#operation-log")).toContainText("Synced");
    }
    const [files, bases] = await page.evaluate(() => [window.__E2E_FS__, window.__SYNC_BASES__]);
    const original = "# Intro\n\nHello from workspace.";
    expect(files["C:/workspace/Visit.md"]).toBe(occupied ? "important local data" : original);
    expect(files["C:/workspace/intro.md"]).toBe(occupied ? original : undefined);
    expect(bases[occupied ? "intro.md" : "Visit.md"]).toBe(original);
    if (!occupied) expect(bases["intro.md"]).toBeUndefined();
  });
}

test("disconnecting while a move is in flight leaves the vault local and unchanged", async ({ page }) => {
  await page.addInitScript(() => {
    window.__VAULT_BINDINGS__ = [{ workspaceId: "workspace-e2e", workspaceName: "workspace",
      workspaceSlug: "workspace", localVaultPath: "C:/workspace", lastPulledClock: 5 }];
    const content = "# Intro\n\nHello from workspace.";
    window.__SYNC_BASES__["intro.md"] = content;
    const original = window.fetch;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      if (String(input).includes("/sync/pull")) {
        await new Promise<void>(resolve => {
          document.body.dataset.fetching = "true";
          window.addEventListener("release-pull", () => resolve(), { once: true });
        });
        return Response.json({
          workspaceId: "workspace-e2e", conflicts: [],
          documents: [{ documentId: "trip", relativePath: "Visit.md", content, title: "Intro",
            status: "published", contentHash: "same", versionId: "v1", updatedClock: 6 }],
          renamedPaths: [{ documentId: "trip", fromRelativePath: "intro.md", toRelativePath: "Visit.md", movedClock: 6 }],
        });
      }
      if (String(input).includes("/sync/push")) document.body.dataset.pushed = "true";
      return original(input, init);
    };
  });
  await page.goto("/");
  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-fetching", "true");
  await page.getByRole("button", { name: "General" }).click();
  await page.getByRole("button", { name: "Disconnect", exact: true }).click();
  await page.getByRole("button", { name: "OK" }).click();
  await expect(page.locator("#operation-log")).toContainText("Disconnected cloud sync");
  await page.evaluate(() => window.dispatchEvent(new Event("release-pull")));
  await expect(page.locator("#operation-log")).toContainText("Vault changed during sync");
  expect(await page.evaluate(() => window.__VAULT_BINDINGS__)).toEqual([]);
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toContain("Hello from workspace");
  await expect(page.locator("body")).not.toHaveAttribute("data-pushed", "true");
});

test("desktop toggles only the chosen task and persists it on disk", async ({ page }) => {
  await page.goto("/");
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await editTasks(page);
  await page.keyboard.press("Control+s");
  await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe(toggled);
});

test("undo task waits for a delayed save and survives a quick switch", async ({ page }) => {
  await openWorkspace(page);
  await delayNextWrite(page);
  await page.evaluate(() => {
    window.__E2E_FS__["C:/workspace/intro.md"] = "- [ ] first\r\n- [ ] second";
  });
  const note = page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ });
  await note.click();
  await page.locator("#preview input[type=checkbox]").last().click();
  await expect(page.locator("body")).toHaveAttribute("data-writing", "true");
  await page.getByTitle("Undo task change").click();
  await page.keyboard.press("Control+o");
  await page.locator("#quick-results").getByRole("button", { name: /setup\.md/ }).click();
  await page.evaluate(() => window.dispatchEvent(new Event("finish-save")));
  await expect(page.locator("#editor")).toHaveValue(/Setup/);
  await note.click();
  await expect(page.locator("#editor")).toHaveValue("- [ ] first\n- [ ] second");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("- [ ] first\r\n- [ ] second");
});

test("quick navigation handles aliases, arrows, IME, PDFs and creating from preview", async ({ page }) => {
  const pdf = Array.from(await page.pdf({ width: "400px", height: "400px" }));
  await page.evaluate(bytes => {
    window.__E2E_PDF__ = bytes;
    window.__E2E_FS__["C:/workspace/intro.md"] = "---\naliases: [春季发布]\n---\n# Intro";
  }, pdf);
  await openWorkspace(page);
  await page.locator("#vault-home").getByRole("button", { name: "Quick open" }).click();
  const search = page.locator("#quick-switcher-input");
  await search.press("ArrowDown");
  await expect(page.locator("#quick-results-1")).toHaveAttribute("aria-current", "true");
  await search.fill("春季发布");
  await expect(page.locator("#quick-results-0")).toContainText("intro.md");
  await search.dispatchEvent("keydown", { key: "Enter", isComposing: true });
  await expect(search).toBeVisible();
  await page.screenshot({ path: test.info().outputPath("quick-desktop.png") });
  await search.press("Enter");
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/# Intro/);
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("Toggle preview mode");
  await page.keyboard.press("Enter");
  await expect(editor).not.toBeVisible();
  await page.keyboard.press("Control+o");
  await search.fill("Receipt.md");
  await expect(page.locator("#quick-results-0")).toContainText("Receipt.md");
  await search.press("Enter");
  await expect(editor).toBeFocused();
  await page.keyboard.type("first sentence");
  await page.keyboard.press("Control+o");
  await search.fill("sample.pdf");
  await expect(page.locator("#quick-results button")).toHaveCount(1);
  await search.press("Enter");
  await expect(page.locator("canvas").first()).toBeVisible();
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/Receipt.md"])).toBe("first sentence");
  await page.keyboard.press("Control+o");
  await search.fill("Mouse");
  await page.locator("#quick-results").getByRole("button", { name: /Create.*Mouse.md/ }).click();
  await expect(editor).toBeFocused();
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/Mouse.md"])).toBe("");
});

test("desktop bilingual commands share search terms with shortcut settings and remember runs", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const search = page.getByLabel("Search commands");
  await page.keyboard.press("Control+Shift+P");
  await search.fill("保存");
  await expect(page.locator("#command-results-0")).toBeDisabled();
  await search.press("Enter");
  await expect(search).toBeVisible();
  await search.fill("新建");
  await expect(page.locator("#command-results")).toContainText("untitled");
  await search.press("Escape");
  await page.locator("#editor").fill("Saved from 保存");
  await page.keyboard.press("Control+Shift+P");
  await search.fill("保存");
  await expect(page.locator("#command-results-0")).toBeEnabled();
  await page.screenshot({ path: test.info().outputPath("commands-desktop.png") });
  await search.press("Enter");
  await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("Saved from 保存");
  await page.locator("#editor").fill("Updated");
  await page.keyboard.press("Control+Shift+P");
  await expect(page.locator("#command-results-0")).toContainText("Save current file");
  await search.press("Escape");
  await page.keyboard.press("Control+Comma");
  await page.getByRole("button", { name: "Keyboard shortcuts" }).click();
  await page.getByLabel("Search shortcuts").fill("新建");
  await expect(page.getByText("New untitled document")).toBeVisible();
  const modifier = await page.evaluate(() => navigator.platform.includes("Mac") ? "⌘ N" : "Ctrl+N");
  await expect(page.getByText(modifier, { exact: true })).toBeVisible();
});

test("draft guard protects switching to a PDF and a competing save-as write", async ({ page }) => {
  await page.evaluate(bytes => { window.__E2E_PDF__ = bytes; }, Array.from(await page.pdf()));
  await openWorkspace(page);
  await createDraft(page);
  await page.locator("#editor").fill("Local unsaved");
  await page.keyboard.press("Control+o");
  await page.locator("#quick-switcher-input").fill("sample.pdf");
  await page.keyboard.press("Enter");
  await page.getByRole("dialog").getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator("#editor")).toHaveValue("Local unsaved");
  await page.evaluate(() => {
    const api = (window as any).__TAURI_INTERNALS__;
    const original = api.invoke;
    api.invoke = (cmd: string, args: any) => {
      if (cmd === "write_markdown_file" && args.path.endsWith("Race.md")) window.__E2E_FS__[args.path] = "External edit";
      return original(cmd, args);
    };
  });
  await page.getByRole("button", { name: "Save as…" }).click();
  await page.getByPlaceholder("Document name").fill("Race");
  await page.getByRole("button", { name: "Create" }).click();
  await expect(page.locator("#operation-log")).toContainText("File changed on disk");
  await expect(page.getByRole("button", { name: "Save as…" })).toBeVisible();
  await expect(page.locator("#editor")).toHaveValue("Local unsaved");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/Race.md"])).toBe("External edit");
});

test("independent creations without a sync base keep both local and remote bytes", async ({ page }) => {
  await page.addInitScript(() => {
    window.__VAULT_BINDINGS__ = [{
      workspaceId: "workspace-e2e", workspaceName: "workspace", workspaceSlug: "workspace",
      localVaultPath: "C:/workspace", lastPulledClock: 5,
    }];
    window.__E2E_FS__["C:/workspace/Receipt.md"] = "Unsynced local";
    const original = window.fetch;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/sync/pull")) return Response.json({
        workspaceId: "workspace-e2e", deletedPaths: [], conflicts: [],
        documents: [{ documentId: "other", relativePath: "Receipt.md", content: "Independent remote",
          contentHash: "v2", title: "Cloud", updatedClock: 6 }],
      });
      if (url.includes("/sync/push")) {
        window.__SYNC_REQUESTS__.push(JSON.parse(String(init?.body)));
        return Response.json({ workspaceId: "workspace-e2e", accepted: 0, documents: [], conflicts: [] });
      }
      return original(input, init);
    };
  });
  await page.goto("/");
  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#operation-log")).toContainText("Rename the local file before syncing. Receipt.md");
  const result = await page.evaluate(() => [window.__E2E_FS__["C:/workspace/Receipt.md"], window.__SYNC_REQUESTS__.length]);
  expect(result).toEqual(["Unsynced local", 0]);
});

test("verify sync replaces a stale file only after checking its common revision", async ({ page }) => {
  await page.addInitScript(() => {
    window.__VAULT_BINDINGS__ = [{
      workspaceId: "workspace-e2e", workspaceName: "workspace", workspaceSlug: "workspace",
      localVaultPath: "C:/workspace", lastPulledClock: 9,
    }];
    window.__SYNC_BASES__["intro.md"] = window.__E2E_FS__["C:/workspace/intro.md"];
    const original = window.fetch;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const doc = { documentId: "intro", relativePath: "intro.md", contentHash: "new", updatedClock: 7, content: "B", title: "New" };
      if (url.includes("/manifest")) return Response.json({ documents: [doc] });
      if (url.includes("/sync/pull")) {
        const since = JSON.parse(String(init?.body)).sinceClock;
        return Response.json({ workspaceId: "workspace-e2e", documents: since === 6 ? [doc] : [], deletedPaths: [], conflicts: [] });
      }
      return original(input, init);
    };
  });
  await page.goto("/");
  await openWorkspace(page);
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect(page.locator("#account-sync")).toBeEnabled();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("repair");
  await page.locator("#command-results").getByRole("button", { name: /Verify and repair/ }).click();
  await expect.poll(() => page.evaluate(() =>
    [window.__E2E_FS__["C:/workspace/intro.md"], window.__SYNC_BASES__["intro.md"]])).toEqual(["B", "B"]);
});

test("desktop full-text hits navigate without losing results and modern views reload without rewriting files", async ({ page }) => {
  const notes = [
    { documentId: "doc-1", contentHash: "abc", relativePath: "intro.md", content: "---\nowner: Lin\ntags: [field]\n---\n## 雨燕回声\n\n- [ ] 复查 雨燕回声" },
    { documentId: "doc-2", contentHash: "def", relativePath: "guides/setup.md", content: "# Section\n\n另一处 雨燕回声 #field" },
  ];
  await page.evaluate(rows => { for (const n of rows) window.__E2E_FS__["C:/workspace/" + n.relativePath] = n.content; }, notes);
  await openWorkspace(page);
  await expect(page.locator("#vault-home")).toBeVisible();
  await page.keyboard.press("Control+Shift+F");
  const input = page.getByLabel("Search note contents");
  const results = page.getByTestId("note-matches");
  await expect(page.getByRole("button", { name: "Relevance", exact: true })).toHaveAttribute("aria-pressed", "true");
  await input.fill("Lin 复查");
  await expect(results).toContainText("intro.md");
  await expect(results).not.toContainText("setup.md");
  await page.getByRole("button", { name: "Exact match", exact: true }).click();
  await expect(page.getByText("No matches", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Relevance", exact: true }).click();
  await input.fill("雨燕回声");
  const hits = results.getByRole("button").filter({ hasText: "雨燕回声" });
  await expect(hits).toHaveCount(3);
  for (const i of [2, 0, 1]) {
    await hits.nth(i).click();
    await expect(hits.nth(i)).toHaveAttribute("aria-current", "true");
    expect(await page.locator("#editor").evaluate((e: HTMLTextAreaElement) => e.value.slice(e.selectionStart, e.selectionEnd))).toBe("雨燕回声");
  }
  await page.screenshot({ path: test.info().outputPath("search-desktop.png") });
  await input.fill("path:guides tag:#field");
  await expect(results).toContainText("guides/setup.md");
  await expect(results).not.toContainText("intro.md");
  await input.fill('task-todo:""');
  await expect(results).toContainText("复查");
  await input.fill("雨燕回声");
  await page.getByRole("button", { name: "Bookmark heading 雨燕回声" }).click();
  const dialog = page.getByRole("dialog").locator("input");
  await dialog.fill("Research heading");
  await dialog.press("Enter");
  await expect(page.getByText("Research heading", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Close search", exact: true }).click();
  await page.getByTitle("New Document", { exact: true }).first().click();
  await page.getByText("View existing notes", { exact: true }).click();
  await expect(results.getByRole("table")).toContainText("Lin");
  await input.fill("[owner:Lin]");
  await page.getByRole("button", { name: "Exact match", exact: true }).click();
  await page.getByRole("button", { name: "Card view", exact: true }).click();
  await expect(results).not.toContainText("guides/setup.md");
  await page.getByRole("button", { name: "Save view", exact: true }).click();
  await dialog.fill("Research owner");
  await dialog.press("Enter");
  await expect(page.getByText("Research owner", { exact: true })).toBeVisible();
  await page.reload();
  notes[1].content = "---\nowner: Lin\n---\n" + notes[1].content;
  await page.evaluate(rows => { for (const n of rows) window.__E2E_FS__["C:/workspace/" + n.relativePath] = n.content; }, notes);
  await page.getByText("Research owner", { exact: true }).click();
  await expect(input).toHaveValue("[owner:Lin]");
  await expect(page.getByRole("button", { name: "Exact match", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(results).toContainText("intro.md");
  await expect(results).toContainText("guides/setup.md");
  await page.getByText("Research heading", { exact: true }).click();
  await expect(results).toContainText("雨燕回声");
  await expect(results).not.toContainText("guides/setup.md");
  await page.getByRole("button", { name: "Remove saved view Research heading" }).click();
  await expect(page.getByText("Research heading", { exact: true })).toHaveCount(0);
  for (const n of notes) expect(await page.evaluate(p => window.__E2E_FS__["C:/workspace/" + p], n.relativePath)).toBe(n.content);
});

test("desktop full-text updates saved notes, handles blocked storage and discards stale reads", async ({ page }) => {
  await page.evaluate(() => {
    window.__E2E_FS__["C:/workspace/extra.md"] = "# Extra\n\nshared example";
    const store = Storage.prototype.setItem;
    Storage.prototype.setItem = function(k, v) {
      if (k.startsWith("jtype.search.")) throw new Error("quota exceeded");
      store.call(this, k, v);
    };
  });
  await openWorkspace(page);
  await page.getByRole("button", { name: "Search notes", exact: true }).click();
  const input = page.getByLabel("Search note contents");
  await input.fill("path:");
  const hits = page.getByTestId("note-matches");
  await expect(hits).toContainText("extra.md");
  await page.getByRole("button", { name: "Save view", exact: true }).click();
  await page.getByRole("dialog").locator("input").press("Enter");
  await expect(page.getByText("Could not save this view on this device.")).toBeVisible();
  await hits.getByTitle("intro.md").click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from workspace/);
  await editor.fill("# Intro\n\nOnlyAfterSave");
  await editor.press("Control+s");
  await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toContain("OnlyAfterSave");
  await hits.getByTitle("guides/setup.md").click();
  await expect(editor).toHaveValue(/Install and run/);
  await input.fill("OnlyAfterSave");
  await expect(hits).toContainText("intro.md");
  await input.fill("Hello from workspace");
  await expect(hits).not.toContainText("intro.md");
  await input.fill("path:");
  await page.evaluate(() => { window.__DEFER_READ__ = "C:/workspace/intro.md"; });
  await hits.getByTitle("intro.md").click();
  await page.waitForFunction(() => !!window.__RELEASE_READ__);
  await expect(page.locator("#operation-log")).toContainText("Opening...");
  await input.fill("path:guides");
  await expect(page.locator("#operation-log")).not.toContainText("Opening...");
  await hits.getByTitle("guides/setup.md").click();
  await page.evaluate(() => window.__RELEASE_READ__!());
  await expect(hits.getByTitle("guides/setup.md")).toHaveAttribute("aria-current", "true");
  await expect(editor).toHaveValue(/Install and run/);
});

test("desktop wiki suggestions, graph depth and backlinks, then jump to PDF page 2", async ({ page, context }) => {
  const print = await context.newPage();
  await print.setContent('<div style="height:1200px">Birds</div>');
  const pdf = await print.pdf({ width: "440px", height: "550px" });
  await print.close();
  const intro = "# Trip\n\n[[sample.pdf#page=2|Guide page two]]\n\n";
  const setup = "# Setup\n\n" + "Context text\n\n".repeat(36) + "## Section Nine\n\n#research";
  await page.evaluate(({ bytes, intro, setup }) => {
    window.__E2E_PDF__ = bytes;
    window.__E2E_FS__["C:/workspace/intro.md"] = intro;
    window.__E2E_FS__["C:/workspace/guides/setup.md"] = setup;
  }, { bytes: Array.from(pdf), intro, setup });
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(intro);
  await editor.fill(intro + "[[setup#Nine");
  const row = page.getByRole("option", { name: /Section Nine/ });
  await expect(row).toBeVisible();
  await editor.press("Enter");
  await expect(editor).toHaveValue(intro + "[[guides/setup.md#Section Nine]]");
  const preview = page.locator("article.preview");
  await expect(preview.locator("[data-wikilink]")).toHaveCount(2);
  await preview.locator("[data-wikilink]").last().press("Enter");
  await expect(editor).toHaveValue(setup);
  await expect.poll(() => preview.evaluate(el => el.scrollTop)).toBeGreaterThan(100);
  await page.getByRole("button", { name: "Note graph", exact: true }).click();
  const graph = page.getByRole("region", { name: "Note graph" });
  await expect(graph).toContainText("Backlinks · 1");
  await graph.getByLabel("Depth").selectOption("2");
  await graph.getByRole("button", { name: "Include tags" }).click();
  await expect(graph.getByText("#research", { exact: true }).last()).toBeVisible();
  await expect(graph.getByText("sample.pdf", { exact: true }).last()).toBeVisible();
  await page.screenshot({ path: test.info().outputPath("graph-desktop.png") });
  await graph.getByRole("button", { name: /intro.md · L5/ }).click();
  await expect(editor).toHaveValue(intro + "[[guides/setup.md#Section Nine]]");
  await expect.poll(() => editor.evaluate((el: HTMLTextAreaElement) => el.value.slice(el.selectionStart, el.selectionEnd))).toBe("[[guides/setup.md#Section Nine]]");
  await graph.getByRole("button", { name: "All files" }).click();
  await graph.getByLabel("Filter paths").fill("guides");
  await expect(graph.getByText("guides/setup.md", { exact: true }).last()).toBeVisible();
  await graph.getByRole("button", { name: "Close graph" }).click();
  await preview.getByText("Guide page two").click();
  const second = page.locator('.pdf-page-wrapper[data-page-number="2"]');
  await expect(second).toBeVisible();
  await expect.poll(() => second.evaluate(el => Math.abs(el.getBoundingClientRect().top - el.parentElement!.parentElement!.getBoundingClientRect().top))).toBeLessThan(20);
});

test("desktop writing tools open a day twice and use a template only once", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  const open = page.getByRole("button", {name: "Daily note", exact:true});
  await open.click();
  await page.getByLabel("Date", {exact:true}).fill("2024-03-01");
  await page.getByLabel("Previous day").click();
  await expect(page.getByLabel("Date", {exact:true})).toHaveValue("2024-02-29");
  await page.getByLabel("Daily folder").fill("Journal");
  await page.getByLabel("Template for new days").fill("Log {{date}}");
  await page.screenshot({path:test.info().outputPath("calendar-desktop.png")});
  await page.getByLabel("Open daily note").click();
  await expect(editor).toHaveValue("Log 2024-02-29");
  await open.click();
  await expect(page.getByLabel("Daily folder")).toHaveValue("Journal");
  await page.getByLabel("Date", {exact:true}).fill("2024-02-29");
  await page.getByLabel("Template for new days").fill("must not replace");
  await page.getByLabel("Open daily note").click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(editor).toHaveValue("Log 2024-02-29");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/Journal/2024-02-29.md"])).toBe("Log 2024-02-29");
});

test("desktop writing tools extract an unsaved paragraph, then undo without deleting its card", async ({page}) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  await editor.fill("# Interview\n\nOrbit 527");
  await editor.evaluate((node: HTMLTextAreaElement) => node.setSelectionRange(node.value.indexOf("Orbit"), node.value.length));
  await editor.dispatchEvent("contextmenu", { clientX: 400, clientY: 160 });
  await page.getByRole("button", {name:"Extract to board card"}).click();
  await page.getByLabel("Destination name").fill("Orbit");
  await page.screenshot({path:test.info().outputPath("selection-desktop.png")});
  await page.getByRole("dialog").getByRole("button", {name:"Extract to board card"}).click();
  await expect(editor).toHaveValue(/Interview\n\n\[\[\/.*\/Orbit.md\|Orbit\]\]/);
  await page.getByLabel("Undo extraction").first().click();
  await page.getByRole("dialog").getByRole("button",{name:"Undo extraction"}).click();
  await expect(editor).toHaveValue("# Interview\n\nOrbit 527");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/roadmap/Orbit.md"])).toContain("Orbit 527\n\n↩ [[/intro.md#Interview]]");
});

test("normal desktop close waits for the pending history snapshot", async ({ page }) => {
  await openWorkspace(page);
  const intro = page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ });
  await intro.click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  // Hold the first history connection after the file is written. The real
  // IndexedDB transaction runs when the test releases the success event.
  await page.evaluate(() => {
    const open = indexedDB.open.bind(indexedDB);
    indexedDB.open = (name, version) => {
      const request = open(name, version);
      if (name === "jtype.local-revisions") {
        indexedDB.open = open;
        request.addEventListener("success", event => {
          event.stopImmediatePropagation();
          const db = request.result;
          const transaction = db.transaction.bind(db);
          db.transaction = (...args) => {
            const tx = transaction(...args);
            if (tx.mode === "readwrite") {
              tx.addEventListener("complete", () => window.__CLOSE_TRACE__.push("committed"));
            }
            return tx;
          };
          window.__RELEASE_HISTORY__ = () => request.dispatchEvent(new Event("success"));
        }, { once: true });
      }
      return request;
    };
  });
  await editor.fill("pending close");
  await editor.press("Control+s");
  await page.waitForFunction(() => !!window.__RELEASE_HISTORY__);
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("pending close");
  await page.evaluate(() => { window.__REQUEST_CLOSE__(); });
  await expect(page.locator("#operation-log")).toContainText("Saving...");
  expect(await page.evaluate(() => window.__CLOSE_TRACE__)).toEqual([]);
  await page.evaluate(() => window.__RELEASE_HISTORY__());
  await expect.poll(() => page.evaluate(() => window.__CLOSE_TRACE__)).toEqual(["committed", "destroy"]);
  await page.addInitScript(() => { window.__E2E_FS__["C:/workspace/intro.md"] = "pending close"; });
  await page.reload();
  await intro.click();
  await expect(editor).toHaveValue("pending close");
  await page.getByRole("button", { name: "Version history" }).click();
  await expect(page.getByRole("dialog").locator("pre")).toContainText("Hello from");
});

test("desktop writing tools inspect, copy and restore an old revision", async ({page,context}) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  await editor.fill("new revision");
  await editor.press("Control+s");
  await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("new revision");
  // The filesystem mock updates before the history transaction commits.
  await expect(page.locator("#operation-log")).toContainText("Saved intro.md.");
  await page.addInitScript(() => { window.__E2E_FS__["C:/workspace/intro.md"] = "new revision"; });
  await page.reload();
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await expect(editor).toHaveValue("new revision");
  await context.grantPermissions(["clipboard-read","clipboard-write"]);
  await page.getByRole("button",{name:"Version history"}).click();
  await expect(page.getByRole("dialog")).toContainText("Changed range");
  await page.screenshot({path:test.info().outputPath("history-desktop.png")});
  await page.getByLabel("Copy version").click();
  await expect(page.getByRole("dialog")).toContainText("Copied");
  await expect(editor).toHaveValue(/new revision/);
  await page.getByLabel("Restore this version").click();
  await expect(editor).toHaveValue(/Hello from/);
  await page.getByRole("button",{name:"Version history"}).click();
  await expect(page.getByRole("dialog").locator("pre")).toHaveText("new revision");
});

test("writing tools recognize a matching daily note without pushing a second creation", async ({page}) => {
  await page.addInitScript(() => {
    window.__VAULT_BINDINGS__ = [{
      workspaceId: "workspace-e2e", workspaceName: "workspace", workspaceSlug: "workspace",
      localVaultPath: "C:/workspace", lastPulledClock: 5,
    }];
    window.__E2E_FS__["C:/workspace/intro.md"] = "Shared template";
    const original = window.fetch;
    const account = { username: "jack", displayName: "Jack", email: "", emailVerified: false };
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      if (String(input).includes("/sync/pull")) return Response.json({
        workspaceId:"workspace-e2e", deletedPaths:[], conflicts:[],
        documents:[{ documentId:"same", relativePath:"intro.md", content:"Shared template",
          contentHash:"v2", title:"Daily", updatedClock:6 }],
      });
      if (String(input).includes("/sync/push")) {
        window.__SYNC_REQUESTS__.push(JSON.parse(String(init?.body)));
        return Response.json({workspaceId:"workspace-e2e",accepted:0,documents:[],conflicts:[]});
      }
      return original(input, init);
    };
  });
  await page.goto("/");
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  await page.locator("#editor").fill("New daily draft");
  await openProfileSettings(page);
  await page.getByRole("button", { name: "Connect in browser" }).click();
  await expect.poll(() => page.evaluate(() => window.__SYNC_BASES__["intro.md"])).toBe("Shared template");
  await expect(page.locator("#editor")).toHaveValue("New daily draft");
  await page.locator("#account-sync").click();
  await expect.poll(() => page.evaluate(() => window.__SYNC_REQUESTS__.length)).toBeGreaterThan(0);
  const writes = await page.evaluate(() => window.__SYNC_REQUESTS__.flatMap((r:any) => r.documents));
  expect(writes.filter((d:any) => d.relativePath === "intro.md" && d.createOnly)).toEqual([]);
});

test("writing tools preserve a prior revision when the disk changed before restore", async ({page}) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.locator("#editor");
  await editor.fill("B");
  await editor.press("Control+s");
  await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("B");
  await page.getByLabel("Version history").click();
  await page.evaluate(() => {window.__E2E_FS__["C:/workspace/intro.md"] = "C";});
  await page.getByLabel("Restore this version").click();
  await expect(page.getByRole("dialog").locator("pre")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(editor).toHaveValue("B");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("C");
  await page.getByLabel("Version history").click();
  await expect(page.getByRole("dialog").locator("pre")).toContainText("Hello from workspace");
});

test("desktop keeps the full active tab visible on resize and keyboard navigation", async ({ page }) => {
  await page.evaluate(async paths => {
    for (const relativePath of paths) {
      await window.__TAURI_INTERNALS__.invoke("create_vault_note", {
        rootPath: "C:/workspace", relativePath, content: "# " + relativePath,
      });
    }
  }, longTabs);
  await openWorkspace(page);
  await checkTabOverflow(page, "desktop");
});

test("desktop reading desk and focus mode preserve position across note switches and reloads", async ({ page, context }) => {
  const print = await context.newPage();
  await print.setContent('<h1 style="break-after:page">Field guide</h1><h1>02 · Trail journal</h1><p>ORBIT 527</p>');
  const pdf = await print.pdf({ width: "440px", height: "550px" });
  await print.close();
  const intro = sampleNote;
  const setup = "# Setup\n\n" + "Context text\n\n".repeat(36) + "## Section Nine\n\n#research";
  await page.evaluate(({ bytes, intro, setup }) => {
    window.__E2E_PDF__ = bytes;
    window.__E2E_FS__["C:/workspace/intro.md"] = intro;
    window.__E2E_FS__["C:/workspace/guides/setup.md"] = setup;
  }, { bytes: Array.from(pdf), intro, setup });
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(intro);

  await checkReading(page, "desktop", async () => {
    const content = await editor.inputValue();
    await page.addInitScript(({ bytes, content }) => {
      window.__E2E_PDF__ = bytes;
      window.__E2E_FS__["C:/workspace/intro.md"] = content;
    }, { bytes: Array.from(pdf), content });
    await page.reload();
    await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  });
});

test("single file focus mode can exit without any vault tools", async ({ page }) => {
  await openFile(page);
  await expect(page.locator("#editor")).toHaveValue(/Hello from/);
  await expect(page.getByLabel("Open beside")).toHaveCount(0);
  await page.getByLabel("Focus mode", { exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Focus mode", { exact: true })).toBeVisible();
});

test("focus mode and Markdown info stay out of PDF, board and diagram surfaces", async ({ page }) => {
  const pdf = await page.pdf({ width: "400px", height: "400px" });
  await page.evaluate(bytes => {
    window.__E2E_PDF__ = bytes;
    window.__E2E_FS__["C:/workspace/chart.mmd"] = "flowchart LR\n  A --> B";
  }, Array.from(pdf));
  await openWorkspace(page);
  const tree = page.locator("#workspace-sidebar");
  await tree.getByRole("button", { name: /intro\.md/ }).click();
  await expect(page.locator("#document-panel")).toBeVisible();
  await page.getByLabel("Focus mode", { exact: true }).click();
  await expect(page.locator("#document-panel")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.locator("#document-panel")).toBeVisible();
  for (const [file, selector] of [["roadmap.board", "text=Product roadmap"], ["sample.pdf", "canvas"], ["chart.mmd", ".mermaid-standalone"]]) {
    await tree.getByRole("button", { name: new RegExp(file) }).click();
    await expect(page.locator(selector).first()).toBeVisible();
    await expect(page.locator("#document-panel")).toHaveCount(0);
    await expect(page.locator(".reading-toolbar")).toHaveCount(0);
  }
});

test("writing tools empty history and full local storage never clobber current content", async ({ page }) => {
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  const clock = page.getByRole("button", { name: "Version history" });
  await clock.click();
  await expect(page.getByRole("dialog")).toContainText("No saved versions yet");
  await page.keyboard.press("Escape");
  await editor.fill("Keep B");
  await editor.press("Control+s");
  await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("Keep B");
  await clock.click();
  await expect(page.getByRole("dialog").locator("pre")).toContainText("Hello from");
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function(data, key) {
      if (this.transaction.db.name === "jtype.local-revisions") throw new DOMException("Storage full", "QuotaExceededError");
      return put.call(this,data,key);
    };
  });
  await page.getByLabel("Restore this version").click();
  await expect(page.getByRole("dialog").getByRole("status")).toContainText("Storage full");
  await expect(editor).toHaveValue("Keep B");
  expect(await page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe("Keep B");
});

for (const failure of [false, true]) {
  test(`opening a board retires a pending note before late ${failure ? "failure" : "success"}`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("jtype-locale", "zh"));
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hans");
    await openWorkspace(page);
    const tree = page.locator("#workspace-sidebar");
    const log = page.locator("#operation-log span").first();
    await page.evaluate(() => { window.__DEFER_READ__ = "C:/workspace/intro.md"; });
    await tree.getByRole("button", { name: /intro\.md/ }).click();
    await page.waitForFunction(() => !!window.__RELEASE_READ__);
    await expect(log).toHaveText("正在打开…");
    await tree.getByRole("button", { name: /roadmap\.board/ }).click();
    await expect(page.getByText("Product roadmap")).toBeVisible();
    await expect(log).toHaveText("已打开 roadmap.board。");
    await page.evaluate(async fail => {
      if (fail) window.__REJECT_READ__!();
      else window.__RELEASE_READ__!();
      await new Promise(requestAnimationFrame);
    }, failure);
    await expect(log).toHaveText("已打开 roadmap.board。");
    await expect(page.getByText("Product roadmap")).toBeVisible();
  });
}

test("opening a note restores it in the right vault, and typing cancels another read", async ({ page }) => {
  await openWorkspace(page);
  const tree = page.locator("#workspace-sidebar");
  const log = page.locator("#operation-log span").first();
  await tree.getByRole("button", { name: /intro\.md/ }).click();
  await expect(log).toHaveText("Opened intro.md.");
  await page.reload();
  await expect(page.locator("#editor")).toHaveValue(/Hello from workspace/);
  await expect(log).toHaveText("Opened intro.md.");
  await page.evaluate(() => { window.__DEFER_READ__ = "C:/workspace/guides/setup.md"; });
  await tree.getByRole("button", { name: /^guides$/ }).first().click();
  await tree.getByRole("button", { name: /setup\.md/ }).click();
  await page.waitForFunction(() => !!window.__RELEASE_READ__);
  await expect(log).toHaveText("Opening...");
  await page.locator("#editor").fill("Retain this change");
  await expect(log).not.toContainText("Opening");
  await page.evaluate(() => window.__RELEASE_READ__!());
  await expect(page.locator("#editor")).toHaveValue("Retain this change");
  await expect(log).not.toContainText("Opening");
});

test("failed vault restoration does not start a second read", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("jtype.lastWorkspacePath", JSON.stringify("C:/missing"));
    localStorage.setItem("jtype.lastFilePath", JSON.stringify("C:/missing/saved.md"));
  });
  await page.reload();
  await expect(page.locator("#operation-log")).toContainText("Vault unavailable");
  await expect(page.locator("#welcome-open-folder")).toBeVisible();
});

test("desktop language changes redraw the current status and persist across reload", async ({ page }) => {
  await page.setViewportSize({ width: 1480, height: 1120 });
  await openWorkspace(page);
  await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
  const log = page.locator("#operation-log span").first();
  await expect(log).toHaveText("Opened intro.md.");
  await checkLocalizedPropertyLabels(page, "en");
  const menu = () => page.evaluate(() => window.__NATIVE_MENU__);
  await expect.poll(menu).toMatchObject({ File: "File", Copy: "Copy", "Quit JType": "Quit JType" });
  for (const [language, gear, about, label, opened, native] of [
    ["zh", "Settings", "About", "Language", "已打开 intro.md。", { File: "文件", Copy: "复制", "Quit JType": "退出 JType" }],
    ["ja", "设置", "关于", "语言", "intro.md を開きました。", { File: "ファイル", Copy: "コピー", "Quit JType": "JType を終了" }],
    ["ko", "設定", "概要", "言語", "intro.md을 열었습니다.", { File: "파일", Copy: "복사하기", "Quit JType": "JType 종료" }],
  ] as const) {
    await page.locator("#sync-panel-button").click();
    await page.getByRole("menuitem", { name: gear, exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: about, exact: true }).click();
    await dialog.getByLabel(label, { exact: true }).selectOption(language);
    await expect(log).toHaveText(opened);
    await expect.poll(menu).toMatchObject(native);
    await page.keyboard.press("Escape");
    await checkLocalizedPropertyLabels(page, language);
    await page.reload();
    await expect(log).toHaveText(opened);
    await expect.poll(menu).toMatchObject(native);
    await expect(page.locator("#editor")).toHaveValue(/Hello from workspace/);
  }
});

test("a delayed file watcher refresh cannot switch back to a previous vault", async ({ page }) => {
  await openWorkspace(page);
  await page.waitForFunction(() => !!window.__VAULT_CHANGED__);
  // Skip the watcher's one-second suppression of recent local writes.
  await page.clock.setFixedTime(new Date(Date.now() + 5000));
  await page.evaluate(() => {
    window.__DELAY_REFRESH__ = true;
    window.__VAULT_CHANGED__();
  });
  await page.waitForFunction(() => !!window.__RELEASE_REFRESH__);
  await page.evaluate(() => { window.__NEXT_VAULT__ = "C:/second"; });
  await page.locator("#workspace-name").click();
  await page.getByRole("menuitem", { name: /Open another vault/ }).click();
  await expect(page.locator("#workspace-name")).toHaveText("second");
  await page.evaluate(async () => {
    window.__RELEASE_REFRESH__!();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await expect(page.locator("#workspace-name")).toHaveText("second");
  await expect(page.locator("#operation-log")).not.toContainText("Opening...");
});

for (const draft of [true, false]) {
  test(`dropping a PDF preserves ${draft ? "an unsaved draft" : "edits made during import"}`, async ({ page }) => {
    await openWorkspace(page);
    if (draft) await createDraft(page);
    else await page.locator("#workspace-sidebar").getByRole("button", { name: /intro\.md/ }).click();
    const editor = page.getByLabel("Markdown editor");
    await expect(editor).toBeVisible();
    if (draft) await editor.fill("# Keep this");
    await page.waitForFunction(() => !!window.__DROP_PDF__);
    await page.evaluate(() => window.__DROP_PDF__());
    await page.waitForFunction(() => !!window.__RELEASE_IMPORT__);
    if (!draft) await editor.fill("# Keep this");
    await page.evaluate(async () => {
      window.__RELEASE_IMPORT__!();
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    await expect(editor).toHaveValue("# Keep this");
    if (draft) await expect(page.getByRole("button", { name: "Discard draft" })).toBeVisible();
  });
}

test("large vault retains keyboard focus on expansion and opens a late row", async ({ page }) => {
  await page.evaluate(() => {
    window.__E2E_TREE_SIZE__ = 157;
    window.__E2E_FS__["C:/workspace/z0155.md"] = "# Reached the end";
  });
  await openWorkspace(page);
  const folder = page.locator("[data-file-scroll] .tree-button").filter({ hasText: "guides" });
  await folder.press("Enter");
  await expect(folder).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("[data-file-scroll] .tree-button").filter({ hasText: "setup.md" })).toBeFocused();
  await checkTreeEnd(page, "z0155.md");
});

test("desktop immediate preview respects split view heading jumps", async ({ page }) => {
  await page.evaluate(setup => {
    window.__E2E_FS__["C:/workspace/intro.md"] = "[[guides/setup#Deep|Jump]]";
    window.__E2E_FS__["C:/workspace/guides/setup.md"] = setup;
  }, deepSetup);
  await openWorkspace(page);
  const tree = page.locator("[data-file-scroll]");
  await tree.getByText("guides", { exact: true }).click();
  await tree.getByText("setup.md", { exact: true }).click();
  await checkFragment(page);
});

test("delayed attachment cannot overwrite a newer preview", async ({ page }) => {
  await page.evaluate(() => { window.__E2E_FS__["C:/workspace/intro.md"] = "![old](slow.png)"; });
  await openWorkspace(page);
  await page.locator("[data-file-scroll]").getByText("intro.md", { exact: true }).click();
  await page.waitForFunction(() => !!window.__E2E_IMAGE_READY__);
  await page.locator("#editor").fill("![new](fast.png)");
  const img = page.locator('#preview img[alt="new"]');
  await expect(img).toHaveAttribute("src", /^blob:/);
  const src = await img.getAttribute("src");
  await page.evaluate(async () => {
    window.__E2E_IMAGE_READY__!();
    await new Promise(resolve => requestAnimationFrame(resolve));
  });
  await expect(img).toHaveAttribute("src", src!);
});

test("raw PDF jumps to the last page, bounds canvases and searches every page", async ({ page, context }) => {
  const printer = await context.newPage();
  await printer.setContent(Array.from({ length: 48 }, (_, i) =>
    `<section style="break-after:page">Station ${i + 1}</section>`).join(""));
  const pdf = await printer.pdf({ width: "420px", height: "540px" });
  await printer.close();
  await page.evaluate(bytes => {
    window.__E2E_PDF__ = bytes;
    window.__E2E_FS__["C:/workspace/intro.md"] = "[[sample.pdf#page=48|Last stop]]";
  }, Array.from(pdf));
  await openWorkspace(page);
  await page.locator("[data-file-scroll]").getByText("intro.md", { exact: true }).click();
  await page.locator("#preview [data-wikilink]").click();
  const last = page.locator('[data-page-number="48"]');
  await expect(last.locator("canvas")).toBeInViewport();
  await expect(last.locator(".textLayer")).toContainText("Station 48");
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("find");
  await page.getByRole("button", { name: /Find in document/ }).click();
  await page.locator("#find-input").fill("Station 21");
  const match = page.locator('[data-page-number="21"]');
  await expect(match.locator(".pdf-find-active")).toBeInViewport();
  await expect(match.locator("canvas")).toBeInViewport();
  await expect(last.locator("canvas")).toHaveCount(0);
  expect(await page.locator("canvas.pdf-page").count()).toBeLessThan(10);
  await last.evaluate(el => el.scrollIntoView());
  await expect(last.locator("canvas")).toBeInViewport();
});

test("a missing last note still restores the vault and allows opening another file", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("jtype.lastWorkspacePath", JSON.stringify("C:/workspace"));
    localStorage.setItem("jtype.lastFilePath", JSON.stringify("C:/workspace/removed.md"));
  });
  await page.reload();
  await expect(page.locator("#operation-log")).toContainText("Note has moved");
  await expect(page.locator("#editor")).toHaveCount(0);
  await page.locator("[data-file-scroll]").getByText("intro.md", { exact: true }).click();
  await expect(page.locator("#editor")).toHaveValue(/Hello from workspace/);
  await expect(page.locator("#operation-log")).not.toContainText("Opening...");
});

test("desktop long split note yields to the editor and retires old links", async ({ page }) => {
  await page.evaluate(body => {
    window.__E2E_FS__["C:/workspace/intro.md"] = body;
    window.__E2E_FS__["C:/workspace/guides/setup.md"] = "[[intro|Previous note]]";
  }, longIntro);
  await openWorkspace(page);
  const tree = page.locator("[data-file-scroll]");
  await tree.getByText("guides", { exact: true }).click();
  await tree.getByText("setup.md", { exact: true }).click();
  await checkLongSplit(page);
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("find");
  await page.getByRole("button", { name: /Find in document/ }).click();
  await page.locator("#find-input").fill("Morning train");
  await expect(page.locator("#preview .find-highlight-active")).toBeInViewport();
  const editor = page.locator("#editor");
  await editor.focus();
  await editor.evaluate((el: HTMLTextAreaElement) => {
    el.setSelectionRange(el.value.length, el.value.length);
    el.scrollTop = el.scrollHeight;
  });
  await expect.poll(() => page.locator("#preview").evaluate(el => el.scrollTop)).toBeGreaterThan(1000);
  await page.keyboard.insertText("\n\nAnother Morning train");
  await expect(page.locator("#preview .find-highlight")).toHaveCount(2);
  await expect(page.locator("#preview .find-highlight-active")).not.toBeInViewport();
  await expect(page.locator("#preview")).toContainText("Another Morning train");
});

test("a long note after PDF accepts input even when the preview container is new", async ({ page }) => {
  const pdf = await page.pdf({ width: "400px", height: "400px" });
  await page.evaluate(({ bytes, body }) => {
    window.__E2E_PDF__ = bytes;
    window.__E2E_FS__["C:/workspace/intro.md"] = body;
  }, { bytes: Array.from(pdf), body: longIntro });
  await openWorkspace(page);
  await page.locator("[data-file-scroll]").getByText("sample.pdf", { exact: true }).click();
  await checkLongSplit(page, true);
});
