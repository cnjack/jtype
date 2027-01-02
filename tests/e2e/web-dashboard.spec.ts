import { checkFragment, checkLongSplit, checkTreeEnd, deepSetup, longIntro } from "./performance";
import { checkUndoneRecovery, checkRecovery } from "./recovery";
import { checkReading, checkTabOverflow, longTabs, sampleNote } from "./reading";
import { editTasks, toggled, taskSample } from "./markdownTasks";
import { checkLocalizedPropertyLabels, checkNoteProperties } from "./noteProperties";
import { checkAppearance, checkPdfZoom } from "./appearance";
import { expect, test, type Page } from "@playwright/test";

/**
 * E2E tests for the JType web frontend (management dashboard).
 * These mock all /api/* calls so no real backend is required.
 */

function mockApi(page: Page, options: { emptyWorkspaces?: boolean; workspaceRole?: "owner" | "editor" | "viewer"; ticketKey?: string; outOfFolderCard?: boolean; cardFetchDelayMs?: number; createCollisionOnce?: boolean } = {}) {
  const workspaceRole = options.workspaceRole ?? "owner";
  const documents = [
    { id: "doc-1", relativePath: "intro.md", title: "Intro", status: "published", contentHash: "abc", updatedClock: 5, versionId: "v1" },
    { id: "doc-2", relativePath: "guides/setup.md", title: "Setup Guide", status: "draft", contentHash: "def", updatedClock: 3, versionId: "v2" },
    { id: "doc-board", relativePath: "infra-web.board", title: "infra-web", status: "draft", contentHash: "board-hash", updatedClock: 8, versionId: "v-board" },
    { id: "doc-card", relativePath: "infra-web/todo-card.md", title: "Todo card", status: "draft", contentHash: "card-hash", updatedClock: 9, versionId: "v-card" },
  ];
  if (options.outOfFolderCard) {
    documents.push({ id: "doc-shared-card", relativePath: "shared/cross-card.md", title: "Cross folder card", status: "draft", contentHash: "shared-hash", updatedClock: 10, versionId: "v-shared" });
  }
  const folders = [
    { id: "folder-1", relativePath: "guides", updatedClock: 2 },
  ];
  const trashItems: Array<Record<string, string>> = [];
  let introContent = "# Intro\n\nHello from cloud.";
  let cardContent = "---\nboard: infra-web\nstatus: todo\nposition: 0\ntitle: Todo card\npriority: high\nassignee: testuser\ntags: frontend\ndue: 2026-08-02\nblocked_by: dependency\n---\n\nVerify the pull cursor.";
  let boardContent = JSON.stringify({
    id: "infra-web",
    title: "Infra Web",
    columns: [
      { key: "todo", name: "Todo" },
      { key: "done", name: "Done" },
    ],
    doneColumn: "done",
    ...(options.ticketKey ? { ticketKey: options.ticketKey } : {}),
  });
  let createCollisionReturned = false;

  return page.route("**/api/**", async (route) => {
    const url = route.request().url();
    const method = route.request().method();
    const body = route.request().postDataJSON();

    // Auth
    if (url.endsWith("/api/register") && method === "POST") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          token: "tok_test",
          username: body?.username || "testuser",
          siteUrl: "http://localhost:13345/u/testuser",
          role: "admin",
        }),
      });
    }
    if (url.endsWith("/api/login") && method === "POST") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          token: "tok_test",
          username: body?.username || "testuser",
          siteUrl: "http://localhost:13345/u/testuser",
          role: "admin",
        }),
      });
    }
    if (url.endsWith("/api/me") && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          token: "tok_test",
          username: "testuser",
          siteUrl: "http://localhost:13345/u/testuser",
          role: "admin",
        }),
      });
    }

    // Profile
    if (url.endsWith("/api/me/profile") && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "user-1",
          username: "testuser",
          role: "admin",
          displayName: "Test User",
          email: "test@example.com",
          siteTitle: "My Site",
          enabled: true,
          storageBudgetBytes: 1073741824,
        }),
      });
    }
    if (url.endsWith("/api/me/profile") && method === "PUT") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "user-1",
          username: "testuser",
          role: "admin",
          displayName: body?.displayName || "Test User",
          email: body?.email || "test@example.com",
          siteTitle: "My Site",
          enabled: true,
          storageBudgetBytes: 1073741824,
        }),
      });
    }
    if (url.endsWith("/api/me/site") && method === "PUT") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "user-1",
          username: "testuser",
          role: "admin",
          displayName: "Test User",
          email: "test@example.com",
          siteTitle: body?.siteTitle || "My Site",
          enabled: true,
          storageBudgetBytes: 1073741824,
        }),
      });
    }
    if (url.endsWith("/api/me/storage")) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          totalBudgetBytes: 1073741824,
          totalUsedBytes: 52428800,
          workspaces: [
            { workspaceId: "ws-1", workspaceName: "notes", budgetBytes: 536870912, usedBytes: 52428800 },
          ],
        }),
      });
    }
    if (url.endsWith("/api/me/devices")) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { deviceId: "dev-abc123", workspaceId: "ws-1", workspaceName: "notes", lastSeenClock: 10, updatedAt: "2025-01-01T00:00:00Z" },
        ]),
      });
    }

    // Admin
    if (url.endsWith("/api/admin/stats")) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          totalUsers: 5,
          totalWorkspaces: 12,
          totalDocuments: 89,
          totalStorageBytes: 262144000,
          totalDomains: 2,
        }),
      });
    }
    if (url.endsWith("/api/admin/users") && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: "user-1",
            username: "admin",
            role: "admin",
            siteTitle: "Admin",
            displayName: "Admin User",
            email: "admin@jtype.app",
            enabled: true,
            workspaceCount: 3,
            storageUsedBytes: 10485760,
            storageBudgetBytes: 1073741824,
            createdAt: "2024-01-01T00:00:00Z",
          },
          {
            id: "user-2",
            username: "alice",
            role: "user",
            siteTitle: "Alice's Blog",
            displayName: "Alice",
            email: "alice@example.com",
            enabled: true,
            workspaceCount: 1,
            storageUsedBytes: 5242880,
            storageBudgetBytes: 536870912,
            createdAt: "2024-06-15T00:00:00Z",
          },
        ]),
      });
    }
    if (url.includes("/api/admin/users/") && method === "PUT") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "user-2",
          username: "alice",
          role: "user",
          siteTitle: "Alice's Blog",
          displayName: "Alice",
          email: "alice@example.com",
          enabled: body?.enabled ?? true,
          workspaceCount: 1,
          storageUsedBytes: 5242880,
          storageBudgetBytes: 536870912,
          createdAt: "2024-06-15T00:00:00Z",
        }),
      });
    }
    if (url.endsWith("/api/admin/workspaces")) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { id: "ws-1", name: "notes", slug: "notes", ownerUsername: "admin", memberCount: 2, documentCount: 45, storageBudgetBytes: 536870912, storageUsedBytes: 10485760 },
          { id: "ws-2", name: "blog", slug: "blog", ownerUsername: "alice", memberCount: 1, documentCount: 12, storageBudgetBytes: 536870912, storageUsedBytes: 5242880 },
        ]),
      });
    }
    if (url.endsWith("/api/admin/domains")) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { id: "dom-1", domain: "alice.dev", username: "alice", status: "verified", sslStatus: "active" },
          { id: "dom-2", domain: "bob.io", username: "bob", status: "pending", sslStatus: null },
        ]),
      });
    }

    // Workspaces
    if (url.endsWith("/api/v1/workspaces") && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          workspaces: options.emptyWorkspaces
            ? []
            : [
                { id: "ws-1", name: "notes", slug: "notes", publishTitle: "Notes", role: workspaceRole, documentCount: 5, storageBudgetBytes: 536870912, storageUsedBytes: 52428800 },
                { id: "ws-2", name: "blog", slug: "blog", publishTitle: "Blog", role: "editor", documentCount: 3, storageBudgetBytes: 536870912, storageUsedBytes: 10485760 },
              ],
        }),
      });
    }
    if (url.endsWith("/api/v1/workspaces") && method === "POST") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "ws-new",
          name: body?.name || "new-workspace",
          slug: (body?.name || "new-workspace").toLowerCase().replace(/\s+/g, "-"),
          publishTitle: body?.name || "new-workspace",
          role: "owner",
          documentCount: 0,
          storageBudgetBytes: 536870912,
          storageUsedBytes: 0,
        }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+$/) && method === "PUT") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "ws-1",
          name: "notes",
          slug: body?.slug || "notes",
          publishTitle: body?.publishTitle || "Notes",
          role: "owner",
          documentCount: 2,
          storageBudgetBytes: body?.storageBudgetBytes || 536870912,
          storageUsedBytes: 52428800,
        }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+$/) && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "ws-1",
          name: "notes",
          slug: "notes",
          publishTitle: "Notes",
          role: workspaceRole,
          documentCount: 2,
          storageBudgetBytes: 536870912,
          storageUsedBytes: 52428800,
        }),
      });
    }

    // Domains
    if (url.endsWith("/api/v1/domains") && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([]),
      });
    }
    if (url.endsWith("/api/v1/domains") && method === "POST") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "dom-new",
          domain: body?.domain,
          workspaceId: body?.workspaceId || null,
          workspaceName: body?.workspaceId ? "notes" : null,
          verificationToken: "verify",
          dnsTxtRecord: "jtype-verify=verify",
          status: "pending",
          verifiedAt: null,
          sslStatus: null,
          sslExpiresAt: null,
        }),
      });
    }
    if (url.match(/\/api\/v1\/domains\/[^/]+\/binding$/) && method === "PUT") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          id: "dom-new",
          domain: "docs.example.com",
          workspaceId: body?.workspaceId || null,
          workspaceName: body?.workspaceId ? "notes" : null,
          verificationToken: "verify",
          dnsTxtRecord: "jtype-verify=verify",
          status: "pending",
          verifiedAt: null,
          sslStatus: null,
          sslExpiresAt: null,
        }),
      });
    }

    // Documents
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/folders$/) && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(folders),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/members$/) && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { userId: "user-1", username: "testuser", role: "owner", joinedAt: "2025-01-01T00:00:00Z" },
        ]),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/tickets$/) && method === "GET") {
      return route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/boards\/[^/]+\/cards$/) && method === "GET") {
      if (options.cardFetchDelayMs) await new Promise((resolve) => setTimeout(resolve, options.cardFetchDelayMs));
      const boardCards = [
        {
          documentId: "doc-card",
          relativePath: "infra-web/todo-card.md",
          title: "Todo card",
          isPublished: false,
          content: cardContent,
          contentHash: "card-hash",
          versionId: "v-card",
          updatedClock: 9,
        },
      ];
      if (options.outOfFolderCard) {
        boardCards.push({
          documentId: "doc-shared-card",
          relativePath: "shared/cross-card.md",
          title: "Cross folder card",
          isPublished: false,
          content: "---\nboard: infra-web\nstatus: todo\nposition: 1\ntitle: Cross folder card\n---\n\nShared across project folders.",
          contentHash: "shared-hash",
          versionId: "v-shared",
          updatedClock: 10,
        });
      }
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(boardCards) });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/folders$/) && method === "POST") {
      const folder = {
        id: `folder-${folders.length + 1}`,
        relativePath: body?.relativePath || "New Folder",
        updatedClock: 20 + folders.length,
      };
      folders.push(folder);
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(folder),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/folders\/[^/]+$/) && method === "DELETE") {
      const folderId = url.split("/").pop();
      const index = folders.findIndex((folder) => folder.id === folderId);
      if (index >= 0) folders.splice(index, 1);
      return route.fulfill({ status: 204 });
    }
    if (url.endsWith("/ws-1/sync/pull") && method === "POST") {
      return route.fulfill({ json: { documents: [] } });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents$/) && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(documents),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents$/) && method === "PUT") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          relativePath: body?.relativePath || "new.md",
          title: body?.title || "New",
          status: "draft",
          content: body?.content || "",
          contentHash: "new123",
          versionId: "v-new",
          updatedClock: 10,
        }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents\/[^/]+$/) && method === "GET") {
      const docId = url.split("/").pop();
      if (docId === "doc-2") {
        return route.fulfill({ json: { relativePath: "guides/setup.md", title: "Setup Guide", content: "# Setup Guide", contentHash: "def" } });
      }
      if (docId === "doc-board") {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            relativePath: "infra-web.board",
            title: "infra-web",
            status: "draft",
            content: boardContent,
            contentHash: "board-hash",
            versionId: "v-board",
            updatedClock: 8,
          }),
        });
      }
      if (docId === "doc-card") {
        if (options.cardFetchDelayMs) await new Promise((resolve) => setTimeout(resolve, options.cardFetchDelayMs));
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            relativePath: "infra-web/todo-card.md",
            title: "Todo card",
            status: "draft",
            content: cardContent,
            contentHash: "card-hash",
            versionId: "v-card",
            updatedClock: 9,
          }),
        });
      }
      if (docId === "doc-shared-card") {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            relativePath: "shared/cross-card.md",
            title: "Cross folder card",
            status: "draft",
            content: "---\nboard: infra-web\nstatus: todo\nposition: 1\ntitle: Cross folder card\n---\n\nShared across project folders.",
            contentHash: "shared-hash",
            versionId: "v-shared",
            updatedClock: 10,
          }),
        });
      }
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          documentId: "doc-1",
          relativePath: "intro.md",
          title: "Intro",
          status: "published",
          content: introContent,
          contentHash: "abc",
          versionId: "v1",
          updatedClock: 5,
        }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents\/save$/) && method === "POST") {
      const relativePath = body?.relativePath || "new.md";
      if (options.createCollisionOnce && body?.createOnly === true && relativePath === "infra-web/collision-card.md" && !createCollisionReturned) {
        createCollisionReturned = true;
        return route.fulfill({
          status: 400,
          contentType: "application/json",
          body: JSON.stringify({ error: "document path already exists; retry with another path" }),
        });
      }
      if (relativePath === "intro.md") introContent = body.content;
      if (relativePath === "infra-web.board") boardContent = body?.content || boardContent;
      if (relativePath === "infra-web/todo-card.md") cardContent = body?.content || cardContent;
      const existing = documents.find((doc) => doc.relativePath === relativePath);
      const saved = {
        id: existing?.id || `doc-${documents.length + 1}`,
        relativePath,
        title: body?.title || relativePath.replace(/\.[^.]+$/, ""),
        status: "draft",
        contentHash: "new123",
        updatedClock: 10,
        versionId: "v-new",
      };
      if (!existing) documents.push(saved);
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ...saved, content: body?.content || "" }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents\/[^/]+\/activity\?/) && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          events: [
            {
              id: "event-1",
              kind: "card.status_changed",
              at: "2026-08-11T09:30:00Z",
              actor: { kind: "user", id: "user-1", label: "Test User" },
              client: { kind: "mcp" },
              token: { id: "token-1", label: "Roadmap automation" },
              changes: [{ field: "status", before: "todo", after: "doing" }],
            },
          ],
          nextSequence: 1,
          hasMore: false,
        }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/webhooks$/) && method === "GET") {
      return route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/boards\/[^/]+\/events\/pull\?/) && method === "GET") {
      const afterSequence = Number(new URL(url).searchParams.get("afterSequence") || "0");
      const events = afterSequence === 0
        ? [
            { sequence: 1, event: "kanban:card-created", workspaceId: "ws-1", board: "infra-web", card: { path: "infra-web/todo-card.md", title: "Todo card", status: "todo" }, editedBy: "testuser", updatedClock: 9 },
            { sequence: 2, event: "kanban:card-updated", workspaceId: "ws-1", board: "infra-web", card: { path: "infra-web/todo-card.md", title: "Todo card", status: "done" }, editedBy: "testuser", updatedClock: 10 },
          ]
        : afterSequence === 2
          ? [
              { sequence: 3, event: "kanban:card-updated", workspaceId: "ws-1", board: "infra-web", card: { path: "infra-web/todo-card.md", title: "Todo card", status: "todo" }, editedBy: "testuser", updatedClock: 11 },
            ]
          : [];
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ events, nextSequence: afterSequence === 0 ? 2 : afterSequence === 2 ? 3 : afterSequence, hasMore: afterSequence === 0 }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents\/[^/]+$/) && method === "DELETE") {
      const docId = url.split("/").pop();
      const index = documents.findIndex((doc) => doc.id === docId);
      if (index >= 0) {
        const [doc] = documents.splice(index, 1);
        trashItems.push({
          id: `trash-${doc.id}`,
          documentId: doc.id,
          relativePath: doc.relativePath,
          title: doc.title,
          contentHash: doc.contentHash,
          deletedByUserId: "user-1",
          deletedAt: "2025-01-02T00:00:00Z",
          expiresAt: "2025-02-01T00:00:00Z",
        });
      }
      return route.fulfill({ status: 204 });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/trash$/) && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(trashItems),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/trash$/) && method === "DELETE") {
      trashItems.splice(0, trashItems.length);
      return route.fulfill({ status: 204 });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/trash\/[^/]+\/restore$/) && method === "POST") {
      const parts = url.split("/");
      const trashId = parts[parts.length - 2];
      const index = trashItems.findIndex((item) => item.id === trashId);
      if (index >= 0) {
        const [item] = trashItems.splice(index, 1);
        documents.push({
          id: item.documentId,
          relativePath: item.relativePath,
          title: item.title,
          status: "draft",
          contentHash: item.contentHash,
          updatedClock: 7,
          versionId: "v-restored",
        });
      }
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ relativePath: "intro.md", title: "Intro", status: "draft", content: "# Intro", contentHash: "abc", versionId: "v-restored", updatedClock: 7 }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/trash\/[^/]+$/) && method === "DELETE") {
      const trashId = url.split("/").pop();
      const index = trashItems.findIndex((item) => item.id === trashId);
      if (index >= 0) trashItems.splice(index, 1);
      return route.fulfill({ status: 204 });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents\/[^/]+\/status$/) && method === "PUT") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ id: "doc-1", relativePath: "intro.md", title: "Intro", status: body?.status || "draft", contentHash: "abc", updatedClock: 6, versionId: "v1" }),
      });
    }
    if (url.match(/\/api\/v1\/workspaces\/[^/]+\/documents\/[^/]+\/versions$/) && method === "GET") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { id: "v1", parentVersionId: null, source: "sync", contentHash: "abc", content: "# Intro\n\nVersion 1.", createdAt: "2025-01-01T00:00:00Z" },
        ]),
      });
    }

    // Fallback - 404
    return route.fulfill({ status: 404, body: JSON.stringify({ error: "not found" }) });
  });
}

