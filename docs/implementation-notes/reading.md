# Reading beside a note and focused writing · #109 #116

| Area | Decision | Design |
|---|---|---|
| Desktop | Yes | From a named note in a vault open a local Markdown file or PDF beside it. Single-file editing retains focus controls without vault tools. Tauri reference reads carry the vault root, resolve paths again on disk, and reject a symlink redirect outside it. Cover Markdown and PDF in native tests. |
| Web | Yes | The same controls in Documents. Restrict lookup to authorized workspace paths and IDs. A viewer can read but cannot edit through the reference. |
| Shared model | Yes | Bounded back/forward stacks and per-file cursor, page and scroll positions. Only paths and positions persist on this device. |
| Shared UI | Yes | Toolbar, searchable Headless UI picker, secondary reader and exit control. Keep the primary editor mounted for the same note. |
| Web service/API | No | Existing document reads and PDF downloads. No body persistence for reference tabs. |
| Board package | No | Only app shell placement, retain the board's existing fullscreen. |
| CLI/MCP | No | No headless action or new data contract. |
| In-app Help | Yes | English and Chinese guidance for navigation, recovery, focus and limitations. |
| Other docs | Yes | This design record, host test steps and screenshots. |
| Release | Yes | Versioned Web image and signed updater artifacts. No migration. |

## Acceptance

- #109. Open a PDF while writing, visit page 2, switch to another reference and return. Keep the active note editable without opening a second writer. Save the pair per primary note and restore it when reopening the same note after reload. Do not reopen a removed or inaccessible file. Keep regular split preview available after closing the reference. On a narrow screen allow switching between the two panes.
- #116. Enter focus from the toolbar, preserve the source selection and reading position, and exit via Escape or a visible button. Center long text, hide Markdown-specific UI for other types, retain the board's own fullscreen. Verify both zoom and narrow widths. An empty vault still starts at Home. Clearing local storage or rolling back only removes view preferences.

## Implementation and verification

Use the same picker and reading model on both platforms. Keep one writer, up to ten tabs, 24 steps per trail and 48 remembered locations per vault or account and cloud workspace. Each main note can carry a reference. Storage failures leave the current session usable. The secondary pane is a snapshot with a refresh button. Closing it discards its navigation trail. A renamed file may need to be selected again. These device preferences are separate from note saves and sync. No schema migration.

- Both frontends build with TypeScript and Vite. Run the unit suite, desktop browser harness with simulated Tauri IPC, Web harness with mocked HTTP, and the Tauri library tests separately. Use the release image against an isolated database for the separate release check.
- In a 1520 × 900 window, open a Markdown field guide. Pair a two-page PDF. Turn to page 2, type in the main note, switch references and return. Assert page 2 aligns within two CSS pixels. Select characters 480–495 at scroll position 520. Leave and return, then reload and reopen. Assert note, PDF and selection.
- At 580 × 720, show the reference and check that title, editing and find/replace actions for the hidden note are inaccessible. Return to the editor, raise Markdown zoom to 110% and exit focus by mouse. Also test Escape, long wrapped text at the end of the file, and a long preview at 1832 px after visiting a shorter document. Exercise a single file, board, PDF and Mermaid with the info panel previously open.
- Review found delayed rendering and stale links, focus reflow, cross-tab overwrites, hidden editing and publishing actions, incomplete PDF offsets, stale references and file redirection. Gate preview restoration on the destination content, clear old links on switches, retain the focus offset until user input, merge position writes, guard hidden actions, align short pages during layout, refresh on request and constrain Tauri reference reads. Two isolated reviewers checked the fixes to the high-priority issues.

| Screen | Desktop | Web |
|---|---|---|
| Beside | [Open](reading-desktop.png) | [Open](reading-web.png) |
| Focus | [Open](focus-desktop.png) | [Open](focus-web.png) |

120 unit, 64 desktop, 67 Web and 11 native library tests passed locally. Running both browser suites alongside development builds produced intermittent reload, connection and history timing failures. Rerunning desktop with two workers passed the full set. A release smoke test also reproduced a fast click on a previous note's link while the next preview was waiting. The final switch test checks that the previous content is already gone when the new editor value appears.
