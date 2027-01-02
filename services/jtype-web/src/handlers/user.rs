use axum::{
    extract::{Path, State},
    http::{header, HeaderMap, StatusCode},
    Json,
};
use serde_json::{json, Value};
use sqlx::Row;

use crate::db::models::*;
use crate::error::AppError;
use crate::handlers::auth::create_scoped_session;
use crate::middleware::auth::extract_user;
use crate::util::{hash_password, sha256_hex, validate_password, verify_password};
use crate::AppState;

pub async fn get_profile(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<Json<ProfileResponse>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    let row = sqlx::query(
        r#"SELECT id, username, role, site_title,
                  display_name, email,
                  CASE WHEN email_verified_at IS NOT NULL THEN 1 ELSE 0 END AS email_verified,
                  CASE WHEN disabled_at IS NOT NULL THEN 1 ELSE 0 END AS is_disabled,
                  storage_budget_bytes
           FROM users WHERE id = ?"#,
    )
    .bind(&user.id)
    .fetch_one(&state.pool)
    .await?;

    Ok(Json(ProfileResponse {
        id: row.try_get("id")?,
        username: row.try_get("username")?,
        role: row.try_get("role")?,
        display_name: row.try_get("display_name").unwrap_or(None),
        email: row.try_get("email").unwrap_or(None),
        email_verified: row.try_get::<i64, _>("email_verified").unwrap_or(0) != 0,
        site_title: row.try_get("site_title")?,
        enabled: row.try_get::<i64, _>("is_disabled").unwrap_or(0) == 0,
        storage_budget_bytes: row.try_get("storage_budget_bytes").unwrap_or(1_073_741_824),
    }))
}

pub async fn update_profile(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(payload): Json<UpdateProfileRequest>,
) -> Result<Json<ProfileResponse>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;

    let mut tx = state.pool.begin().await?;
    if let Some(ref display_name) = payload.display_name {
        if display_name.len() > 255 {
            return Err(AppError::BadRequest("display name too long".to_string()));
        }
        sqlx::query("UPDATE users SET display_name = ? WHERE id = ?")
            .bind(display_name.trim())
            .bind(&user.id)
            .execute(&mut *tx)
            .await?;
    }

    if let Some(ref raw) = payload.email {
        let email = raw.trim().to_ascii_lowercase();
        if !email.is_empty()
            && (email.len() > 255
                || email.chars().any(char::is_whitespace)
                || !matches!(email.split_once('@'), Some((a,b)) if !a.is_empty() && !b.is_empty() && !b.contains('@')))
        {
            return Err(AppError::BadRequest("invalid email".to_string()));
        }
        let value = (!email.is_empty()).then_some(email);
        // MySQL null-safe equality also makes a repeated clear idempotent.
        let changed = sqlx::query(
            "UPDATE users SET email = ?, email_verified_at = NULL WHERE id = ? AND NOT (email <=> ?)",
        )
        .bind(&value)
        .bind(&user.id)
        .bind(&value)
        .execute(&mut *tx)
        .await
        .map_err(|e| match e {
            sqlx::Error::Database(db_err) if db_err.is_unique_violation() => {
                AppError::BadRequest("email already in use".to_string())
            }
            other => AppError::Database(other),
        })?;
        if changed.rows_affected() > 0 {
            expire_codes(&mut tx, &user.id).await?;
        }
    }
    tx.commit().await?;
    get_profile(State(state), headers).await
}

async fn expire_codes(tx: &mut sqlx::MySqlConnection, id: &str) -> Result<(), AppError> {
    for statement in [
        "UPDATE password_reset_tokens SET consumed_at = CURRENT_TIMESTAMP WHERE user_id = ? AND consumed_at IS NULL",
        "UPDATE login_otp_tokens SET consumed_at = CURRENT_TIMESTAMP WHERE user_id = ? AND consumed_at IS NULL",
        "UPDATE email_verification_tokens SET consumed_at = CURRENT_TIMESTAMP WHERE user_id = ? AND consumed_at IS NULL",
    ] {
        sqlx::query(statement).bind(id).execute(&mut *tx).await?;
    }
    Ok(())
}

