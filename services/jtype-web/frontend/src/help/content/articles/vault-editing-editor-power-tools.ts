import type { ArticleMeta } from '../types'
import en from './vault-editing-editor-power-tools.en.md?raw'
import zh from './vault-editing-editor-power-tools.zh.md?raw'

const article: ArticleMeta = {
  id: 'editor-power-tools',
  categoryId: 'vault-editing',
  order: 4,
  updated: '2026-12-31',
  title: {
    ja: 'エディターの便利な機能',
    ko: '편집기 활용하기',
    en: 'Editor power tools: slash menu, find & replace, images, and rich preview',
    zh: '编辑器进阶：slash 菜单、查找替换、图片粘贴与富预览',
  },
  summary: {
    ja: '本文とコードのフォント、個別のズーム、スラッシュコマンド、検索と置換、画像、プレビューを紹介します。',
    ko: '본문과 코드 글꼴, 개별 확대 비율, 슬래시 명령, 찾기 및 바꾸기, 이미지와 미리보기를 살펴봅니다.',
    en: 'Text and code fonts, separate zoom defaults, the slash command menu, find & replace, pasting images from the clipboard, clickable outline, syntax-highlighted code, image lightbox, and live HTML preview blocks.',
    zh: '正文字体与等宽字体、界面与文档的独立缩放、slash 命令菜单、查找替换、剪贴板图片粘贴、可点击大纲、代码高亮、图片放大预览与 HTML 实时预览块。',
  },
  body: { en, zh },
}

export default article
