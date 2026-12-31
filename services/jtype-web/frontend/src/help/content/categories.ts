// The top-of-page category landings (the tabs across the help center).
// `icon` is a heroicon name resolved by `../components/icons.ts`.

import type { CategoryMeta } from './types'

export const categories: CategoryMeta[] = [
  {
    id: 'getting-started',
    icon: 'RocketLaunch',
    accent: '#008884',
    order: 1,
    videoId: 'intro',
    title: { en: 'Getting started', ja: 'はじめに', ko: '시작하기', zh: '快速上手' },
    summary: {
      ja: 'JType のインストールから最初の保管庫の作成まで、ローカル優先の流れを学びます。',
      ko: 'JType을 설치하고 첫 보관함을 열어 로컬 우선 작업 흐름을 익힙니다.',
      en: 'Install JType, open your first vault, and learn the local-first flow end to end.',
      zh: '安装 JType、打开第一个仓库，完整了解“本地优先”的工作流。',
    },
  },
  {
    id: 'vault-editing',
    icon: 'FolderOpen',
    accent: '#0ea5a2',
    order: 2,
    videoId: 'vault',
    title: { en: 'Vault & editing', ja: '保管庫と編集', ko: '보관함 및 편집', zh: '仓库与编辑' },
    summary: {
      ja: '保管庫、Markdown、フロントマター、プレビュー、分割表示、クイックオープン、リンク。',
      ko: '보관함, Markdown, 프런트매터, 미리보기, 분할 보기, 빠른 열기 및 링크를 알아봅니다.',
      en: 'How vaults work, writing Markdown, frontmatter, preview/split, quick open, and links.',
      zh: '仓库的工作方式、编写 Markdown、frontmatter、预览/分屏、快速打开与链接。',
    },
  },
  {
    id: 'sync-workspaces',
    icon: 'CloudArrowUp',
    accent: '#0891b2',
    order: 3,
    videoId: 'sync',
    title: { en: 'Sync & workspaces', ja: '同期とワークスペース', ko: '동기화 및 작업 공간', zh: '同步与工作区' },
    summary: {
      ja: 'クラウドワークスペースへの連携、同期、競合の解決、メンバーと役割。',
      ko: '클라우드 작업 공간에 연결하는 방법, 동기화, 충돌 해결, 멤버와 역할을 다룹니다.',
      en: 'Cloud workspaces, binding a vault, push/pull, resolving conflicts, members and roles.',
      zh: '云端工作区、绑定仓库、推送/拉取、冲突解决，以及成员与角色。',
    },
  },
  {
    id: 'kanban',
    icon: 'ViewColumns',
    accent: '#f59e0b',
    order: 4,
    videoId: 'kanban',
    title: { en: 'Kanban', ja: 'カンバン', ko: '칸반', zh: '看板' },
    summary: {
      ja: '列、カード、優先度、ウェブ版の表示、イベントを使った自動化。',
      ko: '열, 카드, 우선순위, 웹 보기, 이벤트 기반 자동화를 살펴봅니다.',
      en: 'Turn a workspace into boards: columns, cards, priorities, the web view, and event-driven automation.',
      zh: '把工作区变成看板：列、卡片、优先级、网页视图，以及事件驱动的自动化。',
    },
  },
  {
    id: 'publishing',
    icon: 'GlobeAlt',
    accent: '#10b981',
    order: 5,
    videoId: 'publish',
    title: { en: 'Publishing', ja: '公開', ko: '게시', zh: '发布' },
    summary: {
      ja: '選んだノートを /u/:username で読み取り専用サイトとして公開し、独自ドメインを設定します。',
      ko: '선택한 노트를 /u/:username에 읽기 전용 사이트로 게시하고 맞춤 도메인을 설정합니다.',
      en: 'Publish selected notes to a clean read-only site at /u/:username, with custom domains.',
      zh: '将选定的笔记发布为 /u/:username 上简洁的只读站点，并支持自定义域名。',
    },
  },
  {
    id: 'ai-mcp',
    icon: 'Sparkles',
    accent: '#6366f1',
    order: 6,
    videoId: 'ai',
    title: { en: 'AI & MCP', ja: 'AI と MCP', ko: 'AI 및 MCP', zh: 'AI 与 MCP' },
    summary: {
      ja: 'Claude、Cursor などの MCP クライアントでノートやボードを読み書きします。',
      ko: 'Claude, Cursor 등의 MCP 클라이언트로 노트와 보드를 읽고 수정합니다.',
      en: 'Connect Claude, Cursor, or any MCP client to read and update your notes and boards.',
      zh: '把 Claude、Cursor 或任意 MCP 客户端接入，读取并更新你的笔记与看板。',
    },
  },
  {
    id: 'cli',
    icon: 'CommandLine',
    accent: '#334155',
    order: 7,
    videoId: 'cli',
    title: { en: 'Command line', ja: 'コマンドライン', ko: '명령줄', zh: '命令行' },
    summary: {
      ja: 'jtype CLI からログインし、現在のフォルダーでノートの作成、連携、同期を行います。',
      ko: 'jtype CLI로 로그인하고 현재 폴더에서 노트를 작성하고 연결한 후 동기화합니다.',
      en: 'The jtype CLI: log in, capture notes over your current folder, bind, and sync.',
      zh: 'jtype 命令行：登录、在当前目录捕获笔记、绑定与同步。',
    },
  },
]

export function getCategory(id: string | undefined): CategoryMeta | undefined {
  return categories.find((c) => c.id === id)
}

export const categoriesByOrder = [...categories].sort((a, b) => a.order - b.order)
