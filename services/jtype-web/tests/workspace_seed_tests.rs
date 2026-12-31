//! This case intentionally runs all database-wide repairs after inserting
//! a legacy workspace. Keep it out of the parallel membership tests.
mod common;

use common::get_user_id;
use sqlx::Row;

#[tokio::test]
async fn seed_promotes_first_admin_to_owner_when_owner_missing() {
    let (app, pool) = common::setup().await;
    let (token1, _) = common::register_user(app.clone(), &common::uid()).await;
    let (token2, _) = common::register_user(app.clone(), &common::uid()).await;
    let user1_id = get_user_id(app.clone(), &token1).await;
    let user2_id = get_user_id(app, &token2).await;
    let ws_id = uuid::Uuid::new_v4().to_string();
    let name = common::wname();

    sqlx::query(
        "INSERT INTO workspaces (id, user_id, owner_user_id, name, slug, publish_title) VALUES (?, NULL, NULL, ?, ?, ?)",
    )
    .bind(&ws_id)
    .bind(&name)
    .bind(&name)
    .bind(&name)
    .execute(&pool)
    .await
    .unwrap();

    sqlx::query(
        r#"INSERT INTO workspace_members (workspace_id, user_id, role, status, joined_at, created_at)
           VALUES (?, ?, 'admin', 'active', '2024-01-01 00:00:00', '2024-01-01 00:00:00')"#,
    )
    .bind(&ws_id)
    .bind(&user1_id)
    .execute(&pool)
    .await
    .unwrap();
    sqlx::query(
        r#"INSERT INTO workspace_members (workspace_id, user_id, role, status, joined_at, created_at)
           VALUES (?, ?, 'admin', 'active', '2024-01-02 00:00:00', '2024-01-02 00:00:00')"#,
    )
    .bind(&ws_id)
    .bind(&user2_id)
    .execute(&pool)
    .await
    .unwrap();

    jtype_web::db::migrations::run_all(&pool).await.unwrap();

    let owner_row = sqlx::query("SELECT owner_user_id FROM workspaces WHERE id = ?")
        .bind(&ws_id)
        .fetch_one(&pool)
        .await
        .unwrap();
    let owner_user_id: String = owner_row.try_get("owner_user_id").unwrap();
    assert_eq!(owner_user_id, user1_id);

    let rows = sqlx::query("SELECT user_id, role FROM workspace_members WHERE workspace_id = ?")
        .bind(&ws_id)
        .fetch_all(&pool)
        .await
        .unwrap();
    let user1_role: String = rows
        .iter()
        .find(|row| row.try_get::<String, _>("user_id").unwrap() == user1_id)
        .unwrap()
        .try_get("role")
        .unwrap();
    let user2_role: String = rows
        .iter()
        .find(|row| row.try_get::<String, _>("user_id").unwrap() == user2_id)
        .unwrap()
        .try_get("role")
        .unwrap();
    assert_eq!(user1_role, "owner");
    assert_eq!(user2_role, "admin");
}
