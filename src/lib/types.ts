import type { BoardDocumentConfig, BoardViewColumn } from "@shared/lib/board";

export type EntryKind = "folder" | "markdown" | "asset" | "board" | "diagram";

/** A column in a `.board` view (a status group). */
export type BoardColumn = BoardViewColumn;

/** A `.board` file's JSON config: a kanban view over card-notes grouped by a property. */
export type BoardConfig = BoardDocumentConfig;

/** A card = a real `.md` note that belongs to a board (frontmatter `board == id`). */
export type BoardCard = {
  relativePath: string;
  path: string;
  title: string;
  status: string;
  position: number;
  priority?: string | null;
  assignee?: string | null;
  start?: string | null;
  due?: string | null;
  reminder?: string | null;
  archived?: boolean;
  tags?: string[];
  taskDone?: number;
  taskTotal?: number;
  icon?: string | null;
  excerpt?: string | null;
  /** Markdown body (frontmatter stripped) — powers full-text card search. */
  body?: string;
  attachments?: string[];
  /** Full frontmatter map (for custom fields declared in the board config). */
  properties?: Record<string, string>;
  blockedBy?: string[];
  blocks?: string[];
  relates?: string[];
  /** Parent card slug (frontmatter `parent`) — makes this card a sub-card. */
  parent?: string | null;
};

/** A reusable card template (`.md` in `<boardDir>/.templates/`). */
export type CardTemplate = {
  name: string;
  relativePath: string;
  path: string;
};
export type Activity = "explorer" | "trash" | "settings";
export type InspectorTab = "preview" | "properties" | "outline" | "links" | "publish" | "ai";
export type EditorMode = "write" | "split" | "preview";
export type CommandScope = "global" | "workspace" | "file" | "folder" | "editor" | "selection" | "publish" | "ai";

export type FileTreeNode = {
  name: string;
  path: string;
  relativePath: string;
  kind: EntryKind;
  children: FileTreeNode[];
};

export type WorkspaceSnapshot = {
  rootPath: string;
  name: string;
  entries: FileTreeNode[];
  metadataCreated: boolean;
};

export type PublishResult = {
  outputDir: string;
  pages: string[];
};

export type AiIndexResult = {
  outputFile: string;
  documents: number;
  chunks: number;
  links: number;
  assets: number;
};

export type ValidationResult = {
  errors: string[];
  warnings: string[];
};

export type SyncDocument = {
  relativePath: string;
  title: string;
  status: string;
  content: string;
};

export type SyncFolder = {
  relativePath: string;
};

export type SyncBaseEntry = {
  relativePath: string;
  content: string;
};

/** Per-vault binary-blob sync state: highest server clock seen + last-synced
 *  sha256 per asset relative path. Mirrors jtype-core `AssetSyncState`. */
export type AssetSyncState = {
  clock: number;
  bases: Record<string, string>;
};

/** One entry in the server blob manifest (GET /blobs). */
export type BlobManifestEntry = {
  relativePath: string;
  sha256: string;
  byteSize: number;
  contentType: string;
  updatedClock: number;
  deletedClock: number | null;
};

export type AuthResponse = {
  token: string;
  username: string;
  siteUrl: string;
};

export type SyncResponse = {
  workspaceId?: string;
  workspaceName: string;
  documentCount: number;
  siteUrl: string;
};

export type CloudProfile = {
  serverUrl: string;
  username: string;
  siteUrl: string;
  token: string;
  deviceId: string;
};

export type VaultBinding = {
  workspaceId: string;
  workspaceName: string;
  workspaceSlug: string;
  workspaceRole: string;
  localVaultPath: string;
  lastPulledClock: number;
};

export type VaultSettings = {
  cloudSyncEnabled: boolean;
  syncPromptDismissedAt?: string | null;
  syncDisabledPermanently: boolean;
};

export type CloudWorkspace = {
  id: string;
  name: string;
  slug: string;
  role: string;
  documentCount: number;
  storageBudgetBytes: number;
};

export type CloudWorkspaceListResponse = {
  workspaces: CloudWorkspace[];
};

export type OAuthDeviceStartResponse = {
  deviceCode: string;
  userCode: string;
  verificationUrl: string;
};

export type CloudDocument = {
  documentId: string;
  relativePath: string;
  title: string;
  status: string;
  content: string;
  contentHash: string;
  versionId: string;
  updatedClock: number;
};

export type CloudFolder = {
  id?: string;
  relativePath: string;
  updatedClock?: number;
};

export type ConflictRange = {
  baseStart: number;
  baseEnd: number;
  localLines: string[];
  cloudLines: string[];
};

export type SyncConflict = {
  conflictId: string;
  relativePath: string;
  localContent: string;
  cloudContent: string;
  baseContent?: string;
  conflictRanges?: ConflictRange[];
};

