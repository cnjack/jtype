mod common;
use axum::http::StatusCode;
use serde_json::json;

#[tokio::test]
async fn create_workspace_success() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let (status, body) = common::req(
        app,
        "POST",
        "/api/v1/workspaces",
        Some(&token),
        Some(json!({ "name": common::wname() })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert!(body["id"].as_str().is_some());
    assert!(body["name"].as_str().is_some());
    assert_eq!(body["role"].as_str().unwrap(), "owner");
}

#[tokio::test]
async fn create_workspace_unauthenticated() {
    let (app, _pool) = common::setup().await;
    let (status, _body) = common::req(
        app,
        "POST",
        "/api/v1/workspaces",
        None,
        Some(json!({ "name": common::wname() })),
    )
    .await;
    assert_eq!(status, StatusCode::UNAUTHORIZED);
}

#[tokio::test]
async fn create_workspace_empty_name() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let (status, _body) = common::req(
        app,
        "POST",
        "/api/v1/workspaces",
        Some(&token),
        Some(json!({ "name": "   " })),
    )
    .await;
    assert!(
        status == StatusCode::BAD_REQUEST || status == StatusCode::UNPROCESSABLE_ENTITY,
        "expected 400 or 422, got {status}"
    );
}

#[tokio::test]
async fn list_workspaces_empty() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let (status, body) = common::req(app, "GET", "/api/v1/workspaces", Some(&token), None).await;
    assert_eq!(status, StatusCode::OK);
    assert!(
        body["workspaces"].as_array().is_some(),
        "expected workspaces array"
    );
    // A freshly registered user has no workspaces
    assert_eq!(body["workspaces"].as_array().unwrap().len(), 0);
}

#[tokio::test]
async fn list_workspaces_shows_owned() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let ws_name = common::wname();
    let ws_id = common::create_workspace(app.clone(), &token, &ws_name).await;
    let (status, body) = common::req(app, "GET", "/api/v1/workspaces", Some(&token), None).await;
    assert_eq!(status, StatusCode::OK);
    let workspaces = body["workspaces"].as_array().unwrap();
    let found = workspaces.iter().any(|w| w["id"].as_str() == Some(&ws_id));
    assert!(found, "created workspace should appear in list");
}

#[tokio::test]
async fn list_workspaces_unauthenticated() {
    let (app, _pool) = common::setup().await;
    let (status, _body) = common::req(app, "GET", "/api/v1/workspaces", None, None).await;
    assert_eq!(status, StatusCode::UNAUTHORIZED);
}

#[tokio::test]
async fn get_workspace_success() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let ws_id = common::create_workspace(app.clone(), &token, &common::wname()).await;
    let uri = format!("/api/v1/workspaces/{ws_id}");
    let (status, body) = common::req(app, "GET", &uri, Some(&token), None).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["id"].as_str().unwrap(), ws_id);
}

#[tokio::test]
async fn get_workspace_not_found() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let (status, _body) = common::req(
        app,
        "GET",
        "/api/v1/workspaces/nonexistent-workspace-id",
        Some(&token),
        None,
    )
    .await;
    assert!(
        status == StatusCode::NOT_FOUND || status == StatusCode::FORBIDDEN,
        "expected 404 or 403, got {status}"
    );
}

#[tokio::test]
async fn update_workspace_name() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let ws_id = common::create_workspace(app.clone(), &token, &common::wname()).await;
    let new_name = common::wname();
    let uri = format!("/api/v1/workspaces/{ws_id}");
    let (status, body) = common::req(
        app,
        "PUT",
        &uri,
        Some(&token),
        Some(json!({ "name": new_name })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["name"].as_str().unwrap(), new_name);
}

#[tokio::test]
async fn update_workspace_publish_title() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let ws_id = common::create_workspace(app.clone(), &token, &common::wname()).await;
    let pub_title = "My Published Site";
    let uri = format!("/api/v1/workspaces/{ws_id}");
    let (status, body) = common::req(
        app,
        "PUT",
        &uri,
        Some(&token),
        Some(json!({ "publishTitle": pub_title })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["publishTitle"].as_str().unwrap(), pub_title);
}

#[tokio::test]
async fn update_workspace_not_owner() {
    let (app, _pool) = common::setup().await;
    let (token1, _) = common::register_user(app.clone(), &common::uid()).await;
    let (token2, _) = common::register_user(app.clone(), &common::uid()).await;
    let ws_id = common::create_workspace(app.clone(), &token1, &common::wname()).await;
    let uri = format!("/api/v1/workspaces/{ws_id}");
    let (status, _body) = common::req(
        app,
        "PUT",
        &uri,
        Some(&token2),
        Some(json!({ "name": common::wname() })),
    )
    .await;
    assert!(
        status == StatusCode::FORBIDDEN || status == StatusCode::NOT_FOUND,
        "expected 403 or 404, got {status}"
    );
}

