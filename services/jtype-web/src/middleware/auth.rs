use axum::http::{header, HeaderMap};
use sqlx::{MySql, Pool, Row, ValueRef};

use crate::db::models::AuthUser;
use crate::error::AppError;
use crate::util::sha256_hex;

pub async fn extract_user(pool: &Pool<MySql>, headers: &HeaderMap) -> Result<AuthUser, AppError> {
    authenticate(pool, bearer_token(headers)?).await
}

/// Keep the authenticated read on one checkout. Validate the header before
/// waiting for the pool, and query the session on every request.
pub async fn authenticated_reader(
    pool: &Pool<MySql>,
    headers: &HeaderMap,
) -> Result<(AuthUser, sqlx::pool::PoolConnection<MySql>), AppError> {
    let token = bearer_token(headers)?;
    let mut conn = pool.acquire().await?;
    let user = authenticate(&mut *conn, token).await?;
    Ok((user, conn))
}

async fn authenticate(db: impl sqlx::MySqlExecutor<'_>, token: &str) -> Result<AuthUser, AppError> {
    let token_hash = sha256_hex(token);
    let row = sqlx::query(
        r#"SELECT u.id, u.username, u.role, u.disabled_at, s.scope, s.label AS session_label
           FROM sessions s
           JOIN users u ON u.id = s.user_id
           WHERE s.token_hash = ?
             AND (s.expires_at IS NULL OR s.expires_at > CURRENT_TIMESTAMP)"#,
    )
    .bind(token_hash)
    .fetch_optional(db)
    .await?
    .ok_or(AppError::Unauthorized)?;

    if !row.try_get_raw("disabled_at")?.is_null() {
        return Err(AppError::Forbidden);
    }

    Ok(AuthUser {
        id: row.try_get("id")?,
        username: row.try_get("username")?,
        role: row.try_get("role")?,
        // Fail closed: a scope read failure must deny, never escalate to `full`.
        scope: row.try_get("scope")?,
        session_label: row.try_get("session_label")?,
    })
}

pub fn require_admin(user: &AuthUser) -> Result<(), AppError> {
    // Admin endpoints require a full-scope session; MCP/agent tokens are barred
    // from privilege escalation even when the user is an admin.
    if user.role == "admin" && user.scope == "full" {
        Ok(())
    } else {
        Err(AppError::Forbidden)
    }
}

fn bearer_token(headers: &HeaderMap) -> Result<&str, AppError> {
    let value = headers
        .get(header::AUTHORIZATION)
        .and_then(|v| v.to_str().ok())
        .ok_or(AppError::Unauthorized)?;
    value
        .strip_prefix("Bearer ")
        .filter(|t| !t.trim().is_empty())
        .ok_or(AppError::Unauthorized)
}
