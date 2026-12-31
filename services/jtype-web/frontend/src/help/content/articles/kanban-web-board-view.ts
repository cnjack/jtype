import type { ArticleMeta } from '../types'
import en from './kanban-web-board-view.en.md?raw'
import zh from './kanban-web-board-view.zh.md?raw'

const article: ArticleMeta = {
  id: 'web-board-view',
  categoryId: 'kanban',
  order: 2,
  updated: '2026-08-11',
  title: {
    ja: 'ウェブ版のボード',
    ko: '웹 보드 보기',
    en: 'The web board view',
    zh: '网页看板视图',
  },
  summary: {
    ja: '5 種類のビューを切り替え、個人設定を保ちながらカードを一括編集し、変更履歴を確認します。',
    ko: '다섯 가지 보기에서 개인 설정을 유지하면서 카드를 일괄 편집하고 변경 기록을 확인합니다.',
    en: 'Open one project through five views, preserve personal context, batch-edit Cards, and audit every field change.',
    zh: '用五种视图打开同一项目，保留个人上下文，批量编辑卡片并审计字段变更。',
  },
  body: { en, zh },
}

export default article