pub async fn change_password(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(payload): Json<ChangePasswordRequest>,
) -> Result<StatusCode, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    if user.scope != "full" {
        return Err(AppError::Forbidden);
    }
    let current = current_token_hash(&headers).ok_or(AppError::Unauthorized)?;
    validate_password(&payload.new_password)?;
    if payload.current_password == payload.new_password {
        return Err(AppError::BadRequest("choose a different password".into()));
    }
    let old: String = sqlx::query_scalar("SELECT password_hash FROM users WHERE id = ?")
        .bind(&user.id)
        .fetch_one(&state.pool)
        .await?;
    // Run Argon2 outside the async executor and before taking any row locks.
    let (old, new) = tokio::task::spawn_blocking(move || {
        verify_password(&payload.current_password, &old)
            .map_err(|_| AppError::BadRequest("current password is incorrect".into()))?;
        Ok::<_, AppError>((old, hash_password(&payload.new_password)?))
    })
    .await
    .map_err(|_| AppError::Password)??;

    let mut tx = state.pool.begin().await?;
    let changed = sqlx::query(
        r#"UPDATE users u JOIN sessions s ON s.user_id = u.id
           SET u.password_hash = ?
           WHERE u.id = ? AND BINARY u.password_hash = ? AND u.disabled_at IS NULL
             AND s.token_hash = ? AND s.scope = 'full'
             AND (s.expires_at IS NULL OR s.expires_at > CURRENT_TIMESTAMP)"#,
    )
    .bind(new)
    .bind(&user.id)
    .bind(old)
    .bind(&current)
    .execute(&mut *tx)
    .await?;
    if changed.rows_affected() != 1 {
        return Err(AppError::Unauthorized);
    }
    expire_codes(&mut tx, &user.id).await?;
    for query in [
        "UPDATE oauth_device_codes SET consumed_at = CURRENT_TIMESTAMP WHERE user_id = ? AND consumed_at IS NULL",
        "UPDATE oauth_auth_codes SET consumed_at = CURRENT_TIMESTAMP WHERE user_id = ? AND consumed_at IS NULL",
    ] {
        sqlx::query(query).bind(&user.id).execute(&mut *tx).await?;
    }
    sqlx::query("DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?")
        .bind(&user.id)
        .bind(current)
        .execute(&mut *tx)
        .await?;
    tx.commit().await?;
    state.hub.disconnect_user(&user.id);
    Ok(StatusCode::NO_CONTENT)
}

pub async fn update_site_settings(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(payload): Json<UpdateSiteRequest>,
) -> Result<Json<ProfileResponse>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;

    if let Some(ref site_title) = payload.site_title {
        if site_title.trim().is_empty() || site_title.len() > 255 {
            return Err(AppError::BadRequest(
                "site title must be 1-255 chars".to_string(),
            ));
        }
        sqlx::query("UPDATE users SET site_title = ? WHERE id = ?")
            .bind(site_title.trim())
            .bind(&user.id)
            .execute(&state.pool)
            .await?;
    }

    get_profile(State(state), headers).await
}

pub async fn my_storage(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<Json<StorageUsageResponse>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;

    let budget: i64 = sqlx::query(
        "SELECT COALESCE(storage_budget_bytes, 1073741824) AS budget FROM users WHERE id = ?",
    )
    .bind(&user.id)
    .fetch_one(&state.pool)
    .await?
    .try_get("budget")?;

    let rows = sqlx::query(
        r#"SELECT w.id, w.name, w.storage_budget_bytes,
                   CAST(COALESCE(SUM(d.content_bytes), 0) AS SIGNED) AS used_bytes
           FROM workspaces w
           JOIN workspace_members m ON m.workspace_id = w.id AND m.user_id = ? AND m.status = 'active'
           LEFT JOIN documents d FORCE INDEX (idx_documents_usage) ON d.workspace_id = w.id
           GROUP BY w.id, w.name, w.storage_budget_bytes"#,
    )
    .bind(&user.id)
    .fetch_all(&state.pool)
    .await?;

    let mut total_used: i64 = 0;
    let workspaces: Vec<WorkspaceStorageItem> = rows
        .into_iter()
        .map(|row| {
            let used: i64 = row.try_get("used_bytes").unwrap_or(0);
            total_used += used;
            WorkspaceStorageItem {
                workspace_id: row.try_get("id").unwrap_or_default(),
                workspace_name: row.try_get("name").unwrap_or_default(),
                budget_bytes: row.try_get("storage_budget_bytes").unwrap_or(1_073_741_824),
                used_bytes: used,
            }
        })
        .collect();

    Ok(Json(StorageUsageResponse {
        total_budget_bytes: budget,
        total_used_bytes: total_used,
        workspaces,
    }))
}

