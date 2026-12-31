import type { ArticleMeta } from '../types'
import en from './cli-notes-bind-sync.en.md?raw'
import zh from './cli-notes-bind-sync.zh.md?raw'

const article: ArticleMeta = {
  id: 'notes-bind-sync',
  categoryId: 'cli',
  order: 2,
  updated: '2026-06-14',
  title: {
    ja: 'CLI からのノート操作、連携、同期',
    ko: 'CLI에서 노트 작성, 연결 및 동기화',
    en: 'Notes, bind & sync from the CLI',
    zh: '在命令行中记录、绑定与同步笔记',
  },
  summary: {
    ja: 'ローカルのファイルを読み書きし、標準入力からメモを保存してワークスペースと同期します。',
    ko: '로컬 노트 파일을 읽고 쓰며 표준 입력을 저장하고 작업 공간과 연결해 동기화합니다.',
    en: 'Read and write your vault files with local-first note commands, capture from the terminal via stdin, then bind to a workspace and sync to the cloud.',
    zh: '用本地优先的笔记命令读写仓库文件，通过 stdin 从终端随手捕捉，再绑定到工作区并同步到云端。',
  },
  body: { en, zh },
}

export default article
