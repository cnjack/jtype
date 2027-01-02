-- Keep usage transactional for all writers, including older desktop sync clients.
-- Separate online ALTERs let an interrupted rollout resume without a table copy.
ALTER TABLE documents
  ADD COLUMN content_bytes INT UNSIGNED GENERATED ALWAYS AS (OCTET_LENGTH(content)) VIRTUAL,
  ALGORITHM=INPLACE, LOCK=NONE;

ALTER TABLE documents
  ADD COLUMN counts_as_note TINYINT GENERATED ALWAYS AS (
    relative_path NOT LIKE '%.board' AND relative_path NOT LIKE '%.mmd'
    AND relative_path NOT LIKE '%.mermaid' AND relative_path NOT LIKE '%.drawio'
    AND relative_path NOT LIKE '%.excalidraw'
  ) VIRTUAL,
  ALGORITHM=INPLACE, LOCK=NONE;

ALTER TABLE documents
  ADD INDEX idx_documents_usage (workspace_id, content_bytes, counts_as_note, relative_path),
  ALGORITHM=INPLACE, LOCK=NONE;
