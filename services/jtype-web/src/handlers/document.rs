use axum::{
    extract::{Path, State},
    http::{HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    Json,
};
use sqlx::Row;
use uuid::Uuid;

use crate::db::models::*;
use crate::domain_events::{
    audit_provenance, card_domain_event, card_field_changes, newly_added_body_mentions,
    normalize_authenticated_source, CardMutation, FieldChange,
};
use crate::error::AppError;
use crate::handlers::workspace::require_workspace_role;
use crate::hub::WorkspaceEvent;
use crate::middleware::auth::{authenticated_reader, extract_user};
use crate::util::*;
use crate::AppState;

pub async fn list_documents(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path(workspace_id): Path<String>,
) -> Result<Json<Vec<DocumentListItem>>, AppError> {
    Ok(Json(read_document_list(&state.pool, &headers, &workspace_id).await?))
}

// Both views use the same ordered metadata. Keep the membership check out
// of the large result set, then decode each row as it arrives.
pub(super) async fn read_document_list(
    pool: &sqlx::MySqlPool,
    headers: &HeaderMap,
    workspace_id: &str,
) -> Result<Vec<DocumentListItem>, AppError> {
    let (user, mut conn) = authenticated_reader(pool, headers).await?;
    require_workspace_role(
        &mut *conn,
        workspace_id,
        &user.id,
        &["owner", "admin", "editor", "viewer"],
    )
    .await?;
    let docs = sqlx::query(
        r#"SELECT id, relative_path, title, is_published, content_hash, updated_clock, current_version_id
           FROM documents WHERE workspace_id = ? ORDER BY relative_path"#,
    )
    .bind(workspace_id)
    .try_map(|row: sqlx::mysql::MySqlRow| {
        Ok(DocumentListItem {
            id: row.try_get(0)?,
            relative_path: row.try_get(1)?,
            title: row.try_get(2)?,
            is_published: row.try_get::<i8, _>(3)? != 0,
            content_hash: row.try_get(4)?,
            updated_clock: row.try_get(5)?,
            version_id: row.try_get(6)?,
        })
    })
    .fetch_all(&mut *conn)
    .await?;
    Ok(docs)
}

/// Return the current Markdown documents projected onto one logical board.
///
/// Board membership is a transactionally maintained projection of the exact
/// `board` frontmatter value, so cards can live in any folder without making the
/// folder path part of the board identity or forcing an O(workspace) content scan.
pub async fn list_board_cards(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path((workspace_id, board_ref)): Path<(String, String)>,
) -> Result<Json<Vec<CloudDocument>>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    require_workspace_role(
        &state.pool,
        &workspace_id,
        &user.id,
        &["owner", "admin", "editor", "viewer"],
    )
    .await?;

    // Migration 0030 installs a durable dirty queue so old service instances
    // may keep writing safely during a rolling deploy. Repair those legacy
    // writes with the canonical parser before consulting the projection.
    crate::db::board_memberships::reconcile_workspace(&state.pool, &workspace_id).await?;

    let rows = sqlx::query(
        r#"SELECT d.id, d.relative_path, d.title, d.is_published, d.content, d.content_hash,
                  COALESCE(d.current_version_id, d.id) AS version_id, d.updated_clock
           FROM board_document_memberships bm
           JOIN documents d
             ON d.workspace_id = bm.workspace_id AND d.id = bm.document_id
           WHERE bm.workspace_id = ? AND bm.board_ref = ?
           ORDER BY d.relative_path ASC"#,
    )
    .bind(&workspace_id)
    .bind(&board_ref)
    .fetch_all(&state.pool)
    .await?;

    let cards = rows
        .into_iter()
        .map(|row| {
            Ok(CloudDocument {
                document_id: row.try_get("id")?,
                relative_path: row.try_get("relative_path")?,
                title: row.try_get("title")?,
                is_published: row.try_get::<i8, _>("is_published").unwrap_or(0) != 0,
                content: row.try_get("content")?,
                content_hash: row.try_get("content_hash")?,
                version_id: row.try_get("version_id")?,
                updated_clock: row.try_get("updated_clock")?,
            })
        })
        .collect::<Result<Vec<_>, AppError>>()?;

    Ok(Json(cards))
}

pub async fn get_document(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path((workspace_id, document_id)): Path<(String, String)>,
) -> Result<Json<CloudDocument>, AppError> {
    let (user, mut conn) = authenticated_reader(&state.pool, &headers).await?;
    // Read the active membership and document in a single snapshot. Scope
    // both joins to this workspace and keep the owner fallback used by
    // require_workspace_role. Missing access and missing documents return 404.
    let row = sqlx::query(
        r#"SELECT d.id, d.relative_path, d.title, d.is_published, d.content, d.content_hash,
                  COALESCE(d.current_version_id, d.id) AS version_id, d.updated_clock,
                  COALESCE(m.role, 'owner') AS role
           FROM workspaces w
           LEFT JOIN workspace_members m ON m.workspace_id = w.id AND m.user_id = ? AND m.status = 'active'
           LEFT JOIN documents d ON d.workspace_id = w.id AND d.id = ?
           WHERE w.id = ? AND (m.user_id IS NOT NULL OR w.user_id = ? OR w.owner_user_id = ?)"#,
    )
    .bind(&user.id)
    .bind(&document_id)
    .bind(&workspace_id)
    .bind(&user.id)
    .bind(&user.id)
    .fetch_optional(&mut *conn)
    .await?
    .ok_or(AppError::NotFound)?;
    super::workspace::check_read_role(row.try_get("role")?)?;
    let document_id = row.try_get::<Option<String>, _>("id")?.ok_or(AppError::NotFound)?;

    Ok(Json(CloudDocument {
        document_id,
        relative_path: row.try_get("relative_path")?,
        title: row.try_get("title")?,
        is_published: row.try_get::<i8, _>("is_published").unwrap_or(0) != 0,
        content: row.try_get("content")?,
        content_hash: row.try_get("content_hash")?,
        version_id: row.try_get("version_id")?,
        updated_clock: row.try_get("updated_clock")?,
    }))
}

