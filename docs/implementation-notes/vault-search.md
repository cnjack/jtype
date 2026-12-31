# Vault search and saved views · #108 #111 #113

| Area | Decision | Design |
|---|---|---|
| Desktop | Yes | Search from the vault sidebar or Cmd/Ctrl+Shift+F. Read Markdown through collectSyncDocuments and use the live editor buffer for unsaved text. Preserve single-file find. |
| Web | Yes | Same controls in the authorized workspace. Use the existing document snapshot and the active list, including viewer access. Clear results on workspace, session or permission change. |
| Shared model | Yes | A literal line search with path, YAML and inline tag, open-task, heading and scalar property filters. Keep location offsets in normalized text and verify the match before selecting. Store query definitions and view preferences by scope on this device. |
| Shared UI | Yes | Result panel beside the document. Preserve scroll and the query while moving between notes. Offer a table and cards in a read-only view of matching files. |
| Web service/API | No | No new persistence contract. Use the same workspace-scoped snapshot as alias lookup. Do not store the downloaded note bodies in browser storage. |
| Board package | No | These projections refer to ordinary Markdown files and live in the app shell. They neither create Kanban cards nor change the package or its filters. |
| CLI/MCP | No | Personal navigation, no change to headless tools. |
| In-app Help | Yes | Update both maintained languages with syntax, examples, limitations and storage scope. |
| Other docs | Yes | Implementation notes and test images. |
| Release | Yes | Signed desktop release and versioned Web image. Verify actual tagged artifacts and compare revisions. |

## Acceptance

- #108. Search for 雨燕回声 in three notes. Show the surrounding line, file and location. Select each result and verify the actual text selection after navigation. Narrow by path, tag or open task. Cmd/Ctrl+F still searches the current file. Retain the list on navigation. Reject stale locations, including failed saves. Keep search results local to the current scope. Large data sets must not require a DOM node for every hit.
- #111. Save a query by name, including a heading reference. Open it after a reload and after adding a matching note. Reload from the authorized source when a bookmark is used. Removing a bookmark cannot modify a note. A storage failure must leave the search usable.
- #113. Provide an existing-notes view near new-board creation. Display a read-only projection by folder, tags and properties, with a count and a choice of table and cards. Switching between saved views must preserve each definition. New matching notes appear on refresh. Verify no writes to existing documents, including for a viewer.

Missing access or an unavailable snapshot clears previous search results and allows retry. No migrations. Rolling back a client leaves the private view definitions unused and the Markdown files untouched.

## Verification

The desktop test opens a vault and reloads its local preference state. The web tests use the actual workspace route with mocked HTTP, including viewer-only reads, an added ID, a missing workspace and a 401 before leaving a dirty draft. Both clients verify selected source text and round-trip a saved query. A separate local Axum session used three Markdown files and a real database. One search returned all three, a property filter returned one, and the saved card layout and heading both reopened.

[Desktop](search-desktop.png) · [Web](search-web.png)

For very large libraries the initial snapshot and subsequent searches still consume memory proportional to the source. The client yields between notes and limits mounted results to 80 per batch. A single large Markdown file can still take time to parse. The UI uses a display-oriented table with up to four scalar metadata columns. Saved definitions use local storage. No remote preference sync or automatic board conversion.
