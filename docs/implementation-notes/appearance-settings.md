# Application settings and document zoom

| Area | Impact | Reason |
| --- | --- | --- |
| Desktop app | Yes | Sidebar, menu, keyboard and command palette open preferences. Tauri owns a single settings window. Offline, draft and single-file editing need local preferences. |
| Web app | Yes | Layout and Workspace expose the same controls in an in-app panel. Readers can change presentation without write permission. |
| Shared model/utilities | Yes | Validate device preferences, separate document overrides from defaults, share typography and zoom bounds. |
| Shared UI | Yes | Shared navigation, search, typography samples and zoom controls. Hosts supply account sections and open/close behavior. |
| Web service/API | No | No HTTP, auth, sync, publishing or database changes. Preferences stay on the device. |
| `packages/board-react` | No | Embedded boards have isolated CSS. App boards inherit the app font, with no public board API, behavior or data changes. |
| CLI/MCP | No | These settings are visual only. Existing desktop CLI management remains available. |
| In-app Help | Yes | Document discovery, scope and reset in the English and Chinese editor power tools articles. |
| Other docs | Yes | Update DESIGN.md for typography and scaling. No public API or publishing change. |
| Release/deployment | Yes | Rebuild desktop app and Web frontend. Distribution requires a desktop release and Web image. Track distribution and smoke tests in #114. |

## Acceptance

- From a vault or cloud workspace use the bottom gear. Preferences also work without an open document. Desktop single-file mode keeps account and sync out of the editor. Preserve profile, email, cloud workspace and CLI workflows in their hosts.
- Default Markdown editor and preview use the same proportional 16 px body face and 1.75 line height. The editor has a separate switch for the monospace face. Rendered inline code and code blocks use the chosen monospace face. Changes apply immediately to existing documents without changing their text.
- Interface, Markdown and PDF zoom each start at 100%. Discard the previous shared `jtype.ui.zoomLevel` once. Only settings edits persist in local storage, independent of document, vault, and server. Invalid values fall back to safe defaults. Storage failure leaves the session usable.
- Temporary zoom follows the active document only. Show the current value in settings and the status bar. Support individual reset and a reset of all zoom defaults without changing font choices. Switching documents, reloading or reopening clears temporary zoom.
- Verify both hosts from normal entry points, including persistence after reload, read-only behavior and sidebar recovery. Check native window reuse separately from browser tests.

## Implementation and migration

Both apps use `jtype.appearance.v1` in local storage. The reader removes the retired `jtype.ui.zoomLevel` key and validates the new fields independently. A document override stays in memory, so using the keyboard to enlarge a PDF cannot make another note open at 250%. Changing an unrelated setting retains the override. Resetting the relevant zoom or all three zooms clears it.

The desktop preferences webview renders only the settings panel. A storage event updates fonts, language and saved defaults. A BroadcastChannel carries the active temporary zoom, reset requests and single-file mode. Profile, cloud workspace and command-line pages stay in the same native window. Account actions use the existing main-window session. See [the desktop settings revision](one-settings-window.md). The Web panel keeps Profile and Email in the signed-in layout. On both hosts the avatar menu has separate Settings and Profile entries.

## Verification

- Both production frontends built with `npm run build`. The unit suite passed 82 tests. Desktop Chromium with Tauri fixtures passed 37 tests and Web Chromium with API fixtures passed 39. Seven focused Web tests also passed against the built frontend.
- The macOS arm64 local preview was built with a separate bundle identifier and no registered document associations. Tested the native shortcut, opening from the gear and percentage, single-window reuse, live zoom, restart persistence, reset and returning to the original document. The two Rust tests passed with `cargo test --manifest-path src-tauri/Cargo.toml --locked`.
- These images are from the desktop preferences webview fixture and the Web workspace tests. The desktop example shows single-file mode. Native window chrome is outside the webview.
- Local checks use a separate build and leave the existing installation intact. Native Windows and Linux behavior has not been exercised.

[Desktop appearance](appearance-desktop.png) · [Desktop editor](appearance-editor.png) · [Web appearance](appearance-web.png)


## Review follow-up

- Confirmation and prompt dialogs stack above settings. The disconnect test compares both layers and captures the [confirmation](appearance-confirmation.png).
- When cross-window communication is unavailable, keep settings in the main window. Account routes are hidden until the main window reports the active mode.
- Failed preference writes keep the normalized choices in memory for both windows and show a storage warning. No document data is included in these messages.