pub async fn delete_document(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path((workspace_id, document_id)): Path<(String, String)>,
) -> Result<StatusCode, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    require_workspace_role(
        &state.pool,
        &workspace_id,
        &user.id,
        &["owner", "admin", "editor"],
    )
    .await?;
    let device_id = headers
        .get("x-device-id")
        .and_then(|v| v.to_str().ok())
        .map(|s| s.to_string());
    let source = normalize_authenticated_source(
        &user,
        headers
            .get("x-client-type")
            .and_then(|value| value.to_str().ok())
            .unwrap_or("web"),
    );

    let mut tx = state.pool.begin().await?;

    // Match document-save lock order: workspace clock first, then document.
    // A missing document rolls the transaction back, so it consumes no clock.
    let next_clock = next_workspace_clock(&mut tx, &workspace_id).await?;

    let row = sqlx::query(
        r#"SELECT relative_path, title, content, content_hash, COALESCE(current_version_id, id) AS version_id
           FROM documents WHERE id = ? AND workspace_id = ? FOR UPDATE"#,
    )
    .bind(&document_id)
    .bind(&workspace_id)
    .fetch_optional(&mut *tx)
    .await?
    .ok_or(AppError::NotFound)?;

    let relative_path: String = row.try_get("relative_path")?;
    let title: String = row.try_get("title")?;
    let content: String = row.try_get("content")?;
    let content_hash: String = row.try_get("content_hash")?;
    let version_id: String = row.try_get("version_id")?;

    let trash_id = Uuid::new_v4().to_string();
    sqlx::query(
        r#"INSERT INTO document_trash (id, workspace_id, document_id, relative_path, title, content, content_hash, version_id, deleted_by_user_id, deleted_by_device_id, source_device_id, source_user_id, deleted_clock, expires_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, DATE_ADD(CURRENT_TIMESTAMP, INTERVAL 30 DAY))"#,
    )
    .bind(&trash_id)
    .bind(&workspace_id)
    .bind(&document_id)
    .bind(&relative_path)
    .bind(&title)
    .bind(&content)
    .bind(&content_hash)
    .bind(&version_id)
    .bind(&user.id)
    .bind(&device_id)
    .bind(&device_id)
    .bind(&user.id)
    .bind(next_clock)
    .execute(&mut *tx)
    .await?;

    let deleted_doc = CloudDocument {
        document_id: document_id.clone(),
        relative_path: relative_path.clone(),
        title: title.clone(),
        is_published: false,
        content: content.clone(),
        content_hash: content_hash.clone(),
        version_id: version_id.clone(),
        updated_clock: next_clock,
    };
    let event_sequences = persist_card_event(
        &mut tx,
        &workspace_id,
        &deleted_doc,
        &user,
        source,
        CardMutation::Deleted,
        None,
    )
    .await?;

    sqlx::query("DELETE FROM documents WHERE id = ? AND workspace_id = ?")
        .bind(&document_id)
        .bind(&workspace_id)
        .execute(&mut *tx)
        .await?;

    tx.commit().await?;
    fire_card_webhook(&state.pool, &workspace_id, &event_sequences).await;

    let session_id = super::extract_session_id(&headers);
    state
        .hub
        .publish_to_workspace(
            &workspace_id,
            WorkspaceEvent::DocumentTrashed {
                workspace_id: workspace_id.clone(),
                source_session_id: session_id.clone(),
                relative_path,
                action: "trashed".to_string(),
                event_clock: next_clock,
                source: source.to_string(),
                device_id: device_id.clone(),
            },
            session_id.as_deref(),
        )
        .await;

    Ok(StatusCode::NO_CONTENT)
}

/// REST endpoint: POST /api/v1/workspaces/:workspace_id/documents/save
///
/// Saves or creates a single document with three-way merge support.
/// Replaces the deprecated WS `document:save` operation.
pub async fn save_document(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path(workspace_id): Path<String>,
    Json(payload): Json<CloudSaveDocumentRequest>,
) -> Result<Response, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    require_workspace_role(
        &state.pool,
        &workspace_id,
        &user.id,
        &["owner", "admin", "editor"],
    )
    .await?;

    let client_type = normalize_authenticated_source(
        &user,
        headers
            .get("x-client-type")
            .and_then(|v| v.to_str().ok())
            .unwrap_or("web"),
    );
    let device_id = headers
        .get("x-device-id")
        .and_then(|v| v.to_str().ok())
        .map(|s| s.to_string());
    let session_id = super::extract_session_id(&headers);

    match save_document_version(&state.pool, &workspace_id, &user, payload, client_type).await? {
        SaveDocumentOutcome::Saved(doc, merge_status, _created, _) => {
            if merge_status != MergeStatus::Unchanged {
                state
                    .hub
                    .publish_to_workspace(
                        &workspace_id,
                        WorkspaceEvent::DocumentChanged {
                            workspace_id: workspace_id.clone(),
                            source_session_id: session_id.clone(),
                            relative_path: doc.relative_path.clone(),
                            content_hash: doc.content_hash.clone(),
                            updated_clock: doc.updated_clock,
                            edited_by: user.username.clone(),
                            source: client_type.to_string(),
                            device_id,
                        },
                        session_id.as_deref(),
                    )
                    .await;
            }

            Ok(Json(serde_json::json!({
                "documentId": doc.document_id,
                "relativePath": doc.relative_path,
                "title": doc.title,
                "content": doc.content,
                "contentHash": doc.content_hash,
                "versionId": doc.version_id,
                "updatedClock": doc.updated_clock,
                "isPublished": doc.is_published,
                "mergeStatus": merge_status,
            }))
            .into_response())
        }
        SaveDocumentOutcome::Conflict(c) => {
            Ok((
                StatusCode::CONFLICT,
                Json(serde_json::json!({
                    "error": "conflict",
                    "conflictId": c.conflict_id,
                    "relativePath": c.relative_path,
                })),
            )
                .into_response())
        }
    }
}