pub async fn my_devices(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<Json<Vec<DeviceInfo>>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;

    let rows = sqlx::query(
        r#"SELECT sc.device_id, sc.workspace_id, w.name AS workspace_name,
                  sc.last_seen_clock, sc.updated_at
           FROM workspace_sync_cursors sc
           JOIN workspaces w ON w.id = sc.workspace_id
           JOIN workspace_members m ON m.workspace_id = w.id AND m.user_id = ? AND m.status = 'active'
           ORDER BY sc.updated_at DESC"#,
    )
    .bind(&user.id)
    .fetch_all(&state.pool)
    .await?;

    let devices = rows
        .into_iter()
        .map(|row| DeviceInfo {
            device_id: row.try_get("device_id").unwrap_or_default(),
            workspace_id: row.try_get("workspace_id").unwrap_or_default(),
            workspace_name: row.try_get("workspace_name").unwrap_or_default(),
            last_seen_clock: row.try_get("last_seen_clock").unwrap_or(0),
            updated_at: row.try_get::<String, _>("updated_at").unwrap_or_default(),
        })
        .collect();

    Ok(Json(devices))
}

// ── API / MCP tokens ──────────────────────────────────────────────────────

fn current_token_hash(headers: &HeaderMap) -> Option<String> {
    headers
        .get(header::AUTHORIZATION)
        .and_then(|v| v.to_str().ok())
        .and_then(|v| v.strip_prefix("Bearer "))
        .map(|t| sha256_hex(t.trim()))
}

/// List the caller's session tokens (login + MCP), without revealing the token
/// itself — only its hash id, scope, label, and lifetimes.
pub async fn list_tokens(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<Json<Value>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    let current = current_token_hash(&headers);
    let rows = sqlx::query(
        r#"SELECT token_hash, scope, label,
                  CAST(created_at AS CHAR) AS created_at,
                  CAST(expires_at AS CHAR) AS expires_at
           FROM sessions WHERE user_id = ? ORDER BY created_at DESC"#,
    )
    .bind(&user.id)
    .fetch_all(&state.pool)
    .await?;

    let tokens: Vec<Value> = rows
        .iter()
        .map(|r| {
            let hash: String = r.try_get("token_hash").unwrap_or_default();
            json!({
                "id": hash,
                "scope": r.try_get::<String, _>("scope").unwrap_or_else(|_| "full".into()),
                "label": r.try_get::<Option<String>, _>("label").unwrap_or(None),
                "createdAt": r.try_get::<String, _>("created_at").unwrap_or_default(),
                "expiresAt": r.try_get::<Option<String>, _>("expires_at").unwrap_or(None),
                "current": current.as_deref() == Some(hash.as_str()),
            })
        })
        .collect();
    Ok(Json(json!({ "tokens": tokens })))
}

/// Mint a new scoped `mcp` token for an AI client. Returns the token **once**.
/// Only a full-scope session may do this (an MCP token can't spawn more).
pub async fn create_token(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(payload): Json<Value>,
) -> Result<Json<Value>, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    if user.scope != "full" {
        return Err(AppError::Forbidden);
    }
    let label = payload
        .get("label")
        .and_then(|v| v.as_str())
        .map(|s| s.trim())
        .filter(|s| !s.is_empty())
        .unwrap_or("MCP token")
        .to_string();
    let ttl_days = payload.get("ttlDays").and_then(|v| v.as_i64()).unwrap_or(90).clamp(1, 365);
    let token =
        create_scoped_session(&state.pool, &user.id, "mcp", Some(ttl_days * 86400), Some(&label))
            .await?;
    Ok(Json(json!({
        "token": token,
        "scope": "mcp",
        "label": label,
        "ttlDays": ttl_days,
    })))
}

/// Revoke a token by its hash id. Full-scope only.
pub async fn revoke_token(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path(token_id): Path<String>,
) -> Result<StatusCode, AppError> {
    let user = extract_user(&state.pool, &headers).await?;
    if user.scope != "full" {
        return Err(AppError::Forbidden);
    }
    let res = sqlx::query("DELETE FROM sessions WHERE token_hash = ? AND user_id = ?")
        .bind(&token_id)
        .bind(&user.id)
        .execute(&state.pool)
        .await?;
    if res.rows_affected() == 0 {
        return Err(AppError::NotFound);
    }
    Ok(StatusCode::NO_CONTENT)
}
