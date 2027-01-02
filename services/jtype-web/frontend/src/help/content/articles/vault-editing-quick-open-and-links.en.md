A vault of a hundred notes is only useful if you can reach the right one in a second. JType gives you a few simple ways to move around — and to connect notes so related ideas stay one click apart.

## File navigation

In vault mode, the sidebar mirrors your folder on disk. It's the map of everything you've got:

- Click a folder to expand it; click a note to open it in the editor.
- The tree reflects the real subfolders in your vault — the same ones you'd see in Finder or Explorer.
- New notes and folders you create here land as real files on disk immediately.

This is the slow, deliberate way to browse. For speed, reach for quick open.

## Quick open

Click the magnifier in a vault or next to **New Document** on the Web. You can also press **Ctrl+O** (**⌘O** on Mac). With an empty search, recent files from this vault or cloud workspace come first.

- Enter a filename, path, title or YAML alias such as `aliases: [Spring, Launch]`. Check the path when names match. Use `folder:guides` to narrow the list to a folder.
- Use ↑ and ↓, then Enter, or click a result. PDFs open in the viewer. Escape closes the list.
- To create a note, type a new name such as `Trips/Receipt.md`. With no matches, press Enter. When the Create row is visible, you can also click it or use Shift+Enter. Wait for alias lookup to finish. If aliases are unavailable, check the path and explicitly choose Create. Viewers can only open files.
- On desktop, **Ctrl+N** starts an untitled draft. If your browser reserves a shortcut, use the button.

## Find a command

Press **Ctrl+Shift+P** (**⌘⇧P** on Mac) and type `save` or `保存`. Recently used commands are listed first when available. A command can be disabled while a file is saving. Check **Settings → Keyboard shortcuts** for the bindings on this device.

## Document info

Open **document info** for the note you're editing to see its details at a glance — its path in the vault, and the frontmatter values it carries, such as `title` and whether `publish` is set. It's the quickest way to confirm a note is set up the way you intend before you sync or publish it. For more on frontmatter, see [Writing Markdown](/help/c/vault-editing/writing-markdown).

## Linking notes together

The real power of a vault shows up when notes point at each other. JType supports **wikilinks** — wrap a note's name in double brackets:

```markdown
See [[Launch plan]] for the timeline.

You can relabel a link too: [[launch-plan|the full plan]].
```

- `[[Launch plan]]` links to the note named *Launch plan* and shows that text.
- `[[launch-plan|the full plan]]` links to `launch-plan` but displays "the full plan".

In the preview, a wikilink is clickable: select it and JType opens the target note in your vault. Because the link is stored as plain text in the file, it stays meaningful even when you open the note in another editor.

Standard Markdown links work too, for anything outside the vault:

```markdown
[JType on GitHub](https://github.com/cnjack/jtype)
```

## A practical loop

1. **Quick open** the note you want to work in.
2. Write, and **link** out to related notes with `[[...]]` as you mention them.
3. Check **document info** to confirm the title and publish flag.
4. Use **file navigation** when you want to browse a whole folder rather than jump to one note.

## Where to go next

- The basics of the editor: [Writing Markdown](/help/c/vault-editing/writing-markdown).
- What a vault actually is: [How vaults work](/help/c/vault-editing/how-vaults-work).
- Take a vault to other devices: [Push, pull, sync](/help/c/sync-workspaces/push-pull-sync).

## Rename a linked note

In a desktop vault, right-click a Markdown note and select **Rename**. Type the new name without its extension. Check the affected files and link count before confirming. Cancel leaves all files unchanged. The status bar offers **Undo rename** for the last note rename in this session. If a target already exists or a file has changed outside JType, check the files before trying again.

Desktop and Web previews recognize links such as `[[projects/Launch#Timeline|Dates]]` and `[Dates](projects/Launch.md#Timeline)`. Use the full vault path in a wiki link when several notes share a name. Automatic updates skip ambiguous links, frontmatter and code examples.

### Rename in a cloud workspace

Update the server and clients first. In the Web file tree or a bound desktop vault, right-click a note and choose **Rename**. Owners, admins and editors can rename online. Review linked notes before confirming. The note keeps its identity, history and favorites. A rename does not republish your site.

Let pending saves finish and sync your devices before renaming. If a target exists or another edit arrives during review, keep both copies, sync and review again. If the connection drops after confirmation, check the current name on Web and sync the desktop before retrying. A local-only vault can rename offline. Desktop undo also checks for later edits.

When a different local file and a cloud file share a path without a common revision, sync stops. Give the local file an unused name, then sync and compare the two copies.

## Search note contents and save views

In a vault or cloud workspace, press **Cmd+Shift+F** or **Ctrl+Shift+F** to search Markdown source. Each result includes the path and line. Pick a result to select the matching text in the editor, then choose another result in the same list. **Cmd+F** or **Ctrl+F** searches the current note. The filename filter remains separate.

