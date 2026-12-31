# Writing tools and recovery · #117 #119 #112

| Area | Decision | Design |
|---|---|---|
| Desktop | Yes | Calendar in the vault and commands, history for named Markdown, selection actions in the editor. New Tauri create-only write rooted at the vault. Keep bounded local history per absolute file path in IndexedDB. |
| Web | Yes | Calendar, versions and selection actions in Documents. Existing workspace ACLs and version API, no local cache of version bodies. Read-only users may open existing dates, compare and copy. |
| Shared model | Yes | Local calendar dates, validated paths, board metadata, source ranges, diff, snapshot retention. |
| Shared UI | Yes | Headless UI dialogs with per-host storage and write callbacks. Use the same commands and editor actions. |
| Web service/API | No | Reuse createOnly, version listing and base hashes without merge for replacement. Existing versions preserve the previous content. |
| Board package | No | Create ordinary Markdown with the existing board ID, lane and title. No board API, schema or rendering changes. |
| CLI/MCP | No | Interactive text selection, calendar and comparison. |
| In-app Help | Yes | English and Chinese usage, storage limits, undo boundaries and troubleshooting. |
| Other docs | Yes | Record host acceptance and images in these notes. |
| Release | Yes | Desktop and Web release after review. No migration. Reverting leaves ordinary files and ignores local preferences. |

## Acceptance

- #117. Calendar opens today, previous or next day, including leap and month boundaries. Directory and template are local per vault and account. Opening an existing note never overwrites it. Readers cannot create one. A concurrent create must not replace another note.
- #119. Write A then B, reload and compare, copy A, restore only from a clean current B. B must remain retrievable. Fail closed if history storage, permissions or the base changed. Ordinary saves remain available when local history is full. Show empty and failed loads.
- #112. Select a paragraph, choose a standalone note or existing board, and confirm a destination. Save the target first. Link the saved source back to it only if the source is still current. Preserve the nearest heading for the return link. A partial failure leaves the source intact. Retrying identical content can reuse the saved target. One undo restores the source without destroying another file.

## Review and acceptance

本机独立测试工作区的 OrbitZ31.md，选中 Orbit 527，⌘⇧P → 转为看板卡片 → TeamZ31.board → PassageZ31。真实服务端读回 board=teamZ31、status=todo、返回链接 [[/OrbitZ31.md#Interview]]，原文为 [[/TeamZ31/PassageZ31.md|PassageZ31]]。双端 E2E 再验证未保存段落直接转卡片和撤销，保留目标文件。

本地时间 12 月 31 日进入每日笔记，点后一天，设目录 JournalZ31，模板 # {{date}} · 昨日 {{yesterday}}。读回 2027-01-01.md 与 # 2027-01-01 · 昨日 2026-12-31，只有 1 版。E2E 再覆盖 2024 闰日、同日重复打开、只读、同名首次同步处理。

对 OrbitZ31.md 打开版本历史，选首次版本，差异从第 3 行开始。点恢复后重开版本历史，显示时间顺序由新到旧共 3 版，原段落、链接版、原段落。API 独立读回正文和版本数。另测桌面重载后查到 A、复制、恢复、再查到 B，磁盘变更时拒绝恢复，撤权不再提供复制。

两轮独立会话发现并修正了跨目录链接、已有日记软链校验、失败恢复挤掉历史、同文档版本更新、目标改名、首推竞态、误认游标刷新为权限改变等风险。复审通过。两端生产构建、118 单测、60 桌面宿主、66 Web、10 原生 Rust 测试通过。桌面 UI 使用模拟 IPC，原生测试另跑。真实 Web 操作为本机 Axum 与隔离 MySQL。限制见帮助。

| | Desktop | Web |
|---|---|---|
| Calendar | [Open](calendar-desktop.png) | [Open](calendar-web.png) |
| Selection | [Open](selection-desktop.png) | [Open](selection-web.png) |
| History | [Open](history-desktop.png) | [Open](history-web.png) |
