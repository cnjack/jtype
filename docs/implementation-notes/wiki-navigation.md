# Links, backlinks and graph navigation · #106 #118

| Area | Decision | Design |
|---|---|---|
| Desktop | Yes | Open existing vault notes and PDFs via the filesystem adapter, honoring the save guard. Keep single-file mode independent. |
| Web | Yes | Same behavior over the active workspace list, including viewer navigation. Verify the snapshot against allowed IDs and paths. |
| Shared model | Yes | Use noteLinks and matchNotePaths for completion, previews, graph edges and the existing rename flow. Show aliases as labels. Never infer an edge for an ambiguous path. |
| Shared UI | Yes | Inline editor suggestions, a Headless UI path chooser, a local or whole-library graph and an accessible list of source sentences. |
| Web service/API | No | Use existing snapshot and PDF downloads. Do not submit link or graph data to a new service. |
| Board package | No | Vault navigation, no change to embedded boards. |
| CLI/MCP | No | Interactive editing and navigation only. |
| In-app Help | Yes | Update English and Chinese link and search guidance. |
| Other docs | Yes | Track design and acceptance images in implementation notes. |
| Release | Yes | Signed desktop installers and versioned Web container. No migrations. |

## Acceptance

- #106. In a writable note, type two opening brackets, choose a path or a heading, and follow the rendered link. Prefer a matching sibling for a short name. Ask for a target when multiple paths remain. Keep the displayed alias. Reach section nine from 00 Inbox and Guide.pdf page 2 from Trip. The backlink must select the original link in its source. Preserve unrelated text, native undo and unsaved edits. Read-only mode exposes navigation only.
- #118. Open links from the sidebar. The local graph starts at the active file. Change depth, show shared tags, and open the global graph. Follow a neighbor, verify the list stays usable with many files, refresh after editing, and close during loading. Empty notes and denied access must not expose unrelated source text. Keep the index in memory only and drop it across scopes.

A link with no destination remains unresolved until a note exists. Quick open already provides deliberate, guarded creation for writers. Both clients can roll back without changing notes. Only deliberate editor input writes Markdown.