#[tokio::test]
async fn get_workspace_manifest_empty() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let ws_id = common::create_workspace(app.clone(), &token, &common::wname()).await;
    let uri = format!("/api/v1/workspaces/{ws_id}/manifest");
    let (status, body) = common::req(app, "GET", &uri, Some(&token), None).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["workspaceId"].as_str().unwrap(), ws_id);
    let docs = body["documents"]
        .as_array()
        .expect("documents should be an array");
    assert_eq!(docs.len(), 0);
}

#[tokio::test]
async fn get_workspace_manifest_unauthorized() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let ws_id = common::create_workspace(app.clone(), &token, &common::wname()).await;
    let uri = format!("/api/v1/workspaces/{ws_id}/manifest");
    let (status, _body) = common::req(app, "GET", &uri, None, None).await;
    assert_eq!(status, StatusCode::UNAUTHORIZED);
}

#[tokio::test]
async fn usage_matches_content_bytes_after_replacement_trash_and_restore() {
    let (app, _pool) = common::setup().await;
    let (token, _) = common::register_user(app.clone(), &common::uid()).await;
    let id = common::create_workspace(app.clone(), &token, &common::wname()).await;
    let url = format!("/api/v1/workspaces/{id}");
    let verify = |count: usize, bytes: usize| {
        let (app, token, id, url) = (app.clone(), token.clone(), id.clone(), url.clone());
        async move {
            let (status, ws) = common::req(app.clone(), "GET", &url, Some(&token), None).await;
            assert_eq!(status, StatusCode::OK);
            let (_, list) = common::req(app, "GET", "/api/v1/workspaces", Some(&token), None).await;
            let entry = list["workspaces"]
                .as_array()
                .unwrap()
                .iter()
                .find(|w| w["id"] == id)
                .unwrap();
            assert_eq!(entry, &ws);
            assert_eq!(ws["storageUsedBytes"], bytes);
            assert_eq!(ws["documentCount"], count);
        }
    };
    verify(0, 0).await;
    let code = "flowchart LR\nA --> B";
    common::save_doc(app.clone(), &token, &id, "map.mmd", code).await;
    let first = common::save_doc(app.clone(), &token, &id, "a.md", "abc").await;
    verify(1, code.len() + 3).await;
    let text = "轨道 🚆\n";
    let (status, _) = common::req(
        app.clone(),
        "POST",
        &format!("{url}/documents/save"),
        Some(&token),
        Some(json!({"relativePath":"a.md","title":"a","content":text,
                    "baseContentHash":first["contentHash"]})),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    verify(1, code.len() + text.len()).await;
    common::trash_doc(
        app.clone(),
        &token,
        &id,
        first["documentId"].as_str().unwrap(),
    )
    .await;
    verify(0, code.len()).await;
    let (_, trash) = common::req(
        app.clone(),
        "GET",
        &format!("{url}/trash"),
        Some(&token),
        None,
    )
    .await;
    let key = trash[0]["id"].as_str().unwrap();
    let (status, _) = common::req(
        app.clone(),
        "POST",
        &format!("{url}/trash/{key}/restore"),
        Some(&token),
        None,
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    verify(1, code.len() + text.len()).await;
}

#[tokio::test]
async fn usage_keeps_workspace_access_and_byte_limit() {
    let (app, pool) = common::setup().await;
    let (owner, _) = common::register_user(app.clone(), &common::uid()).await;
    let (other, username) = common::register_user(app.clone(), &common::uid()).await;
    let id = common::create_workspace(app.clone(), &owner, &common::wname()).await;
    let url = format!("/api/v1/workspaces/{id}");
    let text = "红🚆";
    sqlx::query("UPDATE workspaces SET storage_budget_bytes=? WHERE id=?")
        .bind(text.len() as i64)
        .bind(&id)
        .execute(&pool)
        .await
        .unwrap();
    let doc = common::save_doc(app.clone(), &owner, &id, "trip.md", text).await;
    let (status, _) = common::req(
        app.clone(),
        "POST",
        &format!("{url}/documents/save"),
        Some(&owner),
        Some(
            json!({"relativePath":"trip.md","title":"a","content":format!("{text}!"),
                    "baseContentHash":doc["contentHash"]}),
        ),
    )
    .await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
    let (_, read) = common::req(
        app.clone(),
        "GET",
        &format!("{url}/documents/{}", doc["documentId"].as_str().unwrap()),
        Some(&owner),
        None,
    )
    .await;
    assert_eq!(read["content"], text);
    let (status, _) = common::req(app.clone(), "GET", &url, Some(&other), None).await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    sqlx::query("INSERT INTO workspace_members(workspace_id,user_id,role,status) SELECT ?,id,'viewer','removed' FROM users WHERE username=?")
        .bind(&id).bind(&username).execute(&pool).await.unwrap();
    let (status, _) = common::req(app.clone(), "GET", &url, Some(&other), None).await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    let (_, list) = common::req(app.clone(), "GET", "/api/v1/workspaces", Some(&other), None).await;
    assert_eq!(list["workspaces"], json!([]));
}
