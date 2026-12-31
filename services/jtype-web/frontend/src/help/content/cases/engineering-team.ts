import type { CaseMeta } from '../types'
import en from './engineering-team.en.md?raw'
import zh from './engineering-team.zh.md?raw'

const study: CaseMeta = {
  slug: 'engineering-team',
  order: 1,
  accent: '#6366f1',
  videoId: 'kanban',
  vaultPath: 'examples/eng-team-vault',
  title: {
    ja: '開発チームのノート、リリース用ボード、AI を 1 か所に',
    ko: '개발 팀의 노트, 출시 보드, AI를 한곳에서 관리하기',
    en: 'One workspace for an engineering team — notes, a Launch board, and an AI that triages it',
    zh: '工程团队的同一个工作区——笔记、Launch 看板，以及帮你梳理任务的 AI',
  },
  tagline: {
    ja: '6 人の開発者が週次ノートとリリース準備を共有し、AI でタスクを整理する事例です。',
    ko: '개발자 6명이 주간 노트와 출시 준비 상황을 공유하고 AI로 작업을 분류하는 사례입니다.',
    en: 'Six engineers keep their weekly notes and launch board in a single JType workspace, and let an AI assistant draft summaries and cards over MCP.',
    zh: '六名工程师把周会笔记和发布看板放进同一个 JType 工作区，并让 AI 助手通过 MCP 起草纪要、创建卡片。',
  },
  persona: { ja: '開発チーム', ko: '개발 팀', en: 'Engineering team', zh: '工程团队' },
  body: { en, zh },
}

export default study
