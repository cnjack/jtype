The JType editor is a plain-Markdown editor on purpose — what you type is what lands in the `.md` file. Around that core, a set of power tools removes the friction of everyday writing. This page covers the slash menu, find & replace, image pasting, the clickable outline, and what the preview can render.

## Fonts and zoom

Open your avatar menu and choose **Settings** or press **⌘,** on Mac or **Ctrl+,** on Windows and Linux. You can also search for **Open settings** in the command palette (**⌘/Ctrl+Shift+P**). The desktop app opens a separate settings window. The web app opens the same controls in the current tab.

- In **Appearance → Fonts**, choose the interface, text and monospace fonts. The editor and preview both start with 16 px text in the interface font. Code uses the monospace font.
- In **Editor**, adjust the line height (default 1.75) or turn on **Use monospace in the editor**. The preview keeps the text font.
- In **Appearance → Zoom**, set independent defaults for the interface, Markdown and PDF. Each starts at **100%**. Click **Reset all to 100%** to restore the three defaults and clear the current override without changing fonts.
- With a document open, click the percentage in the status bar to see the current zoom and the saved default. **⌘/Ctrl +** and **⌘/Ctrl −** temporarily change this document's size. **⌘/Ctrl 0** returns it to 100%. Switching documents or reloading restores the saved default. If the percentage is hidden, turn on **Interface → Show current zoom**.

Changes apply immediately, including in a read-only cloud workspace. Preferences stay in the current desktop app or browser profile. They do not change the file or sync to other devices. On upgrade, the old combined zoom resets once to 100%.

## Autosave and recovery

Named Markdown documents save after about 1.5 seconds of inactivity. Switching notes triggers an immediate save attempt. You can also press **⌘/Ctrl+S**. Untitled drafts still need a save location.

- If a write fails, keep the window open and retry. When you reopen a note, JType checks for a local draft. If the saved note changed, check the first difference. Choose **Copy draft** and wait for **Copied**. If copying fails, copy the selected text manually or retry. Confirm discard only after keeping what you need. Choose **Keep draft** to return to the note without deleting the recovery copy. When you reopen the note, kept or previously recovered text requires review before reuse. If several windows left unsaved versions, review each one separately. If the account changes, copy any unsaved text before reloading.
- On desktop, compare the first differing line and copy either full version. **Save a copy and reload** keeps your edits in a new file and the external version in the original. Save a copy for read-only or hard-linked files.
- On the Web, edits to an open note can be queued in this browser and retried after reconnection. Reloading the workspace needs a connection. Keep site data until sync completes. Switching accounts pauses saving. Sync legacy offline changes before upgrading because older queued edits lack an account identifier.

## Edit document properties

In Document info, edit a simple field such as title. The inspector keeps the rest of the header and body intact. Edit lists, nested values, and multiline blocks directly in Markdown. With an invalid YAML header, correct the source before using these fields. Viewers can inspect properties without changing them.

## The slash menu

Type `/` at the **start of a line** and a small insert menu opens at the caret. Keep typing to filter (`/tab` finds *Table*), navigate with ↑/↓, and press Enter to insert. Escape closes it.

Available blocks: headings 1–3, bullet / numbered / task lists, quote, code block, table, math block, Mermaid diagram, board embed, and divider. The slash trigger is line-start-only, so URLs and file paths mid-line never pop the menu.

## Find & replace

- **Cmd/Ctrl+F** opens find. Matches are counted and stepped with Enter / Shift+Enter (or Cmd+G / Cmd+Shift+G).
- **Cmd/Ctrl+Alt+F** opens the replace row directly, or click the chevron next to the search field.
- **Aa** toggles case-sensitive matching.
- **Replace** rewrites the current match; **All** rewrites every match in one step. Both go through the normal editing pipeline, so undo (Cmd+Z) works as usual.

Replace is available in write mode. In preview or split mode, find highlights the rendered text instead — matches there don't map 1:1 onto Markdown source, so replacing from those surfaces is disabled by design.

## Paste images from the clipboard

Copy a screenshot or an image and paste it straight into the editor (desktop app). JType saves the file under an `assets/` folder next to your document and inserts the link at the caret:

```markdown
![pasted-20260716-101530-x4f2.png](assets/pasted-20260716-101530-x4f2.png)
```

The preview resolves vault-relative image paths automatically, and if the vault is bound to a cloud workspace, the image syncs like any other asset. On the web editor, pasting an image uploads it to the workspace asset store and inserts the link the same way.

## Clickable outline

The Document Info panel's **Outline** lists every heading. Clicking one jumps the editor to that heading — in write and split mode the cursor lands on the heading line; in preview mode the rendered section scrolls into view.

## Richer preview

The preview (and split view) now renders more than plain HTML:

- **Syntax highlighting** — fenced code blocks with a language tag (` ```ts `, ` ```python `, …) are highlighted. Every code block gets a hover **Copy** button.
- **Image lightbox** — click any image in the preview to view it full-size; click again or press Escape to close.
- **Live HTML preview** — a ` ```html ` fence renders its content inside a fully sandboxed frame (no scripts run). Use the **Preview / HTML** tabs on the block to flip between the rendered result and the highlighted source.

These also apply to exported PDFs where it makes sense: code keeps its highlighting, while interactive chrome (copy buttons, tabs) is left out.

## Choose a font order

Open **Settings → Appearance → Fonts**. Next to Interface, Text or Monospace, open **Font order**. Search and select a suggestion, or type a full local family name and press Enter. Suggestions may include fonts that are absent on this device.

Add up to ten families and use the arrows to reorder them. Check the mixed-language sample and choose **Apply**. Missing fonts are skipped and the preset remains the final fallback. Escape discards changes. Reset and apply to clear just this list without changing zoom. Each device stores its own lists.

## Check off tasks and continue lists

In an editable Markdown note, type `- [ ] Book tickets`. Click its checkbox in split or preview mode to change that line to `- [x] Book tickets`. Duplicate labels are independent. **Undo task change** in the toolbar undoes the last toggle until you edit again or leave the note. Read-only notes, published pages and code samples remain noninteractive.

Enter continues a list and starts new tasks unchecked. Enter on an empty item exits the list. Tab and Shift+Tab change indentation. Shift+Enter inserts a plain newline.

## Manage your account

Open **Avatar → Settings → Profile**. On desktop, check **Server address** and choose **Connect in browser**. Disconnect before switching servers. Web uses the current site.

- In **Profile**, edit your display name and email, then save. Verify a new address to receive sign-in codes or password resets. Clear the field to remove the address. Your username and public `/u/username` address stay the same.
- In **Sign-in and security**, sign out or choose **Change password**. Desktop opens your browser. Use the same account, enter the current password and confirm the new one. After saving, this browser session stays signed in. Sign in again on other devices and replace revoked API tokens.
