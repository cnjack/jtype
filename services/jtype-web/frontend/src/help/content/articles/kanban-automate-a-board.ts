import type { ArticleMeta } from '../types'
import en from './kanban-automate-a-board.en.md?raw'
import zh from './kanban-automate-a-board.zh.md?raw'

const article: ArticleMeta = {
  id: 'automate-a-board',
  categoryId: 'kanban',
  order: 4,
  updated: '2026-07-15',
  title: {
    ja: 'プッシュ、プル、ライブイベントでボードを自動化する',
    ko: '푸시, 풀, 실시간 이벤트로 보드 자동화하기',
    en: 'Automate a board with push, pull, or live events',
    zh: '用推送、拉取或实时事件自动化看板',
  },
  summary: {
    ja: 'イベントの配信方式を選び、シーケンス番号から処理を再開して取りこぼしを防ぎます。',
    ko: '이벤트 전달 방식을 선택하고 순서 번호로 수신을 재개해 이벤트 누락을 방지합니다.',
    en: 'Choose the right event delivery mode, resume a pull automation with a sequence cursor, and avoid losing or double-processing card changes.',
    zh: '选择合适的事件传递方式，用 sequence 游标续拉自动化，并避免遗漏或重复处理卡片变更。',
  },
  body: { en, zh },
}

export default article