pub async fn list_versions(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path((workspace_id, document_id)): Path<(String, String)>,
) -> Result<Json<Vec<DocumentVersionResponse>>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    require_workspace_role(
        &state.pool,
        &workspace_id,
        &user.id,
        &["owner", "admin", "editor", "viewer"],
    )
    .await?;

    let rows = sqlx::query(
        r#"SELECT v.id, v.parent_version_id, v.source, v.content_hash, v.content,
                  CAST(v.created_at AS CHAR) AS created_at, u.username AS author_username
           FROM document_versions v
           LEFT JOIN users u ON u.id = v.author_user_id
           WHERE v.document_id = ? AND v.workspace_id = ?
           ORDER BY v.created_at DESC
           LIMIT 50"#,
    )
    .bind(&document_id)
    .bind(&workspace_id)
    .fetch_all(&state.pool)
    .await?;

    let versions = rows
        .into_iter()
        .map(|row| DocumentVersionResponse {
            id: row.try_get("id").unwrap_or_default(),
            parent_version_id: row.try_get("parent_version_id").unwrap_or(None),
            source: row.try_get("source").unwrap_or_default(),
            content_hash: row.try_get("content_hash").unwrap_or_default(),
            content: row.try_get("content").unwrap_or_default(),
            created_at: row.try_get::<String, _>("created_at").unwrap_or_default(),
            author_username: row.try_get("author_username").unwrap_or(None),
        })
        .collect();

    Ok(Json(versions))
}

// ── Internal helpers ──

#[derive(Debug, Clone, PartialEq, serde::Serialize)]
#[serde(rename_all = "snake_case")]
pub enum MergeStatus {
    Accepted,
    Merged,
    Unchanged,
}

pub enum SaveDocumentOutcome {
    /// `created` is true only for a brand-new document (no prior row at this
    /// `relativePath` in the workspace) — distinguishes `kanban:card-created`
    /// from `kanban:card-updated` webhooks/SSE events.
    Saved(CloudDocument, MergeStatus, bool, Vec<i64>),
    Conflict(SyncConflict),
}

/// Persist a document version plus its durable card event, then publish the
/// re-homed kanban webhook/SSE notification. The trigger lives HERE (not only
/// in the REST `save_document`) so the
/// content write paths that flow through this wrapper — REST, desktop sync push,
/// live collaborative edits — notify on a real card change. Paths that persist
/// via [`save_merged_document`] directly (notably conflict resolution) do NOT
/// fire here; they call [`fire_card_webhook`] explicitly after the merged save.
pub async fn save_document_version(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    user: &AuthUser,
    payload: CloudSaveDocumentRequest,
    source: &str,
) -> Result<SaveDocumentOutcome, AppError> {
    let source = normalize_authenticated_source(user, source);
    save_document_version_with_source(pool, workspace_id, user, payload, source).await
}

/// Trusted internal write path. `system` provenance cannot be selected through
/// HTTP/WS client hints; only Rust service code can call this helper.
pub(crate) async fn save_system_document_version(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    user: &AuthUser,
    payload: CloudSaveDocumentRequest,
) -> Result<SaveDocumentOutcome, AppError> {
    save_document_version_with_source(pool, workspace_id, user, payload, "system").await
}

async fn save_document_version_with_source(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    user: &AuthUser,
    payload: CloudSaveDocumentRequest,
    source: &str,
) -> Result<SaveDocumentOutcome, AppError> {
    let outcome = save_document_version_inner(pool, workspace_id, user, payload, source).await?;
    if let SaveDocumentOutcome::Saved(_, status, _, event_sequences) = &outcome {
        // Unchanged = a no-op re-save; don't fire on those.
        if !matches!(status, MergeStatus::Unchanged) {
            fire_card_webhook(pool, workspace_id, event_sequences).await;
        }
    }
    Ok(outcome)
}

#[derive(Debug)]
struct BuiltCardEvent {
    id: String,
    board_ref: String,
    sequence: i64,
    event_type: &'static str,
    actor: serde_json::Value,
    changes: serde_json::Value,
    payload: serde_json::Value,
}

