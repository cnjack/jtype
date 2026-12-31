//! A path change preserves the document identity. Reference edits are ordinary
//! versions committed in the same transaction as the move, never delete/create.
use std::collections::HashMap;

use axum::{
    extract::{Path, State},
    http::HeaderMap,
    Json,
};
use sqlx::{MySql, Row, Transaction};
use uuid::Uuid;

use super::{
    document::{
        fire_card_webhook, insert_document_version, next_workspace_clock, persist_card_event,
    },
    workspace::require_workspace_role,
};
use crate::{
    db::models::*,
    domain_events::{normalize_authenticated_source, CardMutation},
    error::AppError,
    hub::WorkspaceEvent,
    middleware::auth::extract_user,
    util::{is_markdown_path, is_syncable_document_path, sha256_hex},
    AppState,
};

fn changed() -> AppError {
    AppError::Conflict("Workspace changed. Sync and review the rename again.".into())
}

fn valid_path(path: &str) -> bool {
    is_syncable_document_path(path)
        && path.chars().count() <= 512
        && !path
            .chars()
            .any(|c| c.is_control() || "\\:*?\"<>|".contains(c))
        && path.split('/').all(|part| {
            part.trim() == part
                && !part.ends_with('.')
                && !matches!(
                    part.to_ascii_lowercase().as_str(),
                    "" | "." | ".." | ".git" | ".jtype" | "node_modules" | "target"
                )
        })
}

pub(super) async fn check_vacated_path(
    tx: &mut Transaction<'_, MySql>,
    ws: &str,
    path: &str,
) -> Result<(), AppError> {
    if sqlx::query("SELECT 1 FROM document_moves WHERE workspace_id=? AND from_path=?")
        .bind(ws)
        .bind(path)
        .fetch_optional(&mut **tx)
        .await?
        .is_some()
    {
        return Err(changed());
    }
    Ok(())
}