**Relevance** ranks notes using BM25. Separate terms with spaces to require all of them within a note, even across lines. For example, `transit 计划` can find two different lines. Choose **Exact match** or quote the entire phrase to require consecutive text on one line. Both modes ignore case and support filters. Saved views remember the mode. Earlier views open in exact mode. More than 32 distinct terms switch to a literal search. Limit search text to 4096 characters.

- Try `swift path:Field` to narrow a search by path. Use quotes around paths with spaces or to search literally for filter syntax.
- Combine `tag:#research/field` for frontmatter or inline tags, `[owner:Lin]` for a property value and `task-todo:""` for unchecked tasks. Text results show the first match per line.
- Bookmark a heading using the icon beside its result. Bookmark it again if the heading or path changes.
- Choose **New Document → View existing notes** to open a table. You can also switch between table and card layouts from search, including as a viewer. Choose **Save view**, give it a name and reopen or refresh it after adding or editing notes. Removing a view leaves the notes in place.

Names, filters and layouts stay on this device for this vault or cloud workspace. The first search reads Markdown in the current scope and may take longer in large libraries. Cloud search requires a connection. If a note has changed, refresh and pick its result again.

## Complete links and explore connections

Type `[[` and part of a filename, title or alias. Choose a suggestion with the arrow keys and press Enter or Tab. Type `[[Spec Long#` for headings. Use `[[Guide.pdf#page=2|Page two]]` to jump to page two. Viewers can follow links.

A short name prefers a file in the current folder. If multiple candidates remain, preview offers full paths. Use `[[/Checklist.md]]` to address a file at the vault root. To create a missing note, use Quick open.

Select **Note graph** in the sidebar. Start with direct neighbors, increase depth, include tags or choose all files. The diagram shows up to nine nodes. Filter the list below by path for other files. Choose a backlink to return to the sentence and select the original link. Ambiguous links have no edge until resolved. Close the graph to stop indexing. Cloud navigation requires a connection.

## Daily notes, moving passages and version history

Open **Daily note** from the sidebar calendar or the command palette. Choose a date with the arrows. The date follows your device. The initial path is `Daily/YYYY-MM-DD.md`. Change the folder or leave it empty to write at the root. Templates support `{{date}}`, `{{yesterday}}` and `{{tomorrow}}`. Only new files use the template. Folder and template preferences stay on this device for the current vault or account and cloud workspace. Viewers can open existing dates.

Select a complete passage in a saved Markdown file and right-click **Extract to note** or **Extract to board card**. Choose a new name and, for a card, an existing board. The new file includes a link to its source. Unresolved references, images and partial links may need a separate edit before extraction. If the source could not be updated, check the destination and retry with the same name. An identical saved copy can be reused. **Undo extraction** restores the source while it is unchanged and keeps the new file.

Open **Version history** with the clock in the toolbar or from the command palette. Choose a version to preview or copy, and review the changed lines. Save and sync edits before restoring. Viewers can inspect but cannot restore. Web uses the cloud workspace's recent versions. Desktop records previous text on normal editor saves under the absolute file path in local app storage, up to 20 versions and 4 MiB per file, plus temporary recovery data. Renaming does not move this history. A full store can prevent snapshots or restoration. Keep independent backups. After a save conflict or interrupted operation, reopen the file and compare the current version before retrying.

## Read beside a note and focus on writing

Open a saved Markdown note in a vault or cloud workspace. Choose **Open beside** in the toolbar or command palette and find another note or PDF by name. Write on the left while reading the source text or PDF on the right. Click the reference name to replace it, or **Refresh** to read it again. Each pane has independent back and forward buttons. In a narrow window use **Show reference** and **Show editor**.

The top row keeps up to ten open documents. Hover over a tab to check the path and use its × to close it. On desktop, **⌘W** on Mac or **Ctrl+W** on Windows and Linux closes the current tab. JType selects the tab to its right, or the one to its left if there is none on the right. Closing the last tab in a vault returns you to the vault home with the sidebar available. Press the shortcut again on the vault home to close the window. Resolve any save conflict before closing. In Web, use × to return to the workspace home after the last tab. Your browser handles its own keyboard shortcut. Closing the reference restores your split preview or document information. Reading history stores file identifiers, paths and positions on this device without copying note contents. Reopening the same note tries to load its reference and resume reading. After a rename, removal, permission change or storage reset you may need to pick it again. Web references require a connection. If a PDF is missing, the reference pane keeps the error visible. Once the file is available, click **Retry** or close the pane and choose another file. Resolve any pending save before switching notes.

Choose **Focus mode** to center the page and hide the sidebar, reference and editing controls. Press Esc or click **Exit focus mode** at the top right to return. Focus is also available when editing a single file. Boards have their own full-screen control.
