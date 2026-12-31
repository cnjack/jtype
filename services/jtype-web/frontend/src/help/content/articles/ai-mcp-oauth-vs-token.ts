import type { ArticleMeta } from '../types'
import en from './ai-mcp-oauth-vs-token.en.md?raw'
import zh from './ai-mcp-oauth-vs-token.zh.md?raw'

const article: ArticleMeta = {
  id: 'oauth-vs-token',
  categoryId: 'ai-mcp',
  order: 3,
  updated: '2026-06-14',
  title: {
    ja: 'OAuth とスコープ付きトークン',
    ko: 'OAuth와 범위가 지정된 토큰',
    en: 'OAuth vs a scoped token',
    zh: 'OAuth 与受限令牌',
  },
  summary: {
    ja: '認証方式の選び方とトークンの発行、失効、権限の仕組みを説明します。',
    ko: '인증 방식의 차이와 권한 범위를 살펴보고 토큰을 발급하고 취소하는 방법을 알아봅니다.',
    en: 'When to let a client OAuth versus minting a scoped token, how to create and revoke one, and the security behind both.',
    zh: '何时让客户端走 OAuth、何时铸造受限令牌，如何创建与吊销，以及两者背后的安全机制。',
  },
  body: { en, zh },
}

export default article