async function loginAs(page: Page, username = "testuser", password = "password123") {
  await page.goto("/login");
  await page.getByLabel("Username").fill(username);
  await page.getByLabel("Password").fill(password);
  await page.locator("form").getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL(/\/workspaces(\/ws-1)?$/);
}

test.describe("Landing page", () => {
  test("shows landing and navigates to login", async ({ page }) => {
    await mockApi(page);
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("JType");
    await page.getByRole("link", { name: "Start writing" }).click();
    await expect(page).toHaveURL("/login");
  });

  test("shows persisted login state and can sign out", async ({ page }) => {
    await mockApi(page);
    await loginAs(page);

    const reopened = await page.context().newPage();
    await mockApi(reopened);
    await reopened.goto("/");

    await expect(reopened.getByText("Signed in as testuser")).toBeVisible();
    await expect(reopened.getByRole("link", { name: "Open dashboard" })).toBeVisible();
    await expect(reopened.getByRole("link", { name: "Sign in" })).toHaveCount(0);

    await reopened.getByRole("button", { name: "Sign out" }).click();
    await expect(reopened.getByRole("link", { name: "Sign in" })).toBeVisible();
    expect(await reopened.evaluate(() => localStorage.getItem("jtype.token"))).toBeNull();
    expect(await reopened.evaluate(() => localStorage.getItem("jtype.username"))).toBeNull();
  });
});

test.describe("Authentication", () => {
  test("login flow", async ({ page }) => {
    await mockApi(page);
    await page.goto("/login");
    await page.getByLabel("Username").fill("testuser");
    await page.getByLabel("Password").fill("password123");
    await page.locator("form").getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/workspaces(\/ws-1)?$/);
  });

  test("register flow", async ({ page }) => {
    await mockApi(page);
    await page.goto("/login");
    await page.getByRole("button", { name: "Register" }).first().click();
    await page.getByLabel("Username").fill("newuser");
    await page.getByLabel("Password").fill("strongpassword");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page).toHaveURL(/\/workspaces(\/ws-1)?$/);
  });

  test("shows error on failed login", async ({ page }) => {
    await page.route("**/api/login", (route) =>
      route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ error: "Invalid credentials" }),
      }),
    );
    await page.goto("/login");
    await page.getByLabel("Username").fill("bad");
    await page.getByLabel("Password").fill("bad");
    await page.locator("form").getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Invalid credentials")).toBeVisible();
  });
});

test.describe("Device OAuth", () => {
  // Registered after mockApi so it wins for /api/oauth/device/* routes.
  function mockDeviceApi(page: Page) {
    return page.route("**/api/oauth/device/**", (route) => {
      const url = route.request().url();
      if (url.includes("/api/oauth/device/request")) {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ clientName: "jtype CLI", scope: "full" }),
        });
      }
      if (url.endsWith("/api/oauth/device/approve")) {
        return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
      }
      return route.fulfill({ status: 404, body: "{}" });
    });
  }

  test("redirects unauthenticated visitors to sign-in, then returns to authorize", async ({ page }) => {
    await mockApi(page);
    await mockDeviceApi(page);
    await page.goto("/oauth/device?code=123456");

    // Not signed in: the device page defers to the login page, keeping the
    // code in the `next` parameter.
    await expect(page).toHaveURL(/\/login\?next=%2Foauth%2Fdevice%3Fcode%3D123456$/);

    await page.getByLabel("Username").fill("testuser");
    await page.getByLabel("Password").fill("password123");
    await page.locator("form").getByRole("button", { name: "Sign in" }).click();

    // Signed in: back on the device page with the code prefilled and consent shown.
    await expect(page).toHaveURL(/\/oauth\/device\?code=123456$/);
    await expect(page.getByText("jtype CLI requests access to your JType account.")).toBeVisible();
    await page.getByRole("button", { name: "Allow full access" }).click();
    await expect(
      page.getByText("Access approved. You can return to the app that requested access."),
    ).toBeVisible();

    // Completion state: the code inputs and Allow controls are gone; only the
    // success banner and a close action remain.
    await expect(page.getByLabel("Digit 1 of 6")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Allow full access" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Copy code" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Close this page" })).toBeVisible();
  });

  test("signed-in user can enter a device code manually and approve", async ({ page }) => {
    await mockApi(page);
    await mockDeviceApi(page);
    await loginAs(page);
    await page.goto("/oauth/device");

    const digits = "654321";
    for (let i = 0; i < 6; i++) {
      await page.getByLabel(`Digit ${i + 1} of 6`).fill(digits[i]);
    }
    await expect(page.getByText("jtype CLI requests access to your JType account.")).toBeVisible();
    await page.getByRole("button", { name: "Allow full access" }).click();
    await expect(
      page.getByText("Access approved. You can return to the app that requested access."),
    ).toBeVisible();
    await expect(page.getByLabel("Digit 1 of 6")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Close this page" })).toBeVisible();
  });
});

test.describe("Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
    await loginAs(page);
  });

  test("opens the first workspace", async ({ page }) => {
    await expect(page).toHaveURL(/\/workspaces\/ws-1/);
    await expect(page.getByRole("heading", { name: "notes" })).toBeVisible();
  });

  test("creates a new workspace", async ({ page }) => {
    await page.getByRole("button", { name: /notes 2 documents/ }).click();
    await page.getByPlaceholder("New cloud workspace").fill("my-project");
    await page.getByRole("button", { name: "New", exact: true }).click();
    await expect(page).toHaveURL(/\/workspaces\/ws-new/);
  });

  test("switches workspace from the workspace menu", async ({ page }) => {
    await page.getByRole("button", { name: /notes 2 documents/ }).click();
    await page.getByRole("menuitem", { name: /B blog 3 documents/i }).click();
    await expect(page).toHaveURL(/\/workspaces\/ws-2/);
  });
});

