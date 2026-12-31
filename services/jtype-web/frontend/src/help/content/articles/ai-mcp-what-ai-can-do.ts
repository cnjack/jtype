import type { ArticleMeta } from '../types'
import en from './ai-mcp-what-ai-can-do.en.md?raw'
import zh from './ai-mcp-what-ai-can-do.zh.md?raw'

const article: ArticleMeta = {
  id: 'what-ai-can-do',
  categoryId: 'ai-mcp',
  order: 2,
  updated: '2026-08-11',
  title: {
    ja: 'AI でできること',
    ko: 'AI로 할 수 있는 일',
    en: 'What your AI can do',
    zh: '你的 AI 能做什么',
  },
  summary: {
    ja: 'ノート用のツールと、カード、ラベル、添付、関連、ステータス、コメントなどを扱う 17 のボード用 MCP ツールを紹介します。',
    ko: '노트 도구와 카드, 레이블, 파일, 관계, 일괄 작업, 상태, 댓글을 다루는 보드별 MCP 도구 17개를 소개합니다.',
    en: 'Note tools and 17 board-scoped MCP tools for lifecycle, labels, files, relations, batch work, statuses, and comments.',
    zh: '笔记工具与 17 个单看板 MCP 工具，覆盖生命周期、标签、附件、关系、批量、状态与评论。',
  },
  body: { en, zh },
}

export default article
