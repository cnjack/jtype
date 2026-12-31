import type { ArticleMeta } from '../types'
import en from './sync-workspaces-members-and-roles.en.md?raw'
import zh from './sync-workspaces-members-and-roles.zh.md?raw'

const article: ArticleMeta = {
  id: 'members-and-roles',
  categoryId: 'sync-workspaces',
  order: 3,
  updated: '2026-06-14',
  title: {
    ja: 'メンバー、役割、共有範囲',
    ko: '멤버, 역할 및 공유 범위',
    en: 'Members, roles & sharing scope',
    zh: '成员、角色与共享范围',
  },
  summary: {
    ja: 'メンバーの招待方法、役割ごとの権限、共有範囲とストレージを確認します。',
    ko: '멤버 초대 방법, 역할별 권한, 공유 범위 및 저장 공간을 알아봅니다.',
    en: 'Invite people to a workspace, understand the owner / admin / member roles, what each can do, and how sharing and storage are scoped to one workspace.',
    zh: '邀请成员加入工作区，理解所有者 / 管理员 / 成员角色及各自权限，以及共享和存储如何限定在单个工作区内。',
  },
  body: { en, zh },
}

export default article