test.describe("Workspace Documents", () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
    await page.addInitScript(() => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
    });
    await page.goto("/workspaces/ws-1");
  });

  test("lists documents", async ({ page }) => {
    await expect(page.getByRole("button", { name: "intro.md", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /guides\/setup guides\/setup\.md Markdown/ })).toBeVisible();
  });

  test("opens a document for editing", async ({ page }) => {
    await page.getByRole("button", { name: "intro.md", exact: true }).click();
    await expect(page.locator("textarea")).toHaveValue("# Intro\n\nHello from cloud.");
  });

  test("creates a new document", async ({ page }) => {
    await page.getByRole("button", { name: "New Document" }).first().click();
    await page.getByRole("button", { name: /Markdown document/ }).click();
    await page.getByPlaceholder("Document name").fill("new-note");
    await page.getByRole("button", { name: "Create", exact: true }).click();
    await expect(page.getByRole("button", { name: "new-note.md", exact: true })).toBeVisible();
  });

  test("creates an empty folder without gitkeep placeholder", async ({ page }) => {
    await page.getByRole("button", { name: "New folder" }).click();
    await page.getByRole("dialog").locator("input").fill("Research");
    await page.getByRole("button", { name: "OK" }).click();

    await expect(page.getByRole("button", { name: /Research/ })).toBeVisible();
    await expect(page.getByText(".gitkeep")).toHaveCount(0);
  });

  test("deletes a document", async ({ page }) => {
    await page.getByRole("button", { name: "intro.md", exact: true }).click();
    await page.getByRole("button", { name: "Move to trash" }).click();
    await expect(page.getByRole("button", { name: "intro.md", exact: true })).toHaveCount(0);
  });

  test("restores a document from trash", async ({ page }) => {
    await page.getByRole("button", { name: "intro.md", exact: true }).click();
    await page.getByRole("button", { name: "Move to trash" }).click();
    await expect(page.getByRole("button", { name: "Restore" })).toBeVisible();
    await page.getByRole("button", { name: "Restore" }).click();
    await expect(page.getByText("No deleted documents.")).toBeVisible();
    await expect(page.getByRole("button", { name: "intro.md", exact: true })).toBeVisible();
  });
});

test.describe("Kanban sequence pull", () => {
  test("quick create uses create-only writes and retries a path collision without overwriting", async ({ page }) => {
    const creates: Array<{ relativePath: string; createOnly?: boolean }> = [];
    page.on("request", (request) => {
      if (!request.url().endsWith("/documents/save") || request.method() !== "POST") return;
      const payload = request.postDataJSON();
      if (payload?.createOnly) creates.push({ relativePath: payload.relativePath, createOnly: payload.createOnly });
    });
    await mockApi(page, { createCollisionOnce: true });
    await page.addInitScript(() => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
    });
    await page.goto("/workspaces/ws-1");
    await page.getByRole("button", { name: /infra-web\.board/ }).click();
    await page.getByRole("button", { name: "New card" }).first().click();
    const dialog = page.getByRole("dialog", { name: "New card" });
    await dialog.getByRole("textbox", { name: "Card title" }).fill("Collision card");
    await dialog.getByRole("button", { name: "Create card" }).click();

    await expect.poll(() => creates.length).toBe(2);
    expect(creates[0]).toEqual({ relativePath: "infra-web/collision-card.md", createOnly: true });
    expect(creates[1]?.createOnly).toBe(true);
    expect(creates[1]?.relativePath).not.toBe(creates[0]?.relativePath);
  });

  test("keeps persisted Inbox dismissals while a Card snapshot is still loading", async ({ page }) => {
    await mockApi(page, { cardFetchDelayMs: 250 });
    await page.addInitScript(() => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
      localStorage.setItem(
        "jtype.board-view.v1:testuser:ws-1:infra-web",
        JSON.stringify({ version: 1, scope: "inbox", dismissedInboxItemKeys: ["infra-web/todo-card.md:due:2026-08-02"] }),
      );
    });
    await page.goto("/workspaces/ws-1");
    await page.getByRole("button", { name: /infra-web\.board/ }).click();

    await expect(page.getByText("Inbox zero")).toBeVisible();
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("jtype.board-view.v1:testuser:ws-1:infra-web") ?? "{}").dismissedInboxItemKeys))
      .toEqual(["infra-web/todo-card.md:due:2026-08-02"]);
  });

  test("projects matching Markdown Cards from outside the board-named folder", async ({ page }) => {
    await mockApi(page, { outOfFolderCard: true });
    await page.addInitScript(() => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
    });
    await page.goto("/workspaces/ws-1");

    await page.getByRole("button", { name: /infra-web\.board/ }).click();
    await expect(page.getByText("Cross folder card")).toBeVisible();
    await page.getByRole("button", { name: "Table" }).click();
    await expect(page.getByRole("button", { name: /Cross folder card/ })).toBeVisible();
  });

  test("uses vertical swimlanes and the filter toolbar in the real web board", async ({ page }) => {
    await mockApi(page);
    await page.addInitScript(() => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
    });
    await page.goto("/workspaces/ws-1");

    await page.getByRole("button", { name: /infra-web\.board/ }).click();
    const swimlanes = page.getByLabel("Swimlanes", { exact: true });
    await expect(swimlanes.locator('option[value="status"]')).toHaveText("Swimlanes: Status");
    await expect(swimlanes.locator('option[value="custom"]')).toHaveText("Swimlanes: Custom");

    await page.getByRole("button", { name: "Manage statuses" }).click();
    const dialog = page.getByRole("dialog", { name: "Manage statuses" });
    await dialog.getByRole("button", { name: "Add status" }).click();
    await dialog.getByRole("textbox", { name: "Status name" }).fill("Review");
    await dialog.getByRole("button", { name: "Add", exact: true }).click();
    await expect(dialog.getByText("Review", { exact: true })).toBeVisible();
    await dialog.getByRole("button", { name: "Done", exact: true }).click();

    await page.getByRole("button", { name: "Filters" }).click();
    await page.getByRole("checkbox", { name: "high" }).click();
    await page.getByRole("checkbox", { name: "My cards" }).click();
    await expect(page.getByText("1 of 1 cards shown")).toBeVisible();

    await page.getByRole("checkbox", { name: "high" }).click();
    await page.getByRole("checkbox", { name: "My cards" }).click();
    await page.getByRole("button", { name: "Filters" }).click();
    await swimlanes.selectOption("priority");
    await expect(swimlanes).toHaveValue("priority");
    const card = page.locator('[data-card-id="infra-web/todo-card.md"]');
    const cardShell = card.locator("..");
    const target = page.locator('[data-col-key="urgent"]');
    const cardBox = await card.boundingBox();
    const targetBox = await target.boundingBox();
    expect(cardBox).not.toBeNull();
    expect(targetBox).not.toBeNull();
    const cardSave = page.waitForRequest((request) => {
      if (!request.url().includes("/documents/save") || request.method() !== "POST") return false;
      const payload = request.postDataJSON();
      return payload?.relativePath === "infra-web/todo-card.md";
    });

    await page.mouse.move(cardBox!.x + cardBox!.width / 2, cardBox!.y + cardBox!.height / 2);
    await page.mouse.down();
    await page.mouse.move(cardBox!.x + cardBox!.width / 2 + 8, cardBox!.y + cardBox!.height / 2, { steps: 4 });
    await expect(cardShell).toHaveClass(/opacity-40/);
    await page.mouse.move(targetBox!.x + targetBox!.width / 2, targetBox!.y + 80, { steps: 12 });
    await expect(target).toHaveClass(/border-brand\/40/);
    await page.mouse.up();

    expect((await cardSave).postDataJSON()?.content).toContain("priority: urgent");
    await expect(target).toContainText("Todo card");
  });

  test("keeps a viewer read-only while persisting personal views and exposing audited activity", async ({ page }) => {
    const mutationRequests: string[] = [];
    page.on("request", (request) => {
      if (
        request.url().includes("/api/v1/workspaces/ws-1/") &&
        request.method() !== "GET"
      ) {
        mutationRequests.push(`${request.method()} ${request.url()}`);
      }
    });
    await mockApi(page, { workspaceRole: "viewer", ticketKey: "OCCSV" });
    await page.addInitScript(() => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
    });
    await page.goto("/workspaces/ws-1");

    await page.getByRole("button", { name: /infra-web\.board/ }).click();
    await expect(page.getByText("Todo card")).toBeVisible();
    await expect(page.getByRole("button", { name: "Project settings" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Manage statuses" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "New card" })).toHaveCount(0);

    await page.getByRole("button", { name: "Table" }).click();
    await expect(page.getByRole("button", { name: "Table" })).toHaveAttribute("aria-pressed", "true");
    await expect.poll(() =>
      page.evaluate(() => {
        const key = Object.keys(localStorage).find((item) => item.startsWith("jtype.board-view.v1:testuser:ws-1:"));
        return key ? JSON.parse(localStorage.getItem(key) ?? "{}").viewType : null;
      }),
    ).toBe("table");

    await page.reload();
    await page.getByRole("button", { name: /infra-web\.board/ }).click();
    await expect(page.getByRole("button", { name: "Table" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: /Todo card/ }).click();
    const detail = page.getByRole("dialog", { name: "Card details" });
    await expect(detail.getByPlaceholder("Untitled card")).toHaveAttribute("readonly", "");
    await expect(detail.getByRole("button", { name: "Delete card" })).toHaveCount(0);
    await expect(detail.getByText("Changed status")).toBeVisible();
    await expect(detail.getByText("Test User")).toBeVisible();
    await expect(detail.getByText("MCP", { exact: true })).toBeVisible();
    await expect(detail.getByText("Roadmap automation")).toBeVisible();
    expect(mutationRequests).toEqual([]);
  });

  test("continues from the last successful sequence", async ({ page }) => {
    await mockApi(page);
    await page.addInitScript(() => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
    });
    await page.goto("/workspaces/ws-1");

    await page.getByRole("button", { name: /infra-web\.board/ }).click();
    await expect(page.getByText("Todo card")).toBeVisible();
    await page.getByRole("button", { name: "Board settings" }).click();
    await page.getByRole("button", { name: "Pull", exact: true }).click();
    await expect(page.locator('input[readonly]').first()).toHaveValue(/\/boards\/infra-web\/events\/pull\?afterSequence=0&limit=100$/);

    const firstRequest = page.waitForRequest((request) => request.url().includes("/events/pull?afterSequence=0&limit=100"));
    await page.getByRole("button", { name: "Pull once" }).click();
    await firstRequest;
    await expect(page.getByText("cursor: 2 · more events available")).toBeVisible();
    await expect(page.getByText(/\"sequence\":2/)).toBeVisible();

    const secondRequest = page.waitForRequest((request) => request.url().includes("/events/pull?afterSequence=2&limit=100"));
    await page.getByRole("button", { name: "Pull next page" }).click();
    await secondRequest;
    await expect(page.getByText("cursor: 3", { exact: true })).toBeVisible();
    await expect(page.getByText(/\"sequence\":3/)).toBeVisible();
    await expect(page.getByText("more events available")).toHaveCount(0);
  });
});

test.describe("Help center", () => {
  test("documents vertical swimlanes and lightweight filters", async ({ page }) => {
    await page.goto("/help/c/kanban/web-board-view");

    await expect(page.getByRole("heading", { name: "Manage the status workflow" })).toBeVisible();
    await expect(page.getByText("Each status has a stable internal ID.")).toBeVisible();
    await expect(page.getByText(/Swimlanes.*choose the one vertical dimension/)).toBeVisible();
  });

  test("publishes the Kanban automation guide in app", async ({ page }) => {
    await page.goto("/help/c/kanban");

    await page.getByRole("link", { name: /Automate a board/ }).click();
    await expect(page).toHaveURL("/help/c/kanban/automate-a-board");
    await expect(page.getByRole("heading", { name: "Choose a delivery mode" })).toBeVisible();
    await expect(page.getByText("nextSequence", { exact: true })).toBeVisible();
  });
});

test.describe("Settings", () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
    await loginAs(page);
  });

  test("shows profile information", async ({ page }) => {
    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
    await page.getByRole("button", { name: "Profile", exact: true }).click();
    await expect(page.getByLabel("Username")).toHaveValue("testuser");
    await expect(page.getByLabel("Display name")).toHaveValue("Test User");
    await expect(page.getByLabel("Username")).toHaveAttribute("readonly", "");
    await expect(page.getByLabel("Email address")).toHaveValue("test@example.com");
  });

  test("checks password confirmation, session changes and the target username", async ({ page }) => {
    let count = 0;
    await page.route("**/api/me/password", route => {
      expect(route.request().postDataJSON()).toEqual({ currentPassword: "test-current", newPassword: "test-replacement" });
      count++;
      return route.fulfill({ json: { ok: true } });
    });
    await page.goto("/settings/security?user=someone-else");
    await expect(page.getByText("Sign in with the same account as on your desktop.")).toBeVisible();
    await expect(page.getByLabel("Current password")).toHaveCount(0);
    await page.goto("/settings/security?user=testuser");
    await page.getByLabel("Current password").fill("test-current");
    await page.getByLabel("New password", { exact: true }).fill("test-replacement");
    await page.getByLabel("Confirm new password").fill("mismatch");
    const save = page.getByRole("button", { name: "Save password" });
    await save.click();
    await expect(page.getByText("Passwords do not match.")).toBeVisible();
    expect(count).toBe(0);
    await page.getByLabel("Confirm new password").fill("test-replacement");
    await save.click();
    await expect(page.getByText("Password changed.")).toBeVisible();
    await expect(page.getByLabel("Current password")).toHaveValue("");
    expect(count).toBe(1);
    await page.evaluate(() => {
      localStorage.setItem("jtype.token", "other-session");
      window.dispatchEvent(new StorageEvent("storage"));
    });
    await expect(page.getByText(/Account changed/)).toBeVisible();
    await expect(save).toHaveCount(0);
  });

  test("updates profile", async ({ page }) => {
    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Profile", exact: true }).click();
    await page.getByLabel("Display name").fill("New Name");
    await page.getByRole("button", { name: "Save profile" }).click();
    await expect(page.getByText("Profile updated")).toBeVisible();
  });

  test("shows storage usage", async ({ page }) => {
    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Profile", exact: true }).click();
    await expect(page.getByText("50.0 MB")).toBeVisible();
    await expect(page.getByText("1.0 GB")).toBeVisible();
  });

  test("shows connected devices", async ({ page }) => {
    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Profile", exact: true }).click();
    await expect(page.getByText("dev-abc1")).toBeVisible();
    await expect(page.getByLabel("Settings").getByText("notes")).toBeVisible();
  });
});

test.describe("Admin Panel", () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
    await loginAs(page);
    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Admin", exact: true }).click();
  });

  test("shows stats overview", async ({ page }) => {
    await expect(page.getByText("5", { exact: true })).toBeVisible(); // Users
    await expect(page.getByText("12", { exact: true })).toBeVisible(); // Workspaces
    await expect(page.getByText("89", { exact: true })).toBeVisible(); // Documents
  });

  test("shows users table", async ({ page }) => {
    await expect(page.getByRole("cell", { name: "admin" }).first()).toBeVisible();
    await expect(page.getByRole("cell", { name: "alice" })).toBeVisible();
    await expect(page.getByText("Active").first()).toBeVisible();
  });

  test("toggles user enabled status", async ({ page }) => {
    await page.getByRole("button", { name: "Disable" }).first().click();
    // After toggle, the UI updates locally
    await expect(page.getByText("Disabled")).toBeVisible();
  });

  test("switches to workspaces tab", async ({ page }) => {
    await page.getByRole("button", { name: "Cloud workspaces" }).click();
    await expect(page.getByRole("cell", { name: "notes" })).toBeVisible();
    await expect(page.getByRole("cell", { name: "blog" })).toBeVisible();
  });

  test("switches to domains tab", async ({ page }) => {
    await page.getByRole("button", { name: "domains" }).click();
    await expect(page.getByText("alice.dev")).toBeVisible();
    await expect(page.getByText("verified")).toBeVisible();
    await expect(page.getByText("pending")).toBeVisible();
  });
});

