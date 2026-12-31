import type { ArticleMeta } from '../types'
import en from './sync-workspaces-push-pull-sync.en.md?raw'
import zh from './sync-workspaces-push-pull-sync.zh.md?raw'

const article: ArticleMeta = {
  id: 'push-pull-sync',
  categoryId: 'sync-workspaces',
  order: 2,
  updated: '2026-06-14',
  title: {
    ja: '双方向同期と競合の解決',
    ko: '양방향 동기화 및 충돌 해결',
    en: 'Push & pull sync and resolving conflicts',
    zh: '推送、拉取同步与冲突解决',
  },
  summary: {
    ja: 'プッシュとプル、バージョンの仕組み、同じノートを 2 か所で編集した場合の対処を説明します。',
    ko: '푸시와 풀, 버전의 의미와 두 곳에서 같은 노트를 편집했을 때 충돌을 해결하는 방법을 알아봅니다.',
    en: 'How two-way sync works, what versions and conflicts mean, and how to resolve a note that changed in two places — with local always the source of truth.',
    zh: '双向同步的工作原理、版本与冲突的含义，以及如何解决在两处都被改动的笔记——本地始终是唯一可信来源。',
  },
  body: { en, zh },
}

export default article
