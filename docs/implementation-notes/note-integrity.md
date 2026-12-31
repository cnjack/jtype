# Protecting notes during edits and navigation

Tracks #102, #103, #104 and #105 under #101. Baseline v0.2.24. The initial evidence used synthetic Markdown. Check each issue separately against the final release.

| Area | Decision | Scope |
| --- | --- | --- |
| Desktop app | Yes | Document info, vault and single-file edits, switching, external changes and rename. Use the existing filesystem adapter and a device-local recovery copy. |
| Web app | Yes | Document info, editing and navigation use the existing per-workspace document and version APIs. Keep viewers read-only. Local disk checks and filesystem renames belong to the desktop. |
| Shared model/utilities | Yes | Isolated scalar edits with source ranges, draft validation and parsing reference targets. Existing board serialization has a separate data contract. |
| Shared UI | Yes | Use the same property controls and recovery choices on both hosts. Host adapters own I/O and permissions. |
| Web service/API | No | No change to transport, storage schema, auth, sync protocol, clocks or published pages. Existing write base hash and conflict behavior still apply. |
| packages/board-react | No | The standalone board has no app document inspector, vault rename operation or application document switching. Leave the board model and package unchanged. |
| CLI/MCP | No | These are human editor actions. No new remote commands or writable recovery API. |
| In-app Help | Yes | Explain safe fields, manual editing, recovery and navigation in both maintained editor help languages. |
| Other docs | Yes | This design records scope, invariants and checks. No public contract changes. |
| Release/deployment | Yes | Rebuild desktop installers and Web image from an audited merge. Verify actual Mac app and served frontend. Use a previous immutable version to roll back, retaining local drafts. |

## Requirements and design

- #103. Editing title must preserve tags, aliases, comments, nested data, unknown fields, line endings and Markdown body byte for byte. The existing writeFrontmatter helper rebuilds the document from flattened fields. Keep it for board generation. For inspector edits parse only the YAML header with the installed yaml library, patch a single plain scalar or append a key. Disable unsafe structured values and malformed headers with a source-edit hint. Never mutate on focus alone. Exercise viewer mode and reload.
- #104. In a vault and in single-file mode compare against the actual bytes opened before saving. If another editor changed the file, stop and retain both revisions. Provide a way to inspect and save the local revision separately. Check with open A, external B, local C, external D, then save. A clean refresh must still work.
- #102. Save named Markdown after idle. Protect rapid changes, immediate switches, failures and restart with a scoped draft. A late completion must never mark newer text clean or assign it to another file. Honor explicit draft discard, viewers and server conflicts. Test a unique suffix, switch, return and restart with online and failed writes.
- #105. Analyze links with their source paths and code context. Count actual references before renaming. Keep extensions, headings, aliases and relative targets, skip unresolved ambiguity and code, update favorites and recent paths. Verify five live links plus one literal and a same-name sibling. Warn of partial failures and preserve originals for recovery.

## Property checks

The standalone Web service and the isolated native app opened the same 610-byte sample. Editing only title inserted 21 bytes in each. Both 631-byte results matched the expected file byte for byte after reopening. The Web request uses the parsed top-level scalar for the title, even with inline comments and a nested title. Complex properties stay source-only. The editor fixture tests capture both [desktop](note-properties-desktop.png) and [Web](note-properties-web.png).

## Recovery and disk safety checks

For #102 and #104, named editable Markdown keeps the opened bytes alongside a local recovery copy until a disk or server write succeeds, or until an offline write commits to IndexedDB. The key includes the full local path or the account, workspace ID and document ID. Reopening restores a matching draft. A different base prompts the user to inspect and copy their draft first. Storage failure surfaces a warning. The browser still needs a server connection to load the workspace itself.

The Web adapter now replays the existing document save with document ID and base hash. It cannot interpret body text as a delete request. An explicit server rejection remains unsaved. A changed account pauses writes. Pre-upgrade pending records lacking author and document identity stay in IndexedDB and are never submitted automatically under a guessed identity. Sync those edits before upgrading. No DB migration or HTTP schema change is required.

The native writer serializes saves, compares the base and uses an atomic swap on macOS and Linux or ReplaceFile on Windows. A mismatch before the swap offers a local copy. A competing revision discovered during the swap is retained as an adjacent recovery file and its path is reported. Hard-linked files on Unix require a separate copy. Unsupported swap operations fail safely. Independent writers with an already-open descriptor can still modify a detached inode after a swap. Cloud responses are checked against the requesting vault and the latest editor state.

In an isolated native app, editing Scratch.md then immediately opening Trip.md kept D-FAST-942, confirmed by reopening and a disk read. A test extended attribute also survived. With External.md open, an independent append of D followed by typing C showed [both versions](note-disk-conflict.png). Save a copy and reload left A+D in the original and A+C in the copy. Web with the local Axum service and MySQL kept WEB-FAST-921 after immediate navigation, a full refresh and a separate API read. Fixture coverage includes [recovery on a divergent base](note-recovery-desktop.png), [HTTP rejection](note-save-web.png), delayed responses, offline replay and session changes. Release-level results belong in each issue.