test.describe("Sidebar navigation", () => {
  test("navigates between pages", async ({ page }) => {
    await mockApi(page);
    await loginAs(page);

    await expect(page).toHaveURL(/\/workspaces\/ws-1/);

    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
    await page.getByRole("button", { name: "Close" }).last().click();

    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Admin", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Admin" })).toBeVisible();
    await page.getByRole("button", { name: "Close" }).last().click();
    await expect(page).toHaveURL(/\/workspaces\/ws-1/);
  });

  test("sign out clears session", async ({ page }) => {
    await mockApi(page);
    await loginAs(page);
    await page.getByRole("button", { name: "User menu" }).click();
    await page.getByRole("menuitem", { name: "Sign out" }).click();
    await expect(page).toHaveURL("/login");
  });
});

test("appearance settings persist for a read-only cloud workspace", async ({ page }) => {
  await mockApi(page, { workspaceRole: "viewer" });
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const open = () => page.getByRole("button", { name: "intro.md", exact: true }).click();
  await open();
  await expect(page.locator("#editor")).toHaveAttribute("readonly", "");
  await page.getByRole("button", { name: "Document info", exact: true }).click();
  await expect(page.locator("#properties-panel").getByLabel("Title", { exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Document info", exact: true }).click();
  await checkAppearance(page, open);
});

test("appearance settings isolate PDF defaults and temporary document zoom", async ({ page }) => {
  const pdf = await page.pdf({ width: "400px", height: "400px" });
  await mockApi(page);
  await page.route("**/api/v1/workspaces/ws-1/blobs**", route => route.request().url().includes("sinceClock")
    ? route.fulfill({ json: [{ relativePath: "sample.pdf", deletedClock: null }] })
    : route.fulfill({ contentType: "application/pdf", body: pdf }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const openNote = () => page.getByRole("button", { name: "intro.md", exact: true }).click();
  const openPdf = () => page.getByRole("button", { name: /sample\.pdf/ }).first().click();
  await checkPdfZoom(page, openNote, openPdf);
});

test("appearance settings open via the command palette on the web", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await expect(page.getByRole("button", { name: "User menu" })).toBeVisible();
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("settings");
  await page.locator("#command-results").getByRole("button", { name: /Open settings/ }).click();
  await expect(page.getByRole("group", { name: "Interface zoom" }).locator("output")).toHaveText("100%");
});

test("appearance settings keep zoom and navigation reachable on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "User menu" }).click();
  await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Settings" });
  const zoom = dialog.getByRole("group", { name: "Interface zoom" });
  await zoom.getByRole("button", { name: "Increase" }).click();
  await expect(zoom.locator("output")).toHaveText("110%");
  await expect(dialog.locator(".jtype-settings")).toHaveJSProperty("scrollWidth", 375);
  await dialog.getByRole("button", { name: "Editor", exact: true }).click();
  await dialog.getByRole("switch", { name: "Use monospace in the editor" }).click();
  await dialog.getByRole("button", { name: "Close", exact: true }).click();
  await page.getByRole("button", { name: "Files", exact: true }).click();
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(page.locator("#zoom-indicator")).toBeInViewport({ ratio: 1 });
  await page.locator("#zoom-indicator").getByTitle("Open zoom settings").click();
  await expect(zoom.locator("output")).toHaveText("110%");
});

test("a viewer never sees or deletes an owner's saved local draft", async ({ page }) => {
  await mockApi(page, { workspaceRole: "viewer" });
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const key = 'jtype.note-recovery.v1:["web","testuser","ws-1","doc-1"]';
  const value = JSON.stringify({ base: "old", content: "owner-only" });
  await page.evaluate(({ key, value }) => localStorage.setItem(key, value), { key, value });
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(page.locator("#editor")).toHaveValue(/Intro/);
  await expect(page.getByRole("dialog", { name: "Unsaved draft from another revision" })).toHaveCount(0);
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(value);
});

test("a failed initial recovery read warns and cannot overwrite the unread revision", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const key = 'jtype.note-recovery.v1:["web","testuser","ws-1","doc-1"]';
  const value = JSON.stringify({ base: "old", content: "unread" });
  await page.evaluate(({ key, value }) => {
    localStorage.setItem(key, value);
    const read = Storage.prototype.getItem;
    Storage.prototype.getItem = function (slot) {
      if (slot !== key) return read.call(this, slot);
      Storage.prototype.getItem = read;
      throw new DOMException("unavailable", "SecurityError");
    };
  }, { key, value });
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(page.getByText(/Recovery storage is full/)).toBeVisible();
  await page.locator("#editor").fill("independent changes");
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe(value);
});

test("an account switch freezes a pending review without allowing edits under the old user", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const key = 'jtype.note-recovery.v1:["web","testuser","ws-1","doc-1"]';
  const value = JSON.stringify({ base: "old", content: "keep after account switch" });
  await page.evaluate(({ key, value }) => localStorage.setItem(key, value), { key, value });
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await page.getByRole("button", { name: "Discard draft", exact: true }).click();
  await expect(page.getByRole("button", { name: "Confirm discard" })).toBeVisible();
  const tab = await page.context().newPage();
  await tab.goto("/login");
  await tab.evaluate(() => {
    localStorage.setItem("jtype.username", "second");
    localStorage.setItem("jtype.token", "changed");
  });
  await expect(page.getByText(/Account changed/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Confirm discard" })).toHaveCount(0);
  await expect(page.locator("#editor")).not.toBeEditable();
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(value);
  await tab.close();
});

test("opening after another tab typed does not take ownership of its draft", async ({ page }) => {
  const tab = await page.context().newPage();
  await mockApi(page);
  await mockApi(tab);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await page.route("**/documents/save", r => r.fulfill({ status: 409, json: { error: "conflict" } }));
  await page.locator("#editor").fill("first window");
  await tab.goto("/workspaces/ws-1");
  await tab.getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(tab.locator("#editor")).toHaveValue("first window");
  await tab.locator("#editor").fill("second window");
  const values = await page.evaluate(() => Object.keys(localStorage)
    .filter(k => k.startsWith("jtype.note-recovery")).map(k => JSON.parse(localStorage.getItem(k)!).content));
  expect(values.sort()).toEqual(["first window", "second window"]);
  await tab.close();
});

test("a second tab keeps its active draft while another reviews and discards an older one", async ({ page }) => {
  const tab = await page.context().newPage();
  for (const current of [page, tab]) {
    await mockApi(current);
    if (current === page) await loginAs(page);
    await current.goto("/workspaces/ws-1");
  }
  const key = 'jtype.note-recovery.v1:["web","testuser","ws-1","doc-1"]';
  const edits = "second tab in progress";
  await tab.getByRole("button", { name: "intro.md", exact: true }).click();
  await page.evaluate(k => localStorage.setItem(k, JSON.stringify({ base: "old", content: "from revision 1" })), key);
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await page.getByRole("button", { name: "Discard draft", exact: true }).click();
  await tab.locator("#editor").fill(edits);
  await page.getByRole("button", { name: "Confirm discard" }).click();
  const dialog = page.getByRole("dialog", { name: "Unsaved draft from another revision" });
  await expect(dialog.getByRole("textbox")).toHaveValue(edits);
  await dialog.getByRole("button", { name: "Keep draft" }).click();
  const remaining = await page.evaluate(k => Object.keys(localStorage)
    .filter(slot => slot.startsWith(k)).map(slot => JSON.parse(localStorage.getItem(slot)!).content), key);
  expect(remaining).toEqual([edits]);
  await tab.close();
  await page.reload();
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(dialog.getByRole("textbox")).toHaveValue(edits);
  await expect(page.locator("#editor")).not.toHaveValue(edits);
});

test("undoing an automatic recovery never silently reapplies the old draft", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const writes: string[] = [];
  page.on("request", r => { if (r.url().endsWith("/documents/save")) writes.push(r.postDataJSON().content); });
  await checkUndoneRecovery(page, false,
    () => page.getByRole("button", { name: "intro.md", exact: true }).click());
  expect(writes).not.toContain("unwanted pending change");
});

test("web protects a divergent draft when copying or discarding fails", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const writes: string[] = [];
  page.on("request", r => { if (r.url().endsWith("/documents/save")) writes.push(r.url()); });
  await checkRecovery(page, ["web", "testuser", "ws-1", "doc-1"],
    () => page.getByRole("button", { name: "intro.md", exact: true }).click());
  expect(writes).toEqual([]);
});

test("property editing preserves list metadata and body after reload", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const note = page.getByRole("button", { name: "intro.md", exact: true });
  await note.click();
  const saved = page.waitForRequest(r => r.url().endsWith("/documents/save") && r.method() === "POST");
  const expected = await checkNoteProperties(page, true);
  expect((await saved).postDataJSON()).toMatchObject({ title: "Spring Launch", content: expected });
  await page.reload();
  await note.click();
  await expect(page.locator("#editor")).toHaveValue(expected);
});

