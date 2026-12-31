import type { CaseMeta } from '../types'
import en from './personal-kb.en.md?raw'
import zh from './personal-kb.zh.md?raw'

const study: CaseMeta = {
  slug: 'personal-kb',
  order: 2,
  accent: '#0ea5a2',
  videoId: 'vault',
  vaultPath: 'examples/personal-kb-vault',
  title: {
    ja: 'ローカル中心の個人用ナレッジベース',
    ko: '로컬 우선 개인 지식 베이스',
    en: 'A personal knowledge base, fully local-first',
    zh: '完全本地优先的个人知识库',
  },
  tagline: {
    ja: 'メモを集めて考えをつなぎ、毎週振り返って Markdown のまとめを公開します。',
    ko: '메모를 모아 생각을 연결하고 매주 검토한 뒤 Markdown 요약을 게시합니다.',
    en: 'Capture from anywhere, link ideas as you go, review weekly, and publish a digest — all on plain Markdown you own.',
    zh: '随处捕捉、边写边链接、每周回顾，并按需发布周报——全部基于你自己掌握的纯 Markdown。',
  },
  persona: { ja: '知識労働者', ko: '지식 근로자', en: 'Knowledge worker', zh: '知识工作者' },
  body: { en, zh },
}

export default study