/// Build the canonical payload shared by the durable log, SSE, webhooks, and
/// per-Card Activity. A non-card document is a no-op. The field diff is always
/// derived from accepted Markdown; the actor always comes from AuthUser.
fn build_card_event(
    workspace_id: &str,
    doc: &CloudDocument,
    user: &AuthUser,
    source: &str,
    board_ref: &str,
    sequence: i64,
    event_type: &'static str,
    domain_event: &'static str,
    changes: &[FieldChange],
    snapshot: &std::collections::HashMap<String, String>,
) -> Result<BuiltCardEvent, AppError> {
    let provenance = audit_provenance(user, source);
    let event_id = Uuid::new_v4().to_string();
    let actor = serde_json::to_value(&provenance.actor)
        .map_err(|error| AppError::Server(format!("serialize activity actor: {error}")))?;
    let changes_json = serde_json::to_value(changes)
        .map_err(|error| AppError::Server(format!("serialize activity changes: {error}")))?;
    let mut payload = serde_json::json!({
        "eventId": event_id,
        "sequence": sequence,
        "event": event_type,
        "domainEvent": domain_event,
        "workspaceId": workspace_id,
        "board": board_ref,
        "card": {
            "documentId": doc.document_id,
            "path": doc.relative_path,
            "title": snapshot.get("title").cloned().unwrap_or_else(|| doc.title.clone()),
            "status": snapshot.get("status").cloned().unwrap_or_default(),
            "priority": snapshot.get("priority"),
            "assignee": snapshot.get("assignee"),
            "start": snapshot.get("start"),
            "due": snapshot.get("due"),
            "reminder": snapshot.get("reminder"),
            "archived": snapshot.get("archived"),
        },
        "editedBy": user.username,
        "actor": actor,
        "client": provenance.client,
        "changes": changes_json,
        "updatedClock": sequence,
    });
    if let Some(token) = provenance.token {
        payload
            .as_object_mut()
            .expect("card event payload is an object")
            .insert(
                "token".to_string(),
                serde_json::to_value(token).map_err(|error| {
                    AppError::Server(format!("serialize activity token: {error}"))
                })?,
            );
    }
    Ok(BuiltCardEvent {
        id: event_id,
        board_ref: board_ref.to_string(),
        sequence,
        event_type,
        actor,
        changes: changes_json,
        payload,
    })
}

fn board_ref(frontmatter: &std::collections::HashMap<String, String>) -> Option<String> {
    frontmatter
        .get("board")
        .map(String::as_str)
        .map(str::trim)
        .filter(|board| !board.is_empty())
        .map(str::to_string)
}

/// Persist the card event inside the same transaction as its document version.
/// `next_workspace_clock` serializes those transactions, so a higher sequence
/// cannot become visible before a lower one.
pub(crate) async fn persist_card_event(
    tx: &mut sqlx::Transaction<'_, sqlx::MySql>,
    workspace_id: &str,
    doc: &CloudDocument,
    user: &AuthUser,
    source: &str,
    mutation: CardMutation,
    previous_content: Option<&str>,
) -> Result<Vec<i64>, AppError> {
    match mutation {
        CardMutation::Deleted => {
            crate::db::board_memberships::remove_document(tx, workspace_id, &doc.document_id)
                .await?;
        }
        CardMutation::Created | CardMutation::Updated => {
            crate::db::board_memberships::sync_document(
                tx,
                workspace_id,
                &doc.document_id,
                &doc.relative_path,
                &doc.content,
            )
            .await?;
        }
    }
    if !doc.relative_path.to_ascii_lowercase().ends_with(".md") {
        return Ok(Vec::new());
    }
    let current_fm = jtype_core::parse_frontmatter(&doc.content);
    let previous_fm = previous_content
        .map(jtype_core::parse_frontmatter)
        .unwrap_or_default();
    let current_board = board_ref(&current_fm);
    let previous_board = match mutation {
        CardMutation::Created => None,
        CardMutation::Updated => board_ref(&previous_fm),
        CardMutation::Deleted => current_board.clone(),
    };
    let changes = match mutation {
        CardMutation::Created => card_field_changes(None, Some(&doc.content)),
        CardMutation::Updated => card_field_changes(previous_content, Some(&doc.content)),
        CardMutation::Deleted => card_field_changes(Some(&doc.content), None),
    };
    let mut events = Vec::new();

    match mutation {
        CardMutation::Created => {
            if let Some(board) = current_board.as_deref() {
                events.push(build_card_event(
                    workspace_id,
                    doc,
                    user,
                    source,
                    board,
                    doc.updated_clock,
                    "kanban:card-created",
                    "card.created",
                    &changes,
                    &current_fm,
                )?);
            }
        }
        CardMutation::Deleted => {
            if let Some(board) = previous_board.as_deref() {
                events.push(build_card_event(
                    workspace_id,
                    doc,
                    user,
                    source,
                    board,
                    doc.updated_clock,
                    "kanban:card-deleted",
                    "card.deleted",
                    &changes,
                    &current_fm,
                )?);
            }
        }
        CardMutation::Updated if previous_board == current_board => {
            if let Some(board) = current_board.as_deref() {
                events.push(build_card_event(
                    workspace_id,
                    doc,
                    user,
                    source,
                    board,
                    doc.updated_clock,
                    "kanban:card-updated",
                    card_domain_event(CardMutation::Updated, &changes),
                    &changes,
                    &current_fm,
                )?);
            }
        }
        CardMutation::Updated => {
            // Board membership is a projection boundary. Remove from the old
            // projection first, then add to the new one with its own durable
            // sequence so board-scoped pull/SSE/webhooks cannot retain ghosts.
            if let Some(board) = previous_board.as_deref() {
                events.push(build_card_event(
                    workspace_id,
                    doc,
                    user,
                    source,
                    board,
                    doc.updated_clock,
                    "kanban:card-deleted",
                    "card.deleted",
                    &changes,
                    &previous_fm,
                )?);
            }
            if let Some(board) = current_board.as_deref() {
                let sequence = if previous_board.is_some() {
                    next_workspace_clock(tx, workspace_id).await?
                } else {
                    doc.updated_clock
                };
                events.push(build_card_event(
                    workspace_id,
                    doc,
                    user,
                    source,
                    board,
                    sequence,
                    "kanban:card-created",
                    "card.created",
                    &changes,
                    &current_fm,
                )?);
            }
        }
    }

    let mut sequences = Vec::with_capacity(events.len());
    for event in events {
        crate::handlers::kanban_events::persist(
            tx,
            &event.id,
            workspace_id,
            &event.board_ref,
            Some(&doc.document_id),
            event.sequence,
            event.event_type,
            &event.actor,
            &event.changes,
            &event.payload,
        )
        .await?;
        sequences.push(event.sequence);
    }
    if !matches!(mutation, CardMutation::Deleted) {
        if let Some(board) = current_board.as_deref() {
            persist_card_mention_events(
                tx,
                workspace_id,
                doc,
                board,
                user,
                source,
                previous_content,
            )
            .await?;
        }
    }
    Ok(sequences)
}