test("named Markdown saves before switching and restores unsent text after refresh", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const note = page.getByRole("button", { name: "intro.md", exact: true });
  const editor = page.locator("#editor");
  await note.click();
  await editor.fill("FAST-319");
  const sent = page.waitForRequest(r => r.url().endsWith("/documents/save") && r.method() === "POST");
  await page.getByRole("button", { name: /infra-web\.board/ }).click();
  expect((await sent).postDataJSON()).toMatchObject({ relativePath: "intro.md", content: "FAST-319" });
  await expect(editor).toHaveCount(0);
  await note.click();
  await expect(editor).toHaveValue("FAST-319");
  await editor.fill("RECOVER-118");
  await page.reload();
  await note.click();
  await expect(editor).toHaveValue("RECOVER-118");
  await expect.poll(() => page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith("jtype.note-recovery")))).toEqual([]);
  await page.reload();
  await note.click();
  await expect(editor).toHaveValue("RECOVER-118");
});

test("a rejected save keeps the original editor and retry never clears newer typing", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  const editor = page.locator("#editor");
  await editor.fill("DENIED-314");
  await page.route("**/documents/save", r => r.fulfill({ status: 403, json: { error: "Rejected-314" } }));
  await page.getByRole("button", { name: /infra-web\.board/ }).click();
  await expect(page.getByText(/Rejected-314/)).toBeVisible();
  await expect(editor).toHaveValue("DENIED-314");
  await page.screenshot({ path: test.info().outputPath("web-save-failure.png") });
  await page.unroute("**/documents/save");
  let finish!: () => void;
  const gate = new Promise<void>(resolve => { finish = resolve; });
  await page.route("**/documents/save", async route => { await gate; await route.fallback(); });
  const first = page.waitForRequest(r => r.url().endsWith("/documents/save") && r.method() === "POST");
  await page.keyboard.press("Control+s");
  await first;
  await editor.fill("NEWER-725");
  const next = page.waitForRequest(r => r.url().endsWith("/documents/save") && r.postDataJSON()?.content === "NEWER-725");
  finish();
  await next;
  await expect(editor).toHaveValue("NEWER-725");
});

test("the offline queue restores a disconnected edit on reopen", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const note = page.getByRole("button", { name: "intro.md", exact: true });
  await note.click();
  await page.route("**/documents/save", route => route.abort("internetdisconnected"));
  const editor = page.locator("#editor");
  await editor.fill("OFFLINE-852");
  await expect(page.getByText(/Saved offline/)).toBeVisible();
  await page.reload();
  await note.click();
  await expect(editor).toHaveValue("OFFLINE-852");
});

test("reconnect treats __DELETED__ as text and advances only the confirmed document base", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const note = page.getByRole("button", { name: "intro.md", exact: true });
  await note.click();
  const editor = page.locator("#editor");
  await page.route("**/documents/save", route => route.abort("internetdisconnected"));
  await editor.fill("__DELETED__");
  await expect(page.getByText(/Saved offline/)).toBeVisible();
  await page.unroute("**/documents/save");
  const replay = page.waitForRequest(r => r.url().endsWith("/documents/save"));
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  expect((await replay).postDataJSON()).toMatchObject({ documentId: "doc-1", content: "__DELETED__" });
  await expect(page.getByText(/offline change.*synced/)).toBeVisible();
  const edit = page.waitForRequest(r => r.url().endsWith("/documents/save"));
  await editor.fill("Next");
  await page.keyboard.press("Control+s");
  expect((await edit).postDataJSON()).toMatchObject({ baseContentHash: "new123", baseContent: "__DELETED__" });
});

test("switching accounts in a second tab never submits the first user's note", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await page.locator("#editor").fill("A-only");
  let sent = false;
  page.on("request", r => { if (r.url().endsWith("/documents/save")) sent = true; });
  await page.evaluate(() => {
    localStorage.setItem("jtype.username", "second");
    localStorage.setItem("jtype.token", "changed");
    window.dispatchEvent(new StorageEvent("storage", { key: "jtype.username" }));
  });
  await expect(page.getByRole("alert").filter({ hasText: "Account changed" })).toBeVisible();
  await page.keyboard.press("Control+s");
  await page.getByRole("button", { name: /infra-web\.board/ }).click();
  await expect(page.locator("#editor")).toHaveValue("A-only");
  expect(sent).toBe(false);
  expect(await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith("jtype.note-recovery"))))
    .toEqual([expect.stringContaining('jtype.note-recovery.v1:["web","testuser","ws-1","doc-1"]:')]);
});

test("cold deep link recovers the pending body and a delayed reconnect preserves an undo", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  const editor = page.locator("#editor");
  const original = await editor.inputValue();
  await page.route("**/documents/save", route => route.abort("internetdisconnected"));
  await editor.fill("B-offline");
  await expect(page.getByText(/Saved offline/)).toBeVisible();
  await page.goto("/workspaces/ws-1?doc=doc-1");
  await expect(editor).toHaveValue("B-offline");
  await page.unroute("**/documents/save");
  let resume!: () => void;
  const held = new Promise<void>(resolve => { resume = resolve; });
  await page.route("**/documents/save", async route => { await held; await route.fallback(); });
  const replay = page.waitForRequest(r => r.url().endsWith("/documents/save"));
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  expect((await replay).postDataJSON()).toMatchObject({ content: "B-offline" });
  await editor.fill(original);
  const undo = page.waitForRequest(r => r.url().endsWith("/documents/save"));
  resume();
  expect((await undo).postDataJSON()).toMatchObject({ content: original, baseContentHash: "new123", baseContent: "B-offline" });
  await expect(editor).toHaveValue(original);
});

test("Web preview follows aliased Wiki links, ignores code examples and saves before navigation", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await page.locator("#editor").fill("[[guides/setup#Setup Guide|Open guide]]\n\n`[[intro.md]]`");
  await expect(page.locator("article.preview [data-wikilink]")).toHaveCount(1);
  await page.screenshot({ path: test.info().outputPath("web-links.png") });
  await page.locator("article.preview").getByText("Open guide").click();
  await expect(page.locator("#editor")).toHaveValue("# Setup Guide");
});
test("Web reviews cloud link edits and renames the original ID in one write", async ({ page }) => {
  await mockApi(page);
  const notes = [
    { documentId: "doc-1", relativePath: "intro.md", updatedClock: 5, contentHash: "abc", content: "# Intro\n\nHello from cloud." },
    { documentId: "doc-2", relativePath: "guides/setup.md", updatedClock: 3, contentHash: "def", content: "[[intro]] and `[[intro]]`" },
  ];
  const writes: string[] = [];
  page.on("request", r => { if (r.method() !== "GET" && r.url().includes("/documents/")) writes.push(r.url().split("/").at(-1)!); });
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { documents: notes } }));
  await page.route("**/ws-1/documents/rename", route => route.fulfill({ json: [
    { ...notes[0], relativePath: "Visit.md", updatedClock: 10 },
    { ...notes[1], content: "[[Visit]] and `[[intro]]`", updatedClock: 11 },
  ] }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const note = page.getByRole("button", { name: "intro.md", exact: true });
  await note.click();
  await expect(page.locator("#editor")).toHaveValue(notes[0].content);
  const preview = async () => {
    await note.click({ button: "right" });
    await page.getByRole("button", { name: "Rename", exact: true }).click();
    const input = page.getByRole("dialog").getByRole("textbox");
    await input.fill("Visit");
    await input.press("Enter");
    await expect(page.getByRole("dialog")).toContainText("guides/setup.md");
  };
  await preview();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(writes).toEqual([]);
  await preview();
  await page.screenshot({ path: test.info().outputPath("rename-web.png") });
  const request = page.waitForRequest(r => r.url().endsWith("/documents/rename"));
  await page.getByRole("button", { name: "Rename and update links" }).click();
  expect((await request).postDataJSON()).toMatchObject({
    documentId: "doc-1", fromRelativePath: "intro.md", toRelativePath: "Visit.md",
    snapshot: [{ documentId: "doc-1" }, { documentId: "doc-2", content: "[[Visit]] and `[[intro]]`" }],
  });
  await expect(page.getByRole("button", { name: "Visit.md", exact: true })).toBeVisible();
  await expect(page.locator("#editor")).toHaveValue(notes[0].content);
  expect(writes).toEqual(["rename"]);
});

test("Web receives a linked note rewrite without losing a dirty editor", async ({ page }) => {
  await mockApi(page);
  let notify!: () => void;
  await page.routeWebSocket(/\/workspaces\/ws-1\/live/, socket => {
    notify = () => socket.send(JSON.stringify({ type: "sync:required", reason: "document-renamed", sourceSessionId: "desktop" }));
    socket.send(JSON.stringify({ type: "connected", sessionId: "browser" }));
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from cloud/);
  const note = { id: "doc-1", documentId: "doc-1", title: "Intro", relativePath: "intro.md",
    contentHash: "new", updatedClock: 10, content: "[[Visit]]" };
  await page.route("**/ws-1/documents", route => route.fulfill({ json: [note] }));
  await page.route("**/ws-1/documents/doc-1", route => route.fulfill({ json: note }));
  notify();
  await expect(editor).toHaveValue("[[Visit]]");
  await editor.fill("my unsaved draft");
  Object.assign(note, { contentHash: "next", updatedClock: 11, content: "[[Another visit]]" });
  notify();
  await expect(page.getByRole("button", { name: "Save mine" })).toBeVisible();
  await expect(editor).toHaveValue("my unsaved draft");
});

test("Web toggles only the chosen task and saves it under the existing ID", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  const note = page.getByRole("button", { name: "intro.md", exact: true });
  await note.click();
  await editTasks(page);
  const submitted = page.waitForRequest(r => r.url().endsWith("/documents/save") && r.postDataJSON().content === toggled);
  await page.locator("#editor").press("Control+s");
  expect((await submitted).postDataJSON().documentId).toBe("doc-1");
  await page.reload();
  await note.click();
  await expect(page.locator("#editor")).toHaveValue(toggled);
});

test("Web viewers cannot change preview tasks or raw HTML checkboxes", async ({ page }) => {
  await mockApi(page, { workspaceRole: "viewer" });
  await page.route("**/ws-1/documents/doc-1", route => route.fulfill({
    json: { documentId: "doc-1", relativePath: "intro.md", content: taskSample, contentHash: "abc", updatedClock: 5 },
  }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(page.locator(".jtype-document .preview input[type=checkbox]:disabled")).toHaveCount(3);
});

test("web quick navigation searches aliases, starts from preview, and creates exactly once", async ({ page }) => {
  await mockApi(page);
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { documents: [
    { relativePath: "intro.md", content: "---\naliases: [春季发布]\n---\n# Intro" },
  ] } }));
  await page.route("**/ws-1/documents/doc-5", route => route.fulfill({ json: {
    documentId: "doc-5", relativePath: "Receipt.md", content: "", contentHash: "new123",
  } }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "Quick open", exact: true }).last().click();
  const quick = page.locator("#quick-switcher-input");
  await quick.fill("春季发布");
  await expect(page.locator("#quick-results-0")).toContainText("intro.md");
  await page.screenshot({ path: test.info().outputPath("quick-web.png") });
  await quick.press("Enter");
  await expect(page.locator("#editor")).toHaveValue(/Hello from cloud/);
  await page.getByRole("button", { name: "Preview", exact: true }).click();
  await page.getByRole("button", { name: "Quick open", exact: true }).first().click();
  await quick.fill("Receipt.md");
  const request = page.waitForRequest(req => req.url().endsWith("/documents/save"));
  await page.getByRole("button", { name: /Create.*Receipt.md/ }).click();
  expect((await request).postDataJSON()).toMatchObject({ relativePath: "Receipt.md", createOnly: true });
  await expect(page.locator("#editor")).toBeFocused();
  await page.keyboard.type("hello");
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("保存");
  await expect(page.locator("#command-results-0")).toContainText("Save current file");
  await page.screenshot({ path: test.info().outputPath("commands-web.png") });
  const saved = page.waitForRequest(req => req.url().endsWith("/documents/save") && req.postDataJSON().content === "hello");
  await page.keyboard.press("Enter");
  expect((await saved).postDataJSON().documentId).toBe("doc-5");
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("save");
  await expect(page.locator("#command-results-0")).toBeDisabled();
  await page.getByLabel("Search commands").fill("新建");
  await expect(page.locator("#command-results")).toContainText("Create new document");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+Comma");
  await page.getByRole("button", { name: "Keyboard shortcuts" }).click();
  await page.getByLabel("Search shortcuts").fill("新建");
  await expect(page.getByText("Create new document")).toBeVisible();
});

