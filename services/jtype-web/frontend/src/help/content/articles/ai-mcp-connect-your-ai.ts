import type { ArticleMeta } from '../types'
import en from './ai-mcp-connect-your-ai.en.md?raw'
import zh from './ai-mcp-connect-your-ai.zh.md?raw'

const article: ArticleMeta = {
  id: 'connect-your-ai',
  categoryId: 'ai-mcp',
  order: 1,
  updated: '2026-07-23',
  title: {
    ja: 'AI を JType に接続する',
    ko: 'AI를 JType에 연결하기',
    en: 'Connect your AI to JType',
    zh: '把你的 AI 连接到 JType',
  },
  summary: {
    ja: 'ノート用の接続先を使う方法と、サーバー側でボードを 1 つに限定した MCP 接続を作る方法を紹介します。',
    ko: '노트용 엔드포인트에 연결하거나 서버에서 한 보드로 범위를 제한하는 MCP 연결을 만드세요.',
    en: 'Connect clients to the notes endpoint or generate a server-enforced, one-board MCP connection.',
    zh: '连接笔记 endpoint，或生成服务端强制隔离到单个看板的 MCP 连接。',
  },
  body: { en, zh },
}

export default article