async fn persist_card_mention_events(
    tx: &mut sqlx::Transaction<'_, sqlx::MySql>,
    workspace_id: &str,
    doc: &CloudDocument,
    board_ref: &str,
    user: &AuthUser,
    source: &str,
    previous_content: Option<&str>,
) -> Result<(), AppError> {
    let added = newly_added_body_mentions(previous_content, &doc.content);
    if added.is_empty() {
        return Ok(());
    }
    let rows = sqlx::query(
        r#"SELECT u.id, u.username
           FROM workspace_members m
           JOIN users u ON u.id = m.user_id
           WHERE m.workspace_id = ? AND m.status = 'active' AND u.disabled_at IS NULL"#,
    )
    .bind(workspace_id)
    .fetch_all(&mut **tx)
    .await?;
    let frontmatter = jtype_core::parse_frontmatter(&doc.content);
    let provenance = audit_provenance(user, source);
    let actor = serde_json::to_value(&provenance.actor)
        .map_err(|error| AppError::Server(format!("serialize activity actor: {error}")))?;

    for row in rows {
        let mentioned_user_id: String = row.try_get("id")?;
        let mentioned_username: String = row.try_get("username")?;
        if mentioned_username.eq_ignore_ascii_case(&user.username)
            || !added.contains(&mentioned_username.to_ascii_lowercase())
        {
            continue;
        }
        let sequence = next_workspace_clock(tx, workspace_id).await?;
        let event_id = Uuid::new_v4().to_string();
        let changes = serde_json::json!([{
            "field": "mention",
            "after": {
                "userId": mentioned_user_id,
                "username": mentioned_username,
            }
        }]);
        let mut payload = serde_json::json!({
            "eventId": event_id,
            "sequence": sequence,
            "event": "mention.created",
            "domainEvent": "mention.created",
            "workspaceId": workspace_id,
            "board": board_ref,
            "card": {
                "documentId": doc.document_id,
                "path": doc.relative_path,
                "title": frontmatter.get("title").cloned().unwrap_or_else(|| doc.title.clone()),
                "status": frontmatter.get("status").cloned().unwrap_or_default(),
            },
            "actor": actor.clone(),
            "client": provenance.client.clone(),
            "changes": changes.clone(),
            "updatedClock": sequence,
        });
        if let Some(token) = provenance.token.clone() {
            payload
                .as_object_mut()
                .expect("mention event payload is an object")
                .insert(
                    "token".to_string(),
                    serde_json::to_value(token).map_err(|error| {
                        AppError::Server(format!("serialize activity token: {error}"))
                    })?,
                );
        }
        crate::handlers::kanban_events::persist(
            tx,
            &event_id,
            workspace_id,
            board_ref,
            Some(&doc.document_id),
            sequence,
            "mention.created",
            &actor,
            &changes,
            &payload,
        )
        .await?;
    }
    Ok(())
}

/// Publish/enqueue a card event after its document and durable log row commit.
/// These delivery paths remain best-effort; sequence pull is the recovery path.
pub(crate) async fn fire_card_webhook(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    event_sequences: &[i64],
) {
    for sequence in event_sequences {
        fire_card_event_by_sequence(pool, workspace_id, *sequence).await;
    }
}

/// Deliver the exact payload that committed with the document. Querying the
/// durable row avoids minting a second event id or recomputing a divergent diff
/// after commit.
async fn fire_card_event_by_sequence(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    sequence: i64,
) {
    let row = sqlx::query(
        "SELECT board_ref, event_type, payload FROM kanban_events WHERE workspace_id = ? AND sequence = ?",
    )
    .bind(workspace_id)
    .bind(sequence)
    .fetch_optional(pool)
    .await;
    let Ok(Some(row)) = row else {
        return;
    };
    let Ok(board_ref) = row.try_get::<String, _>("board_ref") else {
        return;
    };
    let Ok(event_type) = row.try_get::<String, _>("event_type") else {
        return;
    };
    let Ok(payload) = row.try_get::<serde_json::Value, _>("payload") else {
        return;
    };
    crate::board_events::global().publish(workspace_id, &board_ref, payload.to_string());
    crate::handlers::webhooks::enqueue_event(
        pool,
        workspace_id,
        Some(&board_ref),
        &event_type,
        payload,
    )
    .await;
}