test("web quick navigation hides creation and write commands for a viewer", async ({ page }) => {
  await mockApi(page, { workspaceRole: "viewer" });
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "Quick open", exact: true }).first().click();
  await page.locator("#quick-switcher-input").fill("No such note");
  await expect(page.locator("#quick-results")).toContainText("No matches");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+Shift+P");
  for (const term of ["保存", "save", "新建"]) {
    await page.getByLabel("Search commands").fill(term);
    await expect(page.locator("#command-results button")).toHaveCount(0);
  }
});

test("web quick navigation saves a Mermaid edit before switching and reads it back", async ({ page }) => {
  await mockApi(page);
  const chart = { id: "chart", relativePath: "Chart.mmd", title: "Chart", contentHash: "c1", content: "graph TD\n A-->B" };
  await page.route("**/ws-1/documents", r => r.fulfill({ json: [chart, { id: "doc-1", title: "Intro", relativePath: "intro.md" }] }));
  await page.route("**/ws-1/documents/chart", r => r.fulfill({ json: chart }));
  await page.route("**/ws-1/documents/save", r => {
    const data = r.request().postDataJSON();
    expect(data.documentId).toBe("chart");
    chart.content = data.content;
    return r.fulfill({ json: { ...chart, documentId: "chart" } });
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=chart");
  await page.getByLabel("Mermaid source").fill("graph TD\n A-->Updated");
  for (const path of ["intro.md", "Chart.mmd"]) {
    await page.getByRole("button", { name: "Quick open", exact: true }).first().click();
    await page.locator("#quick-switcher-input").fill(path);
    await page.keyboard.press("Enter");
    if (path === "intro.md") await expect(page.locator("#editor")).toHaveValue(/Hello from cloud/);
  }
  await expect(page.getByLabel("Mermaid source")).toHaveValue(chart.content);
  expect(chart.content).toContain("Updated");
});

test("web command state follows autosave and slow alias lookup never opens a partial match on Shift+Enter", async ({ page }) => {
  await mockApi(page);
  let done!: () => void;
  const hold = new Promise<void>(resolve => { done = resolve });
  await page.route("**/ws-1/sync/pull", async r => { await hold; await r.fulfill({ status: 503, json: {} }); });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  await expect(page.locator("#editor")).toHaveValue(/cloud/);
  const requests: string[] = [];
  page.on("request", r => { if (r.url().endsWith("/documents/save")) requests.push(r.postDataJSON().relativePath); });
  await page.locator("#editor").fill("---\naliases: [本机稿]\n---\nUpdated");
  await page.keyboard.press("Control+Shift+P");
  await page.getByLabel("Search commands").fill("save");
  const save = page.locator("#command-results-0");
  await expect(save).toBeEnabled();
  await expect(save).toBeDisabled();
  await expect(save).toContainText("No unsaved changes");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Quick open", exact: true }).first().click();
  const input = page.locator("#quick-switcher-input");
  await input.fill("setup");
  await input.press("Shift+Enter");
  await expect(input).toBeVisible();
  done();
  await expect(page.getByRole("dialog")).toContainText("Aliases unavailable");
  await input.fill("本机稿");
  await expect(page.locator("#quick-results-0")).toContainText("intro.md");
  await input.fill("Nonexistent");
  await input.press("Enter");
  await expect(input).toBeVisible();
  expect(requests).toEqual(["intro.md"]);
});

test("web quick creation flushes dirty A just once before the create-only request for B", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/cloud/);
  await page.route("**/ws-1/sync/pull", r => r.fulfill({ json: { documents: [] } }));
  await page.route("**/ws-1/documents/doc-5", r => r.fulfill({ json: {
    documentId: "doc-5", relativePath: "Newer.md", content: "", contentHash: "new123",
  } }));
  const writes: unknown[] = [];
  page.on("request", r => {
    if (!r.url().endsWith("/documents/save")) return;
    const { relativePath, createOnly, content } = r.postDataJSON();
    writes.push([relativePath, !!createOnly, content]);
  });
  await editor.fill("a first");
  await page.getByRole("button", { name: "Quick open", exact: true }).first().click();
  await page.locator("#quick-switcher-input").fill("Newer");
  await expect(page.locator("#quick-results-0")).toContainText("Create");
  await page.keyboard.press("Shift+Enter");
  await expect(editor).toHaveValue("");
  expect(writes).toEqual([["intro.md", false, "a first"], ["Newer.md", true, ""]]);
});

test("web full-text hits navigate without losing results and modern views reload without rewriting files", async ({ page }) => {
  const notes = [
    { documentId: "doc-1", contentHash: "abc", relativePath: "intro.md", content: "---\nowner: Lin\ntags: [field]\n---\n## 雨燕回声\n\n- [ ] 复查 雨燕回声" },
    { documentId: "doc-2", contentHash: "def", relativePath: "guides/setup.md", content: "# Section\n\n另一处 雨燕回声 #field" },
  ];
  await mockApi(page);
  let writes = 0;
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { documents: [...notes, { documentId: "hidden", relativePath: "Hidden.md", content: "雨燕回声" }] } }));
  for (const note of notes) await page.route("**/ws-1/documents/" + note.documentId, route => route.fulfill({ json: note }));
  await page.route("**/ws-1/documents/save", route => { writes++; return route.abort(); });
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await expect(page.getByTitle("Quick open").first()).toBeVisible();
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
  await page.screenshot({ path: test.info().outputPath("search-web.png") });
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
  expect(writes).toBe(0);
});

test("web full-text viewer refresh includes new IDs, rejects revoked access and clears cached results", async ({ page }) => {
  await mockApi(page, { workspaceRole: "viewer" });
  let denied = false;
  let pulls = 0;
  const docs = [{ id: "doc-1", relativePath: "intro.md", title: "Intro", contentHash: "first" }];
  await page.route("**/ws-1/documents", route => route.fulfill(denied ? { status: 404, json: { error: "Missing" } } : { json: docs }));
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { revision: ++pulls, documents: docs.map(doc => ({
    ...doc, documentId: doc.id, content: "# Field\n\n雨燕回声",
  })) } }));
  await page.route("**/ws-1/documents/new-field", route => route.fulfill({ json: {
    documentId: "new-field", content: "# Field\n\n雨燕回声", relativePath: "Bird.md", contentHash: "new",
  } }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "Search notes", exact: true }).click();
  await page.getByLabel("Search note contents").fill("雨燕回声");
  const hits = page.getByTestId("note-matches");
  await expect(hits).toContainText("intro.md");
  docs.push({ id: "new-field", relativePath: "Bird.md", title: "Field", contentHash: "new" });
  await page.getByRole("button", { name: "Refresh results" }).click();
  await hits.getByTitle("Bird.md").click();
  await expect(page.locator("#editor")).toHaveAttribute("readonly", "");
  await expect(hits.getByTitle("Bird.md")).toHaveAttribute("aria-current", "true");
  expect(pulls).toBe(2);
  denied = true;
  await page.getByRole("button", { name: "Refresh results" }).click();
  await expect(page.getByText("Note access changed. Reload to check access.")).toBeVisible();
  await expect(hits).toHaveCount(0);
  await expect(page.getByLabel("Search note contents")).toHaveCount(0);
});

test("web full-text loses access during flush without erasing the user's draft", async ({ page }) => {
  await mockApi(page);
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { documents: [
    { documentId: "doc-2", relativePath: "guides/setup.md", content: "# Setup Guide" },
  ] } }));
  await page.route("**/ws-1/documents/save", route => route.fulfill({ status: 401, json: { error: "Unauthorized" } }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from cloud/);
  await page.getByRole("button", { name: "Search notes", exact: true }).click();
  await page.getByLabel("Search note contents").fill("Setup Guide");
  await editor.fill("Retain this draft");
  await page.getByTestId("note-matches").getByTitle("guides/setup.md").click();
  await expect(page.getByText("Note access changed. Reload to check access.")).toBeVisible();
  await expect(page.getByTestId("note-matches")).toHaveCount(0);
  await expect(editor).toHaveValue("Retain this draft");
});

