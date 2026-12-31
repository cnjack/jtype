# Quick open and commands · #107 and #115

| Area | Decision | Reason |
|---|---|---|
| Desktop app | Yes | Replace the quick switcher’s mouse-only paths and document-level creation shortcut with one host callback. Use an exclusive create in jtype-core so a racing writer cannot be truncated. Open Markdown, PDFs, boards and resources through existing vault operations. Respect viewer roles and guarded saves. |
| Web app | Yes | Replace the vault-home first-document shortcut. Open the actual search dialog on demand from a workspace. Use the active authorized list, blobs and create-only save. No browser-only keyboard traps. |
| Shared model/utilities | Yes | Match paths, aliases and titles, validate new names, normalize keyboard labels and record recent identifiers locally. |
| Shared UI | Yes | One Headless UI command and file picker with an active row, arrows, keyboard activation, buttons and focus restoration. Hosts provide actions and scope. |
| Web service/API | No | Reuse the authorized document list, sync pull for aliases, blob list and create-only contract. No schema changes. |
| Board package | No | Navigation and shortcut metadata belong to app shells. |
| CLI/MCP | No | No change to files, automation or board schema. |
| In-app Help | Yes | English and Chinese notes on quick open, aliases, file creation, recent commands and browser shortcut limitations. |
| Other docs | Yes | Design and acceptance record with screenshots. |
| Release/deployment | Yes | Publish both app artifacts and run the workflows from the tagged build. |

## #107

Keep filtering filenames in the sidebar. A single quick-open dialog resolves the exact path ahead of approximate results. Empty input prefers recently opened items that still exist in this vault. Include alias arrays and an unambiguous path for duplicate names. Load aliases only on demand. A failed alias request leaves filenames available. Never propose creating a PDF as Markdown. Validate names, use create-only writes, and focus a writable editor on successful creation. No creation for viewers. Opening an existing result never overwrites it. Desktop Cmd/Ctrl+N opens an untitled buffer even from preview. On Web use the visible button or command when the browser owns a shortcut.

## #115

The command palette and shortcut help need consistent names, modifiers and permissions. Search English and Chinese words, show the matching shortcut for the host, prioritize recently executed commands, and avoid firing disabled actions or IME confirmation keystrokes. Persist command IDs only and keep recent file identifiers scoped to their vault or signed-in workspace. Existing preferences, editor bindings and draft protections should continue to work.

## Guarded navigation and verification

A pending save, an in-memory untitled note, an externally changed file and an editable drawing need different exit checks. Flush pending canvas changes before comparing state, including after network and disk reads. Keep the original in view if it changed during the read. Reject conflicting writes to a newly allocated local path. The Web create flow saves the previous note once, sends a create-only request, loads the new ID and then focuses the editor. Desktop cloud creation records the acknowledged revision. When local and cloud contents differ without a common revision, rename the local copy before syncing. A normal manifest repair still accepts a newer server revision when the local file matches its base.

Both builds, 104 unit tests, 52 desktop host tests, 56 Web host tests, 39 core Rust tests and 9 desktop Rust tests passed. Cases include a viewer, a disk write collision, a competing cloud creation, a manifest repair from A to B, duplicate names, failed and slow alias requests, automatic save with the command palette still open and a Mermaid edit followed by a switch. No migration. A large workspace can still require a full document snapshot for alias lookup. Search can continue by filename while it loads.

Local macOS testing used an isolated Tauri build. A Chinese alias opened Plans.md, preview changed only the second of two identical tasks, Cmd+N placed the caret in the editor, a Chinese search saved the new draft as Receipt107.md, and Down then Enter returned to Plans.md. Both files were checked on disk. In a separate live local Axum workspace, quick open from preview created Receipt107.md, took keyboard input, then survived a reload and lookup by a Chinese alias. The English search for save displayed its localized disabled reason after autosave.

[Desktop quick open](quick-desktop.png) · [Web quick open](quick-web.png) · [Desktop commands](commands-desktop.png) · [Web commands](commands-web.png)