async fn save_document_version_inner(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    user: &AuthUser,
    payload: CloudSaveDocumentRequest,
    source: &str,
) -> Result<SaveDocumentOutcome, AppError> {
    let relative_path = normalize_relative_markdown_path(&payload.relative_path)?;
    let content_hash = sha256_hex(&payload.content);
    let title = payload
        .title
        .as_deref()
        .filter(|v| !v.trim().is_empty())
        .map(str::to_string)
        .or_else(|| extract_title(&payload.content))
        .unwrap_or_else(|| relative_path.clone());

    let current = sqlx::query(
        r#"SELECT id, content, content_hash, current_version_id, updated_clock
           FROM documents WHERE workspace_id = ? AND relative_path = ?"#,
    )
    .bind(workspace_id)
    .bind(&relative_path)
    .fetch_optional(pool)
    .await?;

    if payload.create_only && current.is_some() {
        return Err(AppError::BadRequest(
            "document path already exists; retry with another path".to_string(),
        ));
    }
    if let Some(expected_document_id) = payload.document_id.as_deref() {
        let Some(row) = current.as_ref() else {
            return Err(AppError::NotFound);
        };
        let current_document_id: String = row.try_get("id")?;
        if current_document_id != expected_document_id {
            return Err(AppError::BadRequest(
                "documentId does not match relativePath".to_string(),
            ));
        }
    }

    if let Some(row) = current {
        // A path-only replay from a previous owner of this path is ambiguous,
        // even when the replacement happens to have the same content hash.
        if payload.document_id.is_none() && sqlx::query(
            "SELECT 1 FROM document_moves WHERE workspace_id=? AND from_path=?"
        ).bind(workspace_id).bind(&relative_path).fetch_optional(pool).await?.is_some() {
            return Err(AppError::Conflict("Path was reused. Sync and save by document ID.".into()));
        }
        let document_id: String = row.try_get("id")?;
        let cloud_hash: String = row.try_get("content_hash")?;
        let cloud_content: String = row.try_get("content")?;
        let parent_version_id: Option<String> = row.try_get("current_version_id")?;
        let base_matches = payload
            .base_content_hash
            .as_deref()
            .map(|h| h == cloud_hash)
            .unwrap_or(true);

        if !base_matches && cloud_hash != content_hash {
            if let Some(base_content) = payload.base_content.as_deref() {
                match smart_three_way_merge(base_content, &payload.content, &cloud_content) {
                    MergeResult::Merged(merged) => {
                        let saved = save_merged_document_with_outcome(
                            pool,
                            workspace_id,
                            user,
                            &document_id,
                            &relative_path,
                            &title,
                            &merged,
                            parent_version_id.as_deref(),
                            None,
                            Some(&cloud_hash),
                            source,
                        )
                        .await?;
                        return Ok(SaveDocumentOutcome::Saved(
                            saved.document,
                            MergeStatus::Merged,
                            false,
                            saved.event_sequences,
                        ));
                    }
                    MergeResult::Conflict { conflict_ranges } => {
                        let conflict = create_sync_conflict_with_ranges(
                            pool,
                            workspace_id,
                            &document_id,
                            &relative_path,
                            payload,
                            cloud_content,
                            Some(&conflict_ranges),
                        )
                        .await?;
                        return Ok(SaveDocumentOutcome::Conflict(conflict));
                    }
                }
            }
            let conflict = create_sync_conflict(
                pool,
                workspace_id,
                &document_id,
                &relative_path,
                payload,
                cloud_content,
            )
            .await?;
            return Ok(SaveDocumentOutcome::Conflict(conflict));
        }

        if cloud_hash == content_hash {
            // Re-check under a row lock before reporting an unchanged save. A
            // concurrent writer may have committed after the optimistic read
            // above; in that case returning the stale document would falsely
            // claim that the requested content is still current.
            let mut tx = pool.begin().await?;
            let confirmed = sqlx::query(
                r#"SELECT id, content, content_hash, current_version_id, updated_clock
                   FROM documents
                   WHERE workspace_id = ? AND relative_path = ?
                   FOR UPDATE"#,
            )
            .bind(workspace_id)
            .bind(&relative_path)
            .fetch_optional(&mut *tx)
            .await?;
            let Some(confirmed) = confirmed else {
                return Err(AppError::BadRequest(
                    "document changed while saving; retry".to_string(),
                ));
            };
            let confirmed_document_id: String = confirmed.try_get("id")?;
            let confirmed_hash: String = confirmed.try_get("content_hash")?;
            if confirmed_document_id != document_id || confirmed_hash != content_hash {
                return Err(AppError::BadRequest(
                    "document changed while saving; retry".to_string(),
                ));
            }
            let confirmed_content: String = confirmed.try_get("content")?;
            let confirmed_version_id: Option<String> =
                confirmed.try_get("current_version_id")?;
            let current_clock: i64 = confirmed.try_get("updated_clock")?;
            tx.commit().await?;
            return Ok(SaveDocumentOutcome::Saved(
                CloudDocument {
                    document_id,
                    relative_path,
                    title,
                    is_published: false,
                    content: confirmed_content,
                    content_hash: confirmed_hash,
                    version_id: confirmed_version_id.unwrap_or_default(),
                    updated_clock: current_clock,
                },
                MergeStatus::Unchanged,
                false,
                Vec::new(),
            ));
        }
        let saved = save_merged_document_with_outcome(
            pool,
            workspace_id,
            user,
            &document_id,
            &relative_path,
            &title,
            &payload.content,
            parent_version_id.as_deref(),
            None,
            Some(&cloud_hash),
            source,
        )
        .await?;
        return Ok(SaveDocumentOutcome::Saved(
            saved.document,
            MergeStatus::Accepted,
            false,
            saved.event_sequences,
        ));
    }

    ensure_workspace_budget(pool, workspace_id, &relative_path, &payload.content).await?;
    let mut tx = pool.begin().await?;
    let document_id = Uuid::new_v4().to_string();
    let version_id = Uuid::new_v4().to_string();
    let next_clock = next_workspace_clock(&mut tx, workspace_id).await?;
    // A stale path-based client must not recreate a moved note with its
    // pre-move sync base. Only a fresh create may reuse a vacated path.
    if payload.base_content_hash.is_some() || payload.base_content.is_some() {
        super::document_rename::check_vacated_path(&mut tx, workspace_id, &relative_path).await?;
    }
    let insert_result = sqlx::query(
        r#"INSERT INTO documents (id, workspace_id, relative_path, title, content_hash, content, updated_clock, current_version_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)"#,
    )
    .bind(&document_id)
    .bind(workspace_id)
    .bind(&relative_path)
    .bind(&title)
    .bind(&content_hash)
    .bind(&payload.content)
    .bind(next_clock)
    .bind(&version_id)
    .execute(&mut *tx)
    .await;
    match insert_result {
        Ok(_) => {}
        Err(sqlx::Error::Database(error)) if error.is_unique_violation() => {
            return Err(AppError::BadRequest(
                "document path already exists; retry with another path".to_string(),
            ));
        }
        Err(error) => return Err(error.into()),
    }
    insert_document_version(
        &mut tx,
        &version_id,
        workspace_id,
        &document_id,
        None,
        None,
        &user.id,
        source,
        &content_hash,
        &payload.content,
    )
    .await?;
    let doc = CloudDocument {
        document_id,
        relative_path,
        title,
        is_published: false,
        content: payload.content,
        content_hash,
        version_id,
        updated_clock: next_clock,
    };
    let event_sequences = persist_card_event(
        &mut tx,
        workspace_id,
        &doc,
        user,
        source,
        CardMutation::Created,
        None,
    )
    .await?;
    tx.commit().await?;

    Ok(SaveDocumentOutcome::Saved(
        doc,
        MergeStatus::Accepted,
        true,
        event_sequences,
    ))
}