test("web wiki suggestions, graph depth and backlinks, then jump to PDF page 2", async ({ page, context }) => {
  const print = await context.newPage();
  await print.setContent('<div style="height:1200px">Birds</div>');
  const pdf = await print.pdf({ width: "440px", height: "550px" });
  await print.close();
  const intro = "# Trip\n\n[[sample.pdf#page=2|Guide page two]]\n\n";
  const setup = "# Setup\n\n" + "Context text\n\n".repeat(36) + "## Section Nine\n\n#research";
  await mockApi(page);
  let text = intro;
  await page.route("**/api/v1/workspaces/ws-1/blobs**", route => route.request().url().includes("sinceClock")
    ? route.fulfill({ json: [{ relativePath: "sample.pdf", deletedClock: null }] })
    : route.fulfill({ contentType: "application/pdf", body: pdf }));
  const notes = () => [
    { documentId: "doc-1", relativePath: "intro.md", content: text, contentHash: "abc" },
    { documentId: "doc-2", relativePath: "guides/setup.md", content: setup, contentHash: "def" },
  ];
  for (const [i, doc] of notes().entries()) await page.route("**/ws-1/documents/" + doc.documentId, route => route.fulfill({ json: notes()[i] }));
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { documents: notes() } }));
  await page.route("**/ws-1/documents/save", route => {
    text = route.request().postDataJSON().content;
    return route.fulfill({ json: notes()[0] });
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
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
  await page.screenshot({ path: test.info().outputPath("graph-web.png") });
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

test("web wiki picker disambiguates same names and clears graph on a denied navigation", async ({ page }) => {
  await mockApi(page, { workspaceRole: "viewer" });
  const notes = [
    { id: "doc-1", relativePath: "intro.md", content: "# Start\n\n[[Checklist|List]]" },
    { id: "doc-2", relativePath: "Atlas/Checklist.md", content: "# Atlas" },
    { id: "doc-3", relativePath: "Phoenix/Checklist.md", content: "# Phoenix\n\n[[intro]]" },
  ];
  let revoked = false;
  await page.route("**/ws-1/documents", route => route.fulfill(revoked ? { status: 404, json: { error: "No access" } } : { json: notes }));
  const documents = notes.map(row => ({ ...row, documentId: row.id, contentHash: row.id }));
  for (const doc of documents) await page.route("**/ws-1/documents/" + doc.id, route =>
    route.fulfill(revoked ? { status: 404, json: { error: "No access" } } : { json: doc }));
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { documents } }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  await page.locator("article.preview [data-wikilink]").click();
  const dialog = page.getByRole("dialog", { name: "Choose a link destination" });
  await expect(dialog).toContainText("Atlas/Checklist.md");
  await dialog.getByRole("button", { name: "Phoenix/Checklist.md" }).click();
  await expect(page.locator("#editor")).toHaveValue(/Phoenix/);
  await expect(page.locator("#editor")).toHaveAttribute("readonly", "");
  await page.getByRole("button", { name: "Note graph", exact: true }).click();
  const graph = page.getByRole("region", { name: "Note graph" });
  await expect(graph.locator("button").filter({ hasText: /^intro\.md$/ })).toBeVisible();
  revoked = true;
  await graph.locator("button").filter({ hasText: /^intro\.md$/ }).click();
  await expect(page.getByText("Note access changed. Reload to check access.")).toBeVisible();
  await expect(graph).toHaveCount(0);
});

test("web writing tools open a day twice and use a template only once", async ({ page }) => {
  const created = new Map<string, any>();
  await mockApi(page);
  await page.route("**/ws-1/documents/save", async route => {
    const body = route.request().postDataJSON();
    if (body.createOnly) {
      const id = "doc-" + (created.size + 5);
      created.set(id, { documentId:id, contentHash:"new123", ...body });
    }
    await route.fallback();
  });
  await page.route(/\/ws-1\/documents\/doc-\d+$/, route => {
    const doc = created.get(route.request().url().split("/").pop()!);
    return doc ? route.fulfill({json:doc}) : route.fallback();
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  const open = page.getByRole("button", {name: "Daily note", exact:true});
  await open.click();
  await page.getByLabel("Date", {exact:true}).fill("2024-03-01");
  await page.getByLabel("Previous day").click();
  await expect(page.getByLabel("Date", {exact:true})).toHaveValue("2024-02-29");
  await page.getByLabel("Daily folder").fill("Journal");
  await page.getByLabel("Template for new days").fill("Log {{date}}");
  await page.screenshot({path:test.info().outputPath("calendar-web.png")});
  await page.getByLabel("Open daily note").click();
  await expect(editor).toHaveValue("Log 2024-02-29");
  await open.click();
  await expect(page.getByLabel("Daily folder")).toHaveValue("Journal");
  await page.getByLabel("Date", {exact:true}).fill("2024-02-29");
  await page.getByLabel("Template for new days").fill("must not replace");
  await page.getByLabel("Open daily note").click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(editor).toHaveValue("Log 2024-02-29");
  expect(created.size).toBe(1);
});

test("web writing tools extract an unsaved paragraph, then undo without deleting its card", async ({page}) => {
  const created = new Map<string, any>();
  await mockApi(page);
  await page.route("**/ws-1/documents/save", async route => {
    const body = route.request().postDataJSON();
    if (body.createOnly) {
      const id = "doc-" + (created.size + 5);
      created.set(id, { documentId:id, contentHash:"new123", ...body });
    }
    await route.fallback();
  });
  await page.route(/\/ws-1\/documents\/doc-\d+$/, route => {
    const doc = created.get(route.request().url().split("/").pop()!);
    return doc ? route.fulfill({json:doc}) : route.fallback();
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  await editor.fill("# Interview\n\nOrbit 527");
  await editor.evaluate((node: HTMLTextAreaElement) => node.setSelectionRange(node.value.indexOf("Orbit"), node.value.length));
  await editor.dispatchEvent("contextmenu", { clientX: 400, clientY: 160 });
  await page.getByRole("button", {name:"Extract to board card"}).click();
  await page.getByLabel("Destination name").fill("Orbit");
  await page.screenshot({path:test.info().outputPath("selection-web.png")});
  await page.getByRole("dialog").getByRole("button", {name:"Extract to board card"}).click();
  await expect(editor).toHaveValue(/Interview\n\n\[\[\/.*\/Orbit.md\|Orbit\]\]/);
  await page.getByLabel("Undo extraction").first().click();
  await page.getByRole("dialog").getByRole("button",{name:"Undo extraction"}).click();
  await expect(editor).toHaveValue("# Interview\n\nOrbit 527");
  expect([...created.values()][0].content).toContain("Orbit 527\n\n↩ [[/intro.md#Interview]]");
});

test("web writing tools inspect, copy and restore an old revision", async ({page,context}) => {
  const created = new Map<string, any>();
  await mockApi(page);
  await page.route("**/ws-1/documents/save", async route => {
    const body = route.request().postDataJSON();
    if (body.createOnly) {
      const id = "doc-" + (created.size + 5);
      created.set(id, { documentId:id, contentHash:"new123", ...body });
    }
    await route.fallback();
  });
  await page.route(/\/ws-1\/documents\/doc-\d+$/, route => {
    const doc = created.get(route.request().url().split("/").pop()!);
    return doc ? route.fulfill({json:doc}) : route.fallback();
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from/);
  const req = page.waitForRequest(r => r.url().endsWith("/documents/save"));
  await context.grantPermissions(["clipboard-read","clipboard-write"]);
  await page.getByRole("button",{name:"Version history"}).click();
  await expect(page.getByRole("dialog")).toContainText("Changed range");
  await page.screenshot({path:test.info().outputPath("history-web.png")});
  await page.getByLabel("Copy version").click();
  await expect(page.getByRole("dialog")).toContainText("Copied");
  await expect(editor).toHaveValue(/Hello from/);
  await page.getByLabel("Restore this version").click();
  await expect(editor).toHaveValue(/Version 1/);
  const body = (await req).postDataJSON();
  expect(body).toMatchObject({ documentId:"doc-1",baseContentHash:"abc" });
  expect(body.baseContent).toBeUndefined();
});

test("writing tools stop showing versions on access loss and never queue a restore", async ({page}) => {
  await mockApi(page);
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  await page.route("**/ws-1/documents/save", route => route.fulfill({status:404,json:{error:"Access revoked"}}));
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(/Hello from cloud/);
  await page.getByLabel("Version history").click();
  await expect(page.getByRole("dialog").locator("pre")).toContainText("Version 1.");
  await page.getByLabel("Restore this version").click();
  await expect(page.getByRole("dialog").locator("pre")).toHaveCount(0);
  await expect(page.getByLabel("Copy version")).toHaveCount(0);
  await expect(editor).toHaveValue(/Hello from cloud/);
});

test("writing tools let viewers copy but never restore or create", async ({page}) => {
  await mockApi(page, {workspaceRole:"viewer"});
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  await page.getByLabel("Version history").click();
  await expect(page.getByLabel("Copy version")).toBeVisible();
  await expect(page.getByLabel("Restore this version")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await page.getByLabel("Daily note").click();
  await expect(page.getByLabel("Template for new days")).toHaveCount(0);
  await page.getByLabel("Open daily note").click();
  await expect(page.getByRole("dialog")).toContainText("read-only");
});

test("web keeps the full active tab visible on resize and keyboard navigation", async ({ page }) => {
  await mockApi(page, { workspaceRole: "viewer" });
  const notes = longTabs.map((relativePath, index) => ({
    id: "note-" + index, relativePath, title: relativePath, contentHash: "hash-" + index, updatedClock: index + 1,
  }));
  await page.route("**/ws-1/documents", route => route.fulfill({ json: notes }));
  for (const doc of notes) await page.route("**/ws-1/documents/" + doc.id, route =>
    route.fulfill({ json: { ...doc, documentId: doc.id, content: "# " + doc.relativePath } }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await expect(page.getByTitle("Quick open").first()).toBeVisible();
  await checkTabOverflow(page, "web");
});

test("web reading desk and focus mode preserve position across note switches and reloads", async ({ page, context }) => {
  const print = await context.newPage();
  await print.setContent('<h1 style="break-after:page">Field guide</h1><h1>02 · Trail journal</h1><p>ORBIT 527</p>');
  const pdf = await print.pdf({ width: "440px", height: "550px" });
  await print.close();
  const intro = sampleNote;
  const setup = "# Setup\n\n" + "Context text\n\n".repeat(36) + "## Section Nine\n\n#research";
  await mockApi(page);
  let text = intro;
  await page.route("**/api/v1/workspaces/ws-1/blobs**", route => route.request().url().includes("sinceClock")
    ? route.fulfill({ json: [{ relativePath: "sample.pdf", deletedClock: null }] })
    : route.fulfill({ contentType: "application/pdf", body: pdf }));
  const notes = () => [
    { documentId: "doc-1", relativePath: "intro.md", content: text, contentHash: "abc" },
    { documentId: "doc-2", relativePath: "guides/setup.md", content: setup, contentHash: "def" },
  ];
  for (const [i, doc] of notes().entries()) await page.route("**/ws-1/documents/" + doc.documentId, route => route.fulfill({ json: notes()[i] }));
  await page.route("**/ws-1/sync/pull", route => route.fulfill({ json: { documents: notes() } }));
  await page.route("**/ws-1/documents/save", route => {
    text = route.request().postDataJSON().content;
    return route.fulfill({ json: notes()[0] });
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(intro);

  await checkReading(page, "web", async () => {
    await page.goto("/workspaces/ws-1?doc=doc-1");
  });
});

test("a missing reference PDF waits for retry even if its path is still listed", async ({ page, context }) => {
  const paper = await context.newPage();
  await paper.setContent("<h1>Receipt 813</h1>");
  const pdf = await paper.pdf({ width: "320px", height: "420px" });
  await paper.close();
  await mockApi(page, { workspaceRole: "viewer" });
  let status = 404;
  let reads = 0;
  let listings = 0;
  await page.route("**/api/v1/workspaces/ws-1/blobs**", route => {
    if (route.request().url().includes("sinceClock")) {
      listings++;
      return route.fulfill({ json: [{ relativePath: "receipt.pdf", deletedClock: null }] });
    }
    reads++;
    return status === 200
      ? route.fulfill({ contentType: "application/pdf", body: pdf })
      : route.fulfill({ status, json: { error: "not available" } });
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const editor = page.locator("#editor");
  const side = page.getByRole("complementary", { name: "Reference" });
  const open = async () => {
    await page.getByLabel("Open beside").click();
    await page.getByRole("dialog").getByRole("button", { name: /receipt.pdf/ }).click();
  };
  await expect(editor).toHaveValue(/Hello from cloud/);
  await expect.poll(() => listings).toBeGreaterThan(0);
  const initialListings = listings;
  await open();
  await expect(side).toContainText("Cannot open this reference");
  await expect(side.getByLabel("Retry")).toBeEnabled();
  await expect(editor).toHaveValue(/Hello from cloud/);
  // StrictMode replays mount effects on the dev server. A missing file
  // must not invalidate the manifest or trigger another mount.
  const initialReads = reads;
  expect([1, 2]).toContain(initialReads);
  expect(listings).toBe(initialListings);
  status = 200;
  await side.getByLabel("Retry").click();
  await expect(side.locator(".pdf-page-wrapper")).toContainText("Receipt 813");
  expect(reads).toBe(initialReads + 1);
  expect(listings).toBe(initialListings);
  await side.getByLabel("Close reference").click();
  await expect(side).toHaveCount(0);
  const beforePrimary = reads;
  await page.getByRole("button", { name: /receipt\.pdf/ }).first().click();
  await expect(page.locator("#operation-log")).toContainText("Opened receipt.pdf.");
  await expect(page.locator(".pdf-page-wrapper").first()).toContainText("Receipt 813");
  expect([1, 2]).toContain(reads - beforePrimary);
  const beforeDenied = reads;
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  await expect(page.locator("#operation-log")).toContainText("Opened intro.md.");
  status = 403;
  await open();
  await expect(page.getByText("Note access changed. Reload to check access.")).toBeVisible();
  await expect(side).toHaveCount(0);
  expect([1, 2]).toContain(reads - beforeDenied);
});

test("opening a missing PDF in the primary pane still refreshes the manifest", async ({ page }) => {
  await mockApi(page);
  let available = true;
  let relisted = false;
  await page.route("**/api/v1/workspaces/ws-1/blobs**", route => {
    if (route.request().url().includes("sinceClock")) {
      if (!available) relisted = true;
      return route.fulfill({ json: available ? [{ relativePath: "absent.pdf", deletedClock: null }] : [] });
    }
    available = false;
    return route.fulfill({ status: 404, json: { error: "missing" } });
  });
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-1");
  const file = page.getByRole("button", { name: /absent\.pdf/ });
  await file.first().click();
  await expect.poll(() => relisted).toBe(true);
  await expect(file).toHaveCount(0);
});

test("web login language changes immediately, survives reload and explains authentication errors", async ({ page }) => {
  await page.route("**/api/login", route => route.fulfill({ status: 401, json: { error: "unauthorized" } }));
  await page.goto("/login");
  for (const [label, name, title, submit, error] of [
    ["Language", "简体中文", "欢迎回来", "登录", "用户名或密码错误"],
    ["语言", "日本語", "おかえりなさい", "サインイン", "ユーザー名またはパスワードが正しくありません"],
    ["言語", "한국어", "다시 오신 것을 환영합니다", "로그인", "사용자 이름 또는 비밀번호가 올바르지 않습니다"],
  ]) {
    await page.getByTitle(label, { exact: true }).click();
    await page.getByRole("menuitem", { name }).click();
    await expect(page.getByText(title, { exact: true })).toBeVisible();
    const button = page.locator("form").getByRole("button", { name: submit, exact: true });
    await expect(button).toBeVisible();
    await page.reload();
    await expect(button).toBeVisible();
    await page.locator("form input").first().fill("tester");
    await page.locator("form input[type=password]").fill("test-only");
    await button.click();
    await expect(page.getByText(error, { exact: true })).toBeVisible();
  }
});

test("web changes language without replacing a note or translating board data", async ({ page }) => {
  await mockApi(page);
  await page.addInitScript(() => {
    localStorage.setItem("jtype.token", "tok_test");
    localStorage.setItem("jtype.username", "testuser");
  });
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: "intro.md", exact: true }).click();
  const log = page.locator("#operation-log");
  await expect(log).toContainText("Opened intro.md.");
  await page.getByRole("button", { name: "User menu", exact: true }).click();
  await page.getByRole("menuitem", { name: "Settings", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Settings" });
  await dialog.getByRole("button", { name: "About", exact: true }).click();
  await dialog.getByLabel("Language", { exact: true }).selectOption("zh");
  await expect(log).toContainText("已打开 intro.md。");
  await page.keyboard.press("Escape");
  await expect(page.locator("#editor")).toHaveValue(/Hello from cloud/);
  await page.reload();
  await page.getByRole("button", { name: /infra-web\.board/ }).click();
  await expect(page.getByText("Todo card")).toBeVisible();
  await expect(page.getByText("高", { exact: true }).first()).toBeVisible();
  await expect(log).toContainText("已打开 infra-web.board。");
  await page.locator(".download-promo").getByRole("button", { name: "关闭" }).click();
  await page.getByRole("button", { name: "看板设置" }).click();
  await expect(page.getByRole("heading", { name: "Webhook 通知" })).toBeVisible();
  await page.getByRole("button", { name: "拉取", exact: true }).click();
  await expect(page.getByRole("button", { name: "拉取一次" })).toBeVisible();
  await page.screenshot({ path: test.info().outputPath("web-board-zh.png") });
});

test("web ticket loading becomes a localized failure and clears on navigation", async ({ page }) => {
  await mockApi(page);
  await page.addInitScript(() => {
    localStorage.setItem("jtype.token", "tok_test");
    localStorage.setItem("jtype.username", "testuser");
    localStorage.setItem("jtype-locale", "zh");
  });
  let release!: () => void;
  const pending = new Promise<void>(done => { release = done; });
  await page.route("**/api/v1/workspaces/ws-1/tickets/TEST-9", async route => {
    await pending;
    await route.fulfill({ status: 404, json: { error: "not found" } });
  });
  await page.goto("/workspaces/ws-1/tickets/TEST-9");
  await expect(page.getByText("正在打开 TEST-9…")).toBeVisible();
  release();
  await expect(page.getByText("未找到工单 TEST-9。")).toBeVisible();
  await expect(page.getByText("正在打开 TEST-9…")).toHaveCount(0);
  await page.goto("/workspaces/ws-1");
  await expect(page.getByRole("button", { name: "intro.md", exact: true })).toBeVisible();
  await expect(page.getByText("未找到工单 TEST-9。")).toHaveCount(0);
});

test("a superseded ticket lookup cannot redirect away from the current ticket", async ({ page }) => {
  await mockApi(page);
  await loginAs(page);
  let release!: () => void;
  const pending = new Promise<void>(done => { release = done; });
  await page.route("**/api/v1/workspaces/ws-1/tickets/TEST-9", async route => {
    await pending;
    await route.fulfill({ json: { documentId: "doc-1" } });
  });
  await page.route("**/api/v1/workspaces/ws-1/tickets/TEST-10", route =>
    route.fulfill({ status: 404, json: { error: "not found" } }));
  const requested = page.waitForRequest("**/api/v1/workspaces/ws-1/tickets/TEST-9");
  await page.goto("/workspaces/ws-1/tickets/TEST-9");
  await requested;
  await expect(page.getByText("Opening TEST-9…")).toBeVisible();
  await page.evaluate(() => {
    history.pushState({}, "", "/workspaces/ws-1/tickets/TEST-10");
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
  await expect(page.getByText("Ticket TEST-10 not found.")).toBeVisible();
  const replied = page.waitForResponse("**/api/v1/workspaces/ws-1/tickets/TEST-9");
  release();
  await (await replied).finished();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await expect(page).toHaveURL(/tickets\/TEST-10$/);
  await expect(page.getByText("Ticket TEST-10 not found.")).toBeVisible();
});

test("web help finds localized article titles and marks the authored text language", async ({ page }) => {
  for (const [locale, button, name, query, title, notice] of [
    ["ja", "Language", "日本語", "保管庫を開く", "初めての保管庫を開く", "このガイドの本文は英語です。"],
    ["ko", "言語", "한국어", "보관함 열기", "첫 보관함 열기", "이 가이드의 본문은 영어로 제공됩니다."],
  ]) {
    await page.goto("/help");
    await page.getByRole("button", { name: button, exact: true }).click();
    await page.getByRole("button", { name, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await page.locator("main input").first().fill(query);
    await page.locator("main button").filter({ hasText: title }).first().click();
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(page.getByText(notice)).toBeVisible();
    await expect(page.locator('main [lang="en"]')).toBeVisible();
  }
});

test("the site preview sends the selected language and a localized sample", async ({ page }) => {
  await mockApi(page);
  await page.addInitScript(() => {
    localStorage.setItem("jtype.token", "tok_test");
    localStorage.setItem("jtype.username", "testuser");
    localStorage.setItem("jtype-locale", "zh");
  });
  await page.route("**/api/themes", route => route.fulfill({ json: [] }));
  await page.route("**/api/v1/workspaces/ws-1/site", route => route.fulfill({ json: { theme: "default" } }));
  await page.route("**/api/v1/workspaces/ws-1/preview", route => route.fulfill({
    contentType: "text/html", body: "<html lang='zh'><body>示例页面</body></html>",
  }));
  await page.goto("/workspaces/ws-1");
  await page.getByRole("button", { name: /notes.*文档/i }).click();
  await page.getByRole("menuitem", { name: /工作区设置/ }).click();
  const preview = page.waitForRequest("**/api/v1/workspaces/ws-1/preview");
  await page.getByRole("button", { name: /站点和主题/ }).click();
  const request = await preview;
  expect(request.headers()["accept-language"]).toBe("zh-Hans");
  expect(request.postDataJSON().content).toContain("# 城市漫步");
  await expect(page.frameLocator("iframe").getByText("示例页面")).toBeVisible();
});

for (const [locale, info] of [["zh", "文档信息"], ["ja", "ドキュメント情報"], ["ko", "문서 정보"]]) {
  test(`document property labels use ${locale} without changing YAML or access rights`, async ({ page }) => {
    await page.setViewportSize({ width: 1480, height: 1120 });
    const readOnly = locale !== "zh";
    await mockApi(page, { workspaceRole: readOnly ? "viewer" : "owner" });
    await page.addInitScript(locale => {
      localStorage.setItem("jtype.token", "tok_test");
      localStorage.setItem("jtype.username", "testuser");
      localStorage.setItem("jtype-locale", locale);
      localStorage.setItem("jtype.promo.desktop.dismissed", "1");
    }, locale);
    await page.goto("/workspaces/ws-1");
    const open = () => page.getByRole("button", { name: "intro.md", exact: true }).click();
    await open();
    await page.getByRole("button", { name: info, exact: true }).click();
    await checkLocalizedPropertyLabels(page, locale, readOnly);
    if (readOnly) return;
    const saved = page.waitForRequest(r => r.url().endsWith("/documents/save") && r.method() === "POST");
    await page.locator("#properties-panel").getByLabel("标题", { exact: true }).fill("城市笔记");
    await page.keyboard.press("Control+s");
    const { content } = (await saved).postDataJSON();
    expect(content).toContain("title: 城市笔记");
    expect(content).not.toContain("标题:");
    expect(content).toContain("Hello from cloud");
    await expect(page.getByRole("button", { name: "无未保存的更改" })).toBeVisible();
    await page.reload();
    await open();
    await expect(page.locator("#editor")).toHaveValue(content);
  });
}

test("large cloud tree opens a late row and reloads via the API", async ({ page }) => {
  await mockApi(page);
  const notes = Array.from({ length: 600 }, (_, i) => ({
    id: "doc-" + (i + 1), title: "Note", relativePath: "z" + String(i).padStart(4, "0") + ".md",
    contentHash: "h" + i, status: "draft", updatedClock: 3, versionId: "v" + i,
  }));
  await page.route("**/ws-1/documents", r => r.fulfill({ json: notes }));
  await page.route("**/ws-1/documents/doc-599", r => r.fulfill({ json: {
    ...notes[598], documentId: "doc-599", content: "# Reached the end",
  } }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1");
  await expect(page.locator("[data-file-scroll]").getByText("z0000.md", { exact: true })).toBeVisible();
  await checkTreeEnd(page, "z0598.md");
  // A bare workspace URL returns to its home. Reopen from the rebuilt tree.
  await page.reload();
  await expect(page.locator("[data-file-scroll]").getByText("z0000.md", { exact: true })).toBeVisible();
  const read = page.waitForResponse("**/ws-1/documents/doc-599");
  await checkTreeEnd(page, "z0598.md");
  expect((await read).ok()).toBe(true);
});

test("web immediate preview respects split view heading jumps", async ({ page }) => {
  await mockApi(page);
  for (const [id, path, content] of [
    ["doc-1", "intro.md", "[[guides/setup#Deep|Jump]]"],
    ["doc-2", "guides/setup.md", deepSetup],
  ]) await page.route("**/ws-1/documents/" + id, route => route.fulfill({ json: {
    documentId: id, relativePath: path, content, contentHash: "h" + id,
  } }));
  await loginAs(page);
  await page.goto("/workspaces/ws-1?doc=doc-2");
  await checkFragment(page);
});

test("web long split note accepts input before preview and late publication status", async ({ page }) => {
  await mockApi(page);
  for (const [id, path, content] of [
    ["doc-1", "intro.md", longIntro],
    ["doc-2", "guides/setup.md", "[[intro|Previous note]]"],
  ]) await page.route("**/ws-1/documents/" + id, route => route.fulfill({ json: {
    documentId: id, relativePath: path, content, contentHash: "h" + id,
  } }));
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/ws-1/documents/doc-2/publish", async route => {
    await held;
    await route.fulfill({ json: { documentId: "doc-2", isPublished: true } });
  });
  await page.route("**/ws-1/documents/doc-1/publish", route =>
    route.fulfill({ json: { documentId: "doc-1", isPublished: false } }));
  await loginAs(page);
  const waiting = page.waitForRequest("**/ws-1/documents/doc-2/publish");
  await page.goto("/workspaces/ws-1?doc=doc-2", { waitUntil: "domcontentloaded" });
  await waiting;
  try {
    await checkLongSplit(page);
  } finally {
    release();
  }
  await page.locator("#editor").fill("New content");
  await expect(page.locator(".preview")).toHaveText("New content");
  await expect(page.locator(".header-action-group").getByRole("button", { name: "Publish", exact: true })).toBeVisible();
  await expect(page.locator(".header-action-group").getByRole("button", { name: "Unpublish", exact: true })).toHaveCount(0);
});

test("web long wrapped line syncs and a late status cannot hide changes saved during the request", async ({ page }) => {
  await mockApi(page);
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/ws-1/documents/doc-1/publish", async route => {
    await held;
    await route.fulfill({ json: {
      documentId: "doc-1", isPublished: true, currentHash: "abc",
      publishedHash: "abc", hasUnpublishedChanges: false,
    } });
  });
  await loginAs(page);
  const waiting = page.waitForRequest("**/ws-1/documents/doc-1/publish");
  await page.goto("/workspaces/ws-1?doc=doc-1", { waitUntil: "domcontentloaded" });
  const editor = page.locator("#editor");
  try {
    await waiting;
    await expect(editor).toHaveValue(/Intro/);
    const saved = page.waitForResponse("**/ws-1/documents/save");
    await editor.fill("City line ".repeat(4500) + "End of line");
    await editor.press("Control+s");
    expect((await saved).ok()).toBe(true);
    await expect(page.locator(".preview")).toContainText("End of line");
    await editor.evaluate(el => { el.scrollTop = el.scrollHeight / 2; });
    await expect.poll(() => page.locator(".preview").evaluate(el => el.scrollTop)).toBeGreaterThan(500);
  } finally {
    release();
  }
  await expect(page.locator(".header-action-group").getByRole("button", { name: "Republish" })).toBeVisible();
});
