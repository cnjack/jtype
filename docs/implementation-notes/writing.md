# Writing preferences and task editing · #120 and #110

| Area | Decision | Reason |
|---|---|---|
| Desktop app | Yes | Use the existing Settings window, textarea, local guarded save and bound-vault roles. Test both standalone and vault paths. |
| Web app | Yes | Use the same Settings panel and Markdown tools, scoped offline queue and editable documents. A viewer can customize fonts but cannot toggle tasks. |
| Shared model/utilities | Yes | Validate ordered names on read, compose safe CSS fallback lists, derive task offsets and list edits from the source. |
| Shared UI | Yes | Shared font picker and interactive preview behavior. Platform hosts own editor and persistence state. |
| Web service/API | No | Existing note saves handle these ordinary Markdown edits. No device font data leaves the app. |
| Board package | No | Changes apply to the app settings and the full Markdown editor, outside the embeddable board surface. |
| CLI/MCP | No | Markdown remains standard. Device appearance and keyboard interaction are local. |
| In-app Help | Yes | Document font priority, device scope, list keys, undo and read-only behavior in Chinese and English. |
| Other docs | Yes | This record and acceptance images. No API or schema changes. |
| Release/deployment | Yes | Publish desktop installers and Web image together and repeat the flows on the release. |

## #120 · Font fallback

Keep each existing preset as the final fallback. Start with no overrides. Offer a searchable list and allow a manually typed family without asking for device enumeration. Reorder, remove and preview Chinese, English and code before applying. Cancel discards the temporary list. Validate on load, tolerate missing fonts, retain the previous appearance storage key and reset one role independently. Verify custom order after reload without affecting any of the three zoom values. Do not load remote fonts.

## #110 · Markdown task editing

A user should be able to tick the second of two identical tasks in split or reading mode. Use the source marker offset rather than task text. Restrict editable controls to app previews generated from the same current document and revision. Ignore YAML, fenced examples and embedded HTML. On permission loss, stale preview or a non-task target, leave the source alone. Public renderers and viewers stay read-only. Support keyboard continuation and exit, indentation, and safe undo. Preserve selection, line endings and save through the existing document pipeline. Test both writable hosts, view-only, repeated text, code examples, nested tasks, reload and undo.

### Acceptance record

- Desktop and Web builds, 102 unit tests, 47 desktop host cases and 51 Web host cases passed. The font flow tests search, manual family names, missing fallback, draft dismissal, move, removal, persistence, reset, separate desktop window Escape and a viewer. The task flow covers a delayed disk write followed by undo and immediate note switch, repeated labels, protected metadata and code, ordered lists, CRLF, disabled viewer inputs, save and reopen.
- Manual Web session on a local service and MySQL. Added Noto Sans by exact name, moved PingFang SC to the top, applied, reloaded and confirmed PingFang SC → Noto Sans. Created two identical tasks and a literal example. Toggled the second, undid, toggled again and reloaded. Both the page and an independent API read showed only the second changed.
- Reviews fixed simultaneous Escape on the desktop window, incorrect selection of a longer font name, duplicate entries, stale saves across navigation, frontmatter detection, indentation after fenced code and CRLF preservation. The Web download prompt had covered a floating Undo control, so Undo now sits in the toolbar.
- Existing appearance preferences default to empty override lists. Downgrade keeps ordinary Markdown intact and older clients ignore custom family lists. Apply the saved preset again if a font looks wrong.

![Desktop font order](font-order-desktop.png)
![Web font order](font-order-web.png)
![Desktop task toggle](task-toggle-desktop.png)
![Web task toggle](task-toggle-web.png)