pub async fn save_merged_document(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    user: &AuthUser,
    document_id: &str,
    relative_path: &str,
    title: &str,
    content: &str,
    parent_version_id: Option<&str>,
    base_version_id: Option<&str>,
    expected_content_hash: Option<&str>,
    source: &str,
) -> Result<CloudDocument, AppError> {
    Ok(save_merged_document_with_outcome(
        pool,
        workspace_id,
        user,
        document_id,
        relative_path,
        title,
        content,
        parent_version_id,
        base_version_id,
        expected_content_hash,
        source,
    )
    .await?
    .document)
}

pub(crate) struct MergedDocumentSave {
    pub document: CloudDocument,
    pub changed: bool,
    pub event_sequences: Vec<i64>,
}

pub(crate) async fn save_merged_document_with_outcome(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    user: &AuthUser,
    document_id: &str,
    relative_path: &str,
    title: &str,
    content: &str,
    parent_version_id: Option<&str>,
    base_version_id: Option<&str>,
    expected_content_hash: Option<&str>,
    source: &str,
) -> Result<MergedDocumentSave, AppError> {
    ensure_workspace_budget(pool, workspace_id, relative_path, content).await?;
    let content_hash = sha256_hex(content);
    let mut tx = pool.begin().await?;
    let version_id = Uuid::new_v4().to_string();
    let next_clock = next_workspace_clock(&mut tx, workspace_id).await?;

    // Lock and capture the accepted "before" Markdown inside the write
    // transaction. The resulting diff therefore cannot race a concurrent save.
    let current = sqlx::query(
        r#"SELECT title, is_published, content, content_hash,
                  COALESCE(current_version_id, id) AS version_id, updated_clock
           FROM documents
           WHERE id = ? AND workspace_id = ? AND BINARY relative_path = BINARY ?
           FOR UPDATE"#,
    )
    .bind(document_id)
    .bind(workspace_id)
    .bind(relative_path)
    .fetch_optional(&mut *tx)
    .await?
    .ok_or(AppError::NotFound)?;
    let previous_content: String = current.try_get("content")?;
    let current_hash: String = current.try_get("content_hash")?;
    if current_hash == content_hash {
        let existing = CloudDocument {
            document_id: document_id.to_string(),
            relative_path: relative_path.to_string(),
            title: current.try_get("title")?,
            is_published: current.try_get::<i8, _>("is_published").unwrap_or(0) != 0,
            content: previous_content,
            content_hash: current_hash,
            version_id: current.try_get("version_id")?,
            updated_clock: current.try_get("updated_clock")?,
        };
        // `next_workspace_clock` ran first to preserve the global lock order;
        // rollback makes an idempotent resolution consume neither clock nor event.
        tx.rollback().await?;
        return Ok(MergedDocumentSave {
            document: existing,
            changed: false,
            event_sequences: Vec::new(),
        });
    }
    if expected_content_hash.is_some_and(|expected| expected != current_hash.as_str()) {
        return Err(AppError::BadRequest(
            "document changed since it was read; retry".to_string(),
        ));
    }
    let updated = sqlx::query(
        r#"UPDATE documents SET title = ?, content_hash = ?, content = ?, updated_clock = ?, current_version_id = ?
           WHERE id = ? AND workspace_id = ?
             AND (? IS NULL OR content_hash = ?)"#,
    )
    .bind(title)
    .bind(&content_hash)
    .bind(content)
    .bind(next_clock)
    .bind(&version_id)
    .bind(document_id)
    .bind(workspace_id)
    .bind(expected_content_hash)
    .bind(expected_content_hash)
    .execute(&mut *tx)
    .await?;
    if updated.rows_affected() == 0 {
        return Err(AppError::BadRequest(
            "document changed since it was read; retry".to_string(),
        ));
    }
    insert_document_version(
        &mut tx,
        &version_id,
        workspace_id,
        document_id,
        parent_version_id,
        base_version_id,
        &user.id,
        source,
        &content_hash,
        content,
    )
    .await?;
    let doc = CloudDocument {
        document_id: document_id.to_string(),
        relative_path: relative_path.to_string(),
        title: title.to_string(),
        is_published: false,
        content: content.to_string(),
        content_hash,
        version_id,
        updated_clock: next_clock,
    };
    let event_sequences = persist_card_event(
        &mut tx,
        workspace_id,
        &doc,
        user,
        source,
        CardMutation::Updated,
        Some(&previous_content),
    )
    .await?;
    tx.commit().await?;

    Ok(MergedDocumentSave {
        document: doc,
        changed: true,
        event_sequences,
    })
}

