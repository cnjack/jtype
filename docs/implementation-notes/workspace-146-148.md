# 文档导航、全文搜索和账户设置

## 需求和设计

- #146 文档标题与标签合并为一行。重名时显示相对路径，悬停查看完整路径。桌面 ⌘W 优先切换到右侧再左侧，关闭库内最后一个标签后回到库首页，再按一次才关闭窗口（#160）。草稿取消、写盘失败或权限失效时保留内容。设置窗口有焦点时只关设置。Web 点 ×，最后一个标签关闭后回到工作区，⌘W 留给浏览器。
- #147 在当前可读的 Markdown 中先筛选、按笔记计算 BM25、再截取结果。空格分词，所有词需出现在同一篇笔记，允许跨行。中英文和标点按字面匹配。词频使用不重叠命中数，长度按汉字和词估算，k1 = 1.2，b = 0.75，保留同分顺序和原文定位。双引号、精确模式及超过 32 个不同词的粘贴按连续文本搜索，搜索文字上限 4096。旧收藏沿用精确模式，新视图记住模式。参数参考 [Lucene BM25Similarity](https://lucene.apache.org/core/9_9_1/core/org/apache/lucene/search/similarities/BM25Similarity.html)。
- #148 应用内从头像菜单进入设置，保留系统菜单、快捷键和命令面板。沿用桌面独立设置窗口，Web 使用相同结构。服务器、登录与安全、个人资料分组。显示名和邮箱可编辑，登录名与公开地址固定。桌面通过浏览器进入安全页，核对账户并验证当前密码。改密保留发起会话，其余会话、API 令牌和待兑换代码失效，通知本进程实时连接重新认证。参考 [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)。

## 影响范围

| 影响面 | 文档导航 | 全文检索 | 设置和账户 |
|---|---|---|---|
| Desktop | Yes 原生快捷键、标签和草稿 | Yes 本地库、离线索引 | Yes 头像、独立窗口、浏览器授权 |
| Web | Yes 同一标签栏、浏览器保留系统快捷键 | Yes 当前可见笔记 | Yes 当前站点、资料和登录管理 |
| 共享模型 | Yes 邻项和历史 | Yes 分词、相关度、视图 | Yes 设置入口和文字 |
| 共享 UI | Yes 文档导航 | Yes 搜索面板 | Yes 设置布局和分区 |
| 服务/API | No 复用保存接口 | No 前端已加载的授权文档 | Yes 资料更新、口令变更、会话 |
| board-react | No 应用外壳 | No 仅笔记 | No 账户归宿主 |
| CLI/MCP | No 窗口交互 | No 限定全文搜索面板 | No 不提供凭据修改工具 |
| 应用帮助 | Yes 标签关闭 | Yes 查询和排序 | Yes 入口及账户 |
| 其他文档 | Yes 发布说明 | Yes 语义、测试 | Yes API 与说明 |
| 发布 | Yes 桌面和 Web | Yes 桌面和 Web | Yes 桌面及 Web 前后端 |

## 验收和交付

- 由三次隔离审查分别检查文档关闭、搜索兼容和账户边界。修复了草稿返回、旧文件重开、带引号的任务、长查询、切换账户、邮箱验证操作和实时连接撤销，复核均通过。
- macOS 在隔离库打开 City.md 和 guides/Trip.md，实按 ⌘W 回到 City，⌘, 打开设置，⌘W 关闭设置，再按关闭主窗口。搜索 transit 时高词频的 Trip 排在 City 之前。
- Web 使用本地 Axum、隔离 MySQL 和两个真实会话。验证关闭标签、重新打开后已关闭标签不回流、末项回首页，跨行 transit 计划、精确匹配、路径过滤，显示名与邮箱刷新回读、公开地址不变、拒绝错误旧密码、改密后旧密和另一会话失效、新密码登录成功。没有使用生产账户。
- 两端构建、四语目录、一共 124 项前端单测、82 项桌面 Playwright、79 项 Web Playwright、13 项桌面 Rust、348 项 Web Rust 通过。测试覆盖可见入口、只读、冲突、过期和重试。
- 无数据库迁移。更新中英文帮助、API 和架构说明。标签及模式在本机按库隔离，搜索沿用现有数据，不上传新索引。先部署 Web，再验证桌面更新清单与安装包。服务可回滚至前一镜像摘要，已撤销的会话保持撤销。

## 本地验收截图

| 场景 | 桌面 | Web |
|---|---|---|
| 文档标签 | ![桌面](workspace-desktop-tabs.png) | ![Web](workspace-web-tabs.png) |
| 相关度搜索 | ![桌面](workspace-desktop-search.png) | ![Web](workspace-web-search.png) |
| 账户设置 | ![桌面](workspace-desktop-profile.png) | ![Web](workspace-web-profile.png) |
