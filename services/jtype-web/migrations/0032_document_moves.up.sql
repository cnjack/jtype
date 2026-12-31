-- Retain the last move off each path without creating user-visible trash.
-- Path reuse is checked against live documents on every incremental pull.
CREATE TABLE IF NOT EXISTS document_moves (
  workspace_id CHAR(36) NOT NULL,
  from_path VARCHAR(512) NOT NULL,
  document_id CHAR(36) NOT NULL,
  moved_clock BIGINT NOT NULL,
  PRIMARY KEY (workspace_id, from_path),
  KEY idx_document_moves_since (workspace_id, moved_clock),
  CONSTRAINT document_moves_workspace_fk FOREIGN KEY (workspace_id)
    REFERENCES workspaces(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
