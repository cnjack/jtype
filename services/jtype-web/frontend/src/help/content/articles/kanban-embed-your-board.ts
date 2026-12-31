import type { ArticleMeta } from '../types'
import en from './kanban-embed-your-board.en.md?raw'
import zh from './kanban-embed-your-board.zh.md?raw'

const article: ArticleMeta = {
  id: 'embed-your-board',
  categoryId: 'kanban',
  order: 3,
  updated: '2026-08-11',
  title: {
    ja: 'アプリにボードを埋め込む',
    ko: '앱에 보드 삽입하기',
    en: 'Embed a board in your own app',
    zh: '把看板嵌入你自己的应用',
  },
  summary: {
    ja: '5 種類の表示、個人用フィルター、カードの詳細、REST とクライアントの認証方法を紹介します。',
    ko: '다섯 가지 보기, 개인 작업 필터, 카드 세부 정보, REST 및 클라이언트 인증을 다룹니다.',
    en: 'Embed all five Board projections, personal work scopes, Card detail, and safe REST/client authentication.',
    zh: '嵌入五种看板投影、个人工作范围与卡片详情，并正确配置安全的 REST/client 认证。',
  },
  body: { en, zh },
}

export default article
