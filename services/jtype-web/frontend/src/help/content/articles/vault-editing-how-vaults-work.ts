import type { ArticleMeta } from '../types'
import en from './vault-editing-how-vaults-work.en.md?raw'
import zh from './vault-editing-how-vaults-work.zh.md?raw'

const article: ArticleMeta = {
  id: 'how-vaults-work',
  categoryId: 'vault-editing',
  order: 1,
  updated: '2026-06-14',
  title: {
    ja: '保管庫の仕組み',
    ko: '보관함 작동 방식',
    en: 'How vaults work',
    zh: '仓库是如何工作的',
  },
  summary: {
    ja: 'Markdown ファイルとサブフォルダーの保存場所、JType が管理する設定について説明します。',
    ko: 'Markdown 파일과 하위 폴더가 저장되는 위치와 JType이 관리하는 설정을 알아봅니다.',
    en: 'A vault is a normal folder of Markdown files you fully own — subfolders and all. JType never locks it, and keeps its own state in a small .jtype folder.',
    zh: '仓库就是一个由你完全掌控的普通 Markdown 文件夹——连子文件夹也一并归你。JType 绝不锁定它，只把自身状态存放在一个小小的 .jtype 文件夹里。',
  },
  body: { en, zh },
}

export default article
