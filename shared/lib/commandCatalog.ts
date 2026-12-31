import { t } from "@lingui/core/macro";
import { shortcutLabel } from "./appearance";

function definitions() {
  return {
    "view.daily": { title: t`Daily note`, aliases: ["日记", "每日笔记", "today", "daily note"] },
    "view.history": { title: t`Version history`, aliases: ["历史版本", "版本历史", "restore", "history"] },
    "editor.extract": { title: t`Extract to note`, aliases: ["转为笔记", "extract to note"] },
    "editor.card": { title: t`Extract to board card`, aliases: ["转为看板卡片", "extract to board card"] },
    "file.open": { title: t`Open Markdown file`, aliases: ["Open Markdown file", "打开文件", "open"] },
    "workspace.open": { title: t`Open vault folder`, aliases: ["Open vault folder", "打开库", "folder", "vault"] },
    "file.save": { title: t`Save current file`, aliases: ["Save current file", "保存当前文件", "write", "save", "保存"] },
    "file.newDraft": { title: t`New untitled document`, aliases: ["New untitled document", "新建无标题文档", "new", "untitled", "新建"] },
    "file.new": { title: t`Create new document`, aliases: ["Create new document", "新建文档", "create", "new", "新建"] },
    "file.rename": { title: t`Rename current entry`, aliases: ["Rename current entry", "重命名"] },
    "file.undoRename": { title: t`Undo rename`, aliases: ["Undo rename", "撤销重命名"] },
    "file.delete": { title: t`Delete current entry`, aliases: ["Delete current entry", "删除"] },
    "file.favorite": { title: t`Toggle favorite`, aliases: ["Toggle favorite", "收藏", "star"] },
    "publish.export": { title: t`Export static site`, aliases: ["Export static site", "导出", "build"] },
    "publish.check": { title: t`Run publish checks`, aliases: ["Run publish checks", "发布检查", "validate"] },
    "sync.workspace": { title: t`Sync vault to cloud workspace`, aliases: ["Sync vault to cloud workspace", "同步", "upload", "site"] },
    "sync.verify": { title: t`Verify and repair cloud sync`, aliases: ["Verify and repair cloud sync", "修复同步", "reconcile", "repair", "verify"] },
    "ai.index": { title: t`Build AI index`, aliases: ["Build AI index", "索引", "context"] },
    "view.settings": { title: t`Open settings`, aliases: ["Open settings", "设置", "settings", "preferences", "appearance", "font", "zoom", "字体", "缩放", "外观"] },
    "view.commandPalette": { title: t`Open command palette`, aliases: ["Open command palette", "命令面板"] },
    "view.searchNotes": { title: t`Search notes`, aliases: ["Search notes", "全文搜索", "全文检索", "search vault"] },
    "view.quickSwitcher": { title: t`Open quick switcher`, aliases: ["Open quick switcher", "快速打开", "快速切换", "quick open"] },
    "view.beside": { title: t`Open beside`, aliases: ["Open beside", "在旁边打开", "并排"] },
    "view.focus": { title: t`Toggle focus mode`, aliases: ["Toggle focus mode", "专注"] },
    "view.info": { title: t`Toggle document info`, aliases: ["Toggle document info", "文档信息"] },
    "view.split": { title: t`Toggle edit and preview`, aliases: ["Toggle edit and preview", "分栏", "split", "preview"] },
    "view.preview": { title: t`Toggle preview mode`, aliases: ["Toggle preview mode", "预览", "rendered"] },
    "view.find": { title: t`Find in document`, aliases: ["Find in document", "查找", "search", "find"] },
    "editor.bold": { title: t`Bold selection`, aliases: ["Bold selection", "加粗"] },
    "editor.italic": { title: t`Italic selection`, aliases: ["Italic selection", "斜体"] },
    "editor.link": { title: t`Insert link`, aliases: ["Insert link", "插入链接"] },
    "editor.code": { title: t`Inline code`, aliases: ["Inline code", "行内代码"] },
    "insert.table": { title: t`Insert or format table`, aliases: ["Insert or format table", "表格", "table"] },
    "insert.math": { title: t`Insert formula block`, aliases: ["Insert formula block", "公式", "latex", "katex", "equation"] },
    "insert.mermaid": { title: t`Insert Mermaid diagram`, aliases: ["Insert Mermaid diagram", "流程图", "diagram", "flowchart"] },
    "insert.task": { title: t`Insert task list`, aliases: ["Insert task list", "任务"] },
  };
}

export type CommandId = keyof ReturnType<typeof definitions>;

const keys: Partial<Record<CommandId, string>> = {
  "file.save": "Mod+S",
  "file.newDraft": "Mod+N",
  "file.rename": "F2",
  "view.settings": "Mod+,",
  "view.commandPalette": "Mod+Shift+P",
  "view.quickSwitcher": "Mod+O",
  "view.searchNotes": "Mod+Shift+F",
  "view.split": "Mod+4",
  "view.preview": "Mod+R",
  "view.find": "Mod+F",
  "editor.bold": "Mod+B",
  "editor.italic": "Mod+I",
  "editor.link": "Mod+K",
  "insert.table": "Mod+Shift+T",
  "file.new": "Mod+N"
};

export const desktopKeys = (Object.keys(keys) as CommandId[]).filter(id => id !== "file.new");
export const webKeys: CommandId[] = [
  "view.settings", "view.commandPalette", "view.quickSwitcher", "view.searchNotes", "file.new", "file.save",
  "editor.bold", "editor.italic", "editor.link", "insert.table",
];

export function commandCatalog() {
  const defs = definitions();
  const entry = (id: CommandId) => ({
    ...defs[id], id, shortcut: shortcutLabel(keys[id] ?? "", navigator.platform),
  });
  return Object.fromEntries((Object.keys(defs) as CommandId[]).map(id => [id, entry(id)])) as Record<CommandId, ReturnType<typeof entry>>;
}

export function shortcutRows(ids: CommandId[]) {
  const defs = definitions();
  return ids.filter(id => keys[id]).map(id => ({ label: defs[id].title, keys: keys[id]!, aliases: defs[id].aliases }));
}

export function shortcutCommand(event: KeyboardEvent, ids: CommandId[]) {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey ||
      document.querySelector('[role="dialog"]')) return;
  const key = (event.ctrlKey || event.metaKey ? "Mod+" : "") + (event.shiftKey ? "Shift+" : "") + event.key.toUpperCase();
  return ids.find(id => keys[id] === key);
}