pub(super) async fn load_moves(
    tx: &mut Transaction<'_, MySql>,
    ws: &str,
    since: i64,
) -> Result<Vec<DocumentMove>, AppError> {
    let rows = sqlx::query(
        r#"SELECT m.from_path, m.document_id, m.moved_clock, d.relative_path
           FROM document_moves m LEFT JOIN documents d
           ON d.workspace_id=m.workspace_id AND d.id=m.document_id
           WHERE m.workspace_id=? AND m.moved_clock>GREATEST(?,0) AND NOT EXISTS
             (SELECT 1 FROM documents live WHERE live.workspace_id=m.workspace_id AND live.relative_path=m.from_path)
           ORDER BY m.moved_clock"#)
        .bind(ws).bind(since).fetch_all(&mut **tx).await?;
    rows.into_iter()
        .map(|row| {
            Ok(DocumentMove {
                document_id: row.try_get("document_id")?,
                from_relative_path: row.try_get("from_path")?,
                to_relative_path: row.try_get("relative_path")?,
                moved_clock: row.try_get("moved_clock")?,
            })
        })
        .collect()
}

pub async fn rename_document(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path(ws): Path<String>,
    Json(request): Json<RenameDocumentRequest>,
) -> Result<Json<Vec<CloudDocument>>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    require_workspace_role(&state.pool, &ws, &user.id, &["owner", "admin", "editor"]).await?;
    let from = &request.from_relative_path;
    let to = &request.to_relative_path;
    let markdown = is_markdown_path(from);
    if !valid_path(from)
        || !valid_path(to)
        || from == to
        || (!markdown && from.rsplit('.').next() != to.rsplit('.').next())
        || markdown != is_markdown_path(to)
    {
        return Err(AppError::BadRequest(
            "Invalid rename path or file type".into(),
        ));
    }
    let source = normalize_authenticated_source(
        &user,
        headers
            .get("x-client-type")
            .and_then(|v| v.to_str().ok())
            .unwrap_or("web"),
    );
    let mut tx = state.pool.begin().await?;
    // Keep the same lock order as document save and delete. Read membership
    // again under the lock in case access changed while waiting.
    let clock = next_workspace_clock(&mut tx, &ws).await?;
    let role: Option<String> = sqlx::query_scalar(
        r#"SELECT COALESCE(m.role,'owner') FROM workspaces w
        LEFT JOIN workspace_members m ON m.workspace_id=w.id AND m.user_id=? AND m.status='active'
        WHERE w.id=? AND (m.user_id IS NOT NULL OR w.user_id=? OR w.owner_user_id=?) FOR UPDATE"#,
    )
    .bind(&user.id)
    .bind(&ws)
    .bind(&user.id)
    .bind(&user.id)
    .fetch_optional(&mut *tx)
    .await?;
    if !matches!(role.as_deref(), Some("owner" | "admin" | "editor")) {
        return Err(AppError::Forbidden);
    }
    // Use the database collation, including case and accent equivalence.
    if sqlx::query(
        r#"SELECT 1 FROM documents WHERE workspace_id=? AND
           (relative_path=? OR LEFT(?,CHAR_LENGTH(relative_path)+1)=CONCAT(relative_path,'/')
             OR LEFT(relative_path,CHAR_LENGTH(?)+1)=CONCAT(?,'/'))
           UNION ALL SELECT 1 FROM workspace_folders WHERE workspace_id=? AND
           (relative_path=? OR LEFT(relative_path,CHAR_LENGTH(?)+1)=CONCAT(?,'/')) LIMIT 1"#,
    )
    .bind(&ws)
    .bind(to)
    .bind(to)
    .bind(to)
    .bind(to)
    .bind(&ws)
    .bind(to)
    .bind(to)
    .bind(to)
    .fetch_optional(&mut *tx)
    .await?
    .is_some()
    {
        return Err(AppError::Conflict(
            "A document already exists at that path".into(),
        ));
    }
    let rows = sqlx::query(
        r#"SELECT id, relative_path, title, content_hash, updated_clock, is_published,
            CAST(OCTET_LENGTH(content) AS SIGNED) AS size, current_version_id FROM documents
            WHERE workspace_id=? ORDER BY id FOR UPDATE"#,
    )
    .bind(&ws)
    .fetch_all(&mut *tx)
    .await?;
    let mut expected = HashMap::new();
    for item in request.snapshot {
        if expected.insert(item.document_id.clone(), item).is_some() {
            return Err(changed());
        }
    }
    if rows.len() != expected.len()
        || expected
            .get(&request.document_id)
            .is_none_or(|e| e.relative_path != *from)
    {
        return Err(changed());
    }
    let mut bytes = 0i64;
    let mut updates = Vec::new();
    for row in rows {
        let id: String = row.try_get("id")?;
        let path: String = row.try_get("relative_path")?;
        let entry = expected.remove(&id).ok_or_else(changed)?;
        if entry.relative_path != path
            || entry.content_hash != row.try_get::<String, _>("content_hash")?
            || entry.updated_clock != row.try_get::<i64, _>("updated_clock")?
        {
            return Err(changed());
        }
        let edited = entry.content.is_some();
        if edited && (!markdown || !is_markdown_path(&path)) {
            return Err(changed());
        }
        let size: i64 = row.try_get("size")?;
        bytes += entry.content.as_ref().map_or(size, |s| s.len() as i64);
        if id == request.document_id || edited {
            if sqlx::query("SELECT 1 FROM sync_conflicts WHERE workspace_id=? AND relative_path=? AND status='open'")
                .bind(&ws).bind(&path).fetch_optional(&mut *tx).await?.is_some() {
                return Err(changed());
            }
            updates.push((row, entry));
        }
    }
    let budget: i64 = sqlx::query_scalar(
        "SELECT COALESCE(storage_budget_bytes,1073741824) FROM workspaces WHERE id=?",
    )
    .bind(&ws)
    .fetch_one(&mut *tx)
    .await?;
    if bytes > budget {
        return Err(AppError::BadRequest(
            "Workspace storage budget exceeded".into(),
        ));
    }
    if let Some((parent, _)) = to.rsplit_once('/') {
        super::folder::upsert_folder_with_ancestors(&mut tx, &ws, parent).await?;
    }
    let mut docs = Vec::new();
    let mut events = Vec::new();
    // Each changed card has a distinct kanban sequence. The source receives
    // the move clock, and even a path-only change advances its cursor.
    updates.sort_by_key(|(_, e)| e.document_id != request.document_id);
    for (row, entry) in updates {
        let id = entry.document_id;
        let doc_clock = if id == request.document_id {
            clock
        } else {
            next_workspace_clock(&mut tx, &ws).await?
        };
        let previous: String =
            sqlx::query_scalar("SELECT content FROM documents WHERE workspace_id=? AND id=?")
                .bind(&ws)
                .bind(&id)
                .fetch_one(&mut *tx)
                .await?;
        let new_path = if id == request.document_id {
            to.clone()
        } else {
            entry.relative_path
        };
        let content = entry.content.unwrap_or_else(|| previous.clone());
        let hash = sha256_hex(&content);
        let parent: Option<String> = row.try_get("current_version_id")?;
        let version = if content == previous {
            parent
        } else {
            let new_id = Uuid::new_v4().to_string();
            insert_document_version(
                &mut tx,
                &new_id,
                &ws,
                &id,
                parent.as_deref(),
                parent.as_deref(),
                &user.id,
                source,
                &hash,
                &content,
            )
            .await?;
            Some(new_id)
        };
        sqlx::query("UPDATE documents SET relative_path=?,content=?,content_hash=?,updated_clock=?,current_version_id=? WHERE id=? AND workspace_id=?")
            .bind(&new_path).bind(&content).bind(&hash).bind(doc_clock).bind(&version).bind(&id).bind(&ws)
            .execute(&mut *tx).await?;
        let doc = CloudDocument {
            version_id: version.unwrap_or_else(|| id.clone()),
            document_id: id,
            relative_path: new_path,
            title: row.try_get("title")?,
            is_published: row.try_get::<i8, _>("is_published")? != 0,
            content,
            content_hash: hash,
            updated_clock: doc_clock,
        };
        events.extend(
            persist_card_event(
                &mut tx,
                &ws,
                &doc,
                &user,
                source,
                CardMutation::Updated,
                Some(&previous),
            )
            .await?,
        );
        docs.push(doc);
    }
    sqlx::query("INSERT INTO document_moves (workspace_id,from_path,document_id,moved_clock) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE document_id=VALUES(document_id),moved_clock=VALUES(moved_clock)")
        .bind(&ws).bind(from).bind(&request.document_id).bind(clock).execute(&mut *tx).await?;
    // Mark the destination as identity-sensitive too. An older device
    // might still have a pending deletion for its former occupant. Zero
    // retires any older move out of this path without emitting a new one
    // on pull (all real clocks are positive).
    sqlx::query("INSERT INTO document_moves (workspace_id,from_path,document_id,moved_clock) VALUES (?,?,?,0) ON DUPLICATE KEY UPDATE document_id=VALUES(document_id),moved_clock=0")
        .bind(&ws).bind(to).bind(&request.document_id).execute(&mut *tx).await?;
    tx.commit().await?;
    let session_id = super::extract_session_id(&headers);
    state
        .hub
        .publish_to_workspace(
            &ws,
            WorkspaceEvent::SyncRequired {
                workspace_id: ws.clone(),
                reason: "document-renamed".into(),
            },
            session_id.as_deref(),
        )
        .await;
    fire_card_webhook(&state.pool, &ws, &events).await;
    Ok(Json(docs))
}