pub(super) async fn insert_document_version(
    tx: &mut sqlx::Transaction<'_, sqlx::MySql>,
    version_id: &str,
    workspace_id: &str,
    document_id: &str,
    parent_version_id: Option<&str>,
    base_version_id: Option<&str>,
    author_user_id: &str,
    source: &str,
    content_hash: &str,
    content: &str,
) -> Result<(), AppError> {
    sqlx::query(
        r#"INSERT INTO document_versions (id, workspace_id, document_id, parent_version_id, base_version_id, author_user_id, source, content_hash, content)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"#,
    )
    .bind(version_id)
    .bind(workspace_id)
    .bind(document_id)
    .bind(parent_version_id)
    .bind(base_version_id)
    .bind(author_user_id)
    .bind(source)
    .bind(content_hash)
    .bind(content)
    .execute(&mut **tx)
    .await?;
    Ok(())
}

pub async fn next_workspace_clock(
    tx: &mut sqlx::Transaction<'_, sqlx::MySql>,
    workspace_id: &str,
) -> Result<i64, AppError> {
    let result = sqlx::query(
        r#"UPDATE workspaces
           SET sync_clock = LAST_INSERT_ID(sync_clock + 1),
               updated_at = updated_at
           WHERE id = ?"#,
    )
    .bind(workspace_id)
    .execute(&mut **tx)
    .await?;
    if result.rows_affected() == 0 {
        return Err(AppError::NotFound);
    }

    let row = sqlx::query("SELECT CAST(LAST_INSERT_ID() AS SIGNED) AS next_clock")
        .fetch_one(&mut **tx)
        .await?;
    Ok(row.try_get("next_clock")?)
}

pub async fn ensure_workspace_budget(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    relative_path: &str,
    next_content: &str,
) -> Result<(), AppError> {
    let row = sqlx::query(
        r#"SELECT COALESCE(w.storage_budget_bytes, 1073741824) AS budget,
                   CAST(COALESCE(SUM(CASE WHEN d.relative_path <> ? THEN d.content_bytes ELSE 0 END), 0) AS SIGNED) AS used_bytes
           FROM workspaces w
           LEFT JOIN documents d FORCE INDEX (idx_documents_usage) ON d.workspace_id = w.id
           WHERE w.id = ?
           GROUP BY w.id, w.storage_budget_bytes"#,
    )
    .bind(relative_path)
    .bind(workspace_id)
    .fetch_one(pool)
    .await?;
    let budget: i64 = row.try_get("budget")?;
    let used_bytes: i64 = row.try_get("used_bytes")?;
    let next_bytes = next_content.as_bytes().len() as i64;
    if used_bytes + next_bytes > budget {
        return Err(AppError::BadRequest(format!(
            "workspace storage budget exceeded: {} of {} bytes",
            used_bytes + next_bytes,
            budget
        )));
    }
    Ok(())
}

async fn create_sync_conflict(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    document_id: &str,
    relative_path: &str,
    payload: CloudSaveDocumentRequest,
    cloud_content: String,
) -> Result<SyncConflict, AppError> {
    create_sync_conflict_with_ranges(
        pool,
        workspace_id,
        document_id,
        relative_path,
        payload,
        cloud_content,
        None,
    )
    .await
}

async fn create_sync_conflict_with_ranges(
    pool: &sqlx::Pool<sqlx::MySql>,
    workspace_id: &str,
    document_id: &str,
    relative_path: &str,
    payload: CloudSaveDocumentRequest,
    cloud_content: String,
    conflict_ranges: Option<&Vec<crate::util::ConflictRange>>,
) -> Result<SyncConflict, AppError> {
    let conflict_id = Uuid::new_v4().to_string();
    let ranges_json: Option<serde_json::Value> = conflict_ranges.and_then(|ranges| {
        if ranges.is_empty() {
            None
        } else {
            serde_json::to_value(ranges).ok()
        }
    });
    let mut tx = pool.begin().await?;
    // Match the workspace -> document order used by save, rename and delete.
    sqlx::query("SELECT id FROM workspaces WHERE id=? FOR UPDATE")
        .bind(workspace_id)
        .fetch_one(&mut *tx)
        .await?;
    let locked = sqlx::query(
        "SELECT 1 FROM documents WHERE workspace_id=? AND id=? AND BINARY relative_path=BINARY ? AND content_hash=? FOR UPDATE",
    )
    .bind(workspace_id)
    .bind(document_id)
    .bind(relative_path)
    .bind(sha256_hex(&cloud_content))
    .fetch_optional(&mut *tx).await?;
    if locked.is_none() {
        return Err(AppError::Conflict("Document changed while recording a conflict. Sync again.".into()));
    }
    sqlx::query(
        r#"INSERT INTO sync_conflicts (id, workspace_id, document_id, relative_path, base_content, local_content, cloud_content, conflict_ranges)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)"#,
    )
    .bind(&conflict_id)
    .bind(workspace_id)
    .bind(document_id)
    .bind(relative_path)
    .bind(&payload.base_content)
    .bind(&payload.content)
    .bind(&cloud_content)
    .bind(&ranges_json)
    .execute(&mut *tx)
    .await?;
    tx.commit().await?;
    Ok(SyncConflict {
        conflict_id,
        relative_path: relative_path.to_string(),
        local_content: payload.content,
        cloud_content,
        base_content: payload.base_content,
        conflict_ranges: ranges_json,
    })
}