export function parseSyncConflicts(raw: Array<Record<string, unknown>>): SyncConflict[] {
  return raw.map((c) => ({
    conflictId: c.conflictId as string,
    relativePath: c.relativePath as string,
    localContent: c.localContent as string,
    cloudContent: c.cloudContent as string,
    baseContent: c.baseContent as string | undefined,
    conflictRanges: typeof c.conflictRanges === "string"
      ? JSON.parse(c.conflictRanges)
      : Array.isArray(c.conflictRanges) ? c.conflictRanges : undefined,
  }));
}

export type MergeStatus = "accepted" | "merged" | "unchanged";

export type SyncPushDocument = CloudDocument & {
  mergeStatus: MergeStatus;
};

export type SyncPushResponse = {
  workspaceId: string;
  accepted: number;
  folders?: CloudFolder[];
  documents: SyncPushDocument[];
  deletedPaths?: DeletedPath[];
  conflicts: SyncConflict[];
};

export type DeletedPath = {
  relativePath: string;
  deletedClock: number;
};

export type DeletedFolder = {
  relativePath: string;
  deletedClock: number;
};

export type DeletedPathInput = {
  documentId?: string;
  relativePath: string;
};

export type LocalTrashItem = {
  trashId: string;
  relativePath: string;
  name: string;
  trashedAt: number;
};

export type TrashItem = {
  id: string;
  documentId: string;
  relativePath: string;
  title: string;
  contentHash: string;
  deletedByUserId: string;
  sourceDeviceId?: string;
  sourceUserId?: string;
  deletedAt: string;
  expiresAt: string;
  deletedClock: number;
};

export type SyncStatus = "idle" | "syncing" | "conflict" | "offline";

export type NoteRename = {
  root: string;
  from: string;
  to: string;
  edits: { relativePath: string; before: string; after: string; count: number }[];
};

export type RecentItem = {
  kind: "file" | "workspace";
  name: string;
  path: string;
};

export type FrontmatterParse = {
  data: Record<string, string>;
  body: string;
  hasFrontmatter: boolean;
};

export type DocumentSummary = {
  node: FileTreeNode;
  title: string;
  status: string;
  publish: boolean;
  tags: string[];
};

export type FolderContentsSummary = {
  folderName: string;
  totalDocuments: number;
  totalSubfolders: number;
  documentNames: string[];
};

export type MergedTrashItem = {
  id: string;
  documentId?: string;
  relativePath: string;
  title: string;
  contentHash?: string;
  deletedAt: string;
  expiresAt?: string;
  deletedClock?: number;
  source: "cloud" | "local";
  syncStatus: "local_only" | "synced" | "conflict" | "pending_restore";
};

export type TrashEvent = {
  id: string;
  eventType: "empty_trash" | "permanent_delete_item" | "permanent_delete_all";
  eventClock: number;
  eventData: Record<string, unknown>;
  createdAt: string;
};

export type TrashSyncPayload = {
  items: TrashItem[];
  events: TrashEvent[];
  expiredTrashIds: string[];
  trashCursor: number;
};

export type TrashMetadata = {
  items: TrashMetadataItem[];
  lastSyncedClock: number;
  pendingTrashOps: PendingTrashOp[];
};

export type PendingTrashOp =
  | { type: "restore"; trashId: string }
  | { type: "permanent_delete"; trashId: string }
  | { type: "empty_trash" };

export type TrashMetadataItem = {
  trashId: string;
  relativePath: string;
  name: string;
  trashedAt: number;
  source: string;
  cloudTrashId?: string;
};

export type AppCommand = {
  id: string;
  title: string;
  aliases?: string[];
  shortcut?: string;
  scope: CommandScope[];
  isEnabled: () => boolean;
  disabledReason?: () => string | undefined;
  run: () => Promise<void> | void;
};

// Explicit display model for the desktop preferences webview. Never send
// AppState, a CloudProfile, device credentials, or file contents over IPC.
export type AccountDetails = { displayName: string; email: string; emailVerified: boolean };
export type SettingsAccountView = {
  username: string;
  profile?: AccountDetails;
  profileStatus?: "loading" | "saving" | "saved" | "error" | "ready";
  profileError?: string;
  scope: string;
  connected: boolean;
  serviceUrl: string;
  siteUrl: string;
  userCode: string;
  startedAt: number | null;
  loading: boolean;
  dirty: boolean;
  pendingSync: boolean;
  failed: boolean;
  vault: { name: string; local: boolean; binding: Pick<VaultBinding, "workspaceId" | "workspaceName" | "workspaceRole"> | null } | null;
  workspaces: CloudWorkspace[];
};

export type SettingsAccountAction =
  | { kind: "endpoint"; url: string }
  | { kind: "bind"; id: string }
  | { kind: "login"; url: string }
  | { kind: "saveProfile"; name: string; email: string }
  | { kind: "security" | "verifyEmail" | "profile" | "logout" | "sync" | "start" | "cancel" | "reopen" | "disconnect" };

export type SettingsRequest = { kind: "ready" } | (SettingsAccountAction & { scope: string });
