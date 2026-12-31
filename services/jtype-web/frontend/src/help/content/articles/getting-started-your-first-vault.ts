import type { ArticleMeta } from '../types'
import en from './getting-started-your-first-vault.en.md?raw'
import zh from './getting-started-your-first-vault.zh.md?raw'

const article: ArticleMeta = {
  id: 'your-first-vault',
  categoryId: 'getting-started',
  order: 2,
  updated: '2026-06-14',
  title: {
    ja: '初めての保管庫を開く',
    ko: '첫 보관함 열기',
    en: 'Open your first vault',
    zh: '打开第一个仓库',
  },
  summary: {
    ja: '保管庫を開いて最初の .md ファイルを作成し、編集、分割、プレビューを切り替えます。',
    ko: '보관함에서 첫 .md 파일을 만들고 작성, 분할, 미리보기 모드를 전환합니다.',
    en: 'Create or open a vault, write your first note, and switch between write, split, and preview — all backed by plain .md files on disk.',
    zh: '创建或打开仓库、写下第一条笔记，并在写作、分栏与预览之间切换——一切都由磁盘上的纯 .md 文件支撑。',
  },
  body: { en, zh },
}

export default article
