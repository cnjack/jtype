## Cloud rename · #123

| Area | Decision | Reason |
|---|---|---|
| Desktop app | Yes | Preserve the existing local-only path. Serialize a synced rename with sync, require an online matching snapshot and reconcile remote moves before pushing. Use vault bindings and disk bases. |
| Web app | Yes | Replace create-then-delete in the tree with an ID-based operation. Flush unsaved notes. Keep viewers read-only. Refresh by ID so favorites and deep links survive. |
| Shared model/utilities | Yes | Both clients derive proposed link edits and expected revisions from one Markdown snapshot. The server checks the current ID, path, clock and hash in the transaction. |
| Shared UI | Yes | Reuse the existing prompt and confirmation primitives with the same link preview. Hosts own persistence. |
| Web service/API | Yes | POST documents/rename, an additive path-move record and an incremental pull extension. Preserve document versions, card projection and quota. Reject stale writes. |
| Board package | No | The embedded board edits card content and does not own workspace paths. No public package contract changes. |
| CLI/MCP | No | No new automation action. Existing clients keep the pull and save contract. |
| In-app Help | Yes | English and Chinese. Explain the online requirement for a linked vault, conflicts, history, and publishing. |
| Other docs | Yes | Update document and sync APIs, release and recovery notes. |
| Release/deployment | Yes | Migrate the service, publish versioned image and desktop builds. Exercise both with an independent database. Keep older clients in mind when rolling back. |

### Requirements and design

Only the local-only vault should use the offline rename. A bound cloud workspace must not turn a missed network request into an unrelated new document and a deletion on the next sync. Fail before changing local files on disconnection, stale content, conflicting paths, missing permissions or unsupported server versions. If a local write fails after the server transaction, stop and reconcile by pulling the recorded move. A move never sends the original to cloud trash. Resolve repeated moves to the current path by document ID. Do not delete a reoccupied path. Published snapshots retain their existing URL until explicitly republished.

Acceptance covers a two-version note, one referring note with a literal example, a saved favorite, a viewer and a second device. Inspect IDs, history, links, trash and pull results independently. Exercise collisions, stale and delayed saves, changed roles and offline divergence. After a restart on each host there should be one current path. Keep personal data out of examples.

### Acceptance and rollout

- Reproduced both directions on isolated development clients backed by Axum and MySQL. Checked the ID after each change, two historical versions, zero trash entries, the plain Markdown link, the wiki link and a literal example. A second Web window kept the referring note open, received the rewrite live and followed the encoded link to the original second revision. Confirmed the bound desktop vault received the new files.
- Independent reviews identified path reuse on both sides of the move, authorization during delayed pull, stale offline retries, a transaction lock-order issue, undo encoding, destination overwrite and reconnect handling. Follow-up reviews verified the fixes. Tests cover cancellation, delayed pushes, old clients, role checks, concurrent moves, repeated moves, viewer rights, editor preservation and late file creation.
- Apply 0032 before upgrading clients. An old client saving a moved path without an ID can receive a conflict. Stop writes and preserve the move records during rollback. Re-read by ID if server commit succeeds and the local filesystem step fails. Sync an old device before editing again. Ordinary batch push is still per-item.
- The snapshot travels in full for review. This is a correctness-first trade-off for large cloud workspaces.

![Web rename review](cloud-rename-web.png)

![Desktop rename review using the existing vault confirmation](note-rename.png)
