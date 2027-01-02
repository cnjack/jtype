mod common;

use axum::http::StatusCode;
use serde_json::json;

#[tokio::test]
async fn get_profile_success() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let (status, body) = common::req(app, "GET", "/api/me/profile", Some(&token), None).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["username"].as_str().unwrap(), username);
    assert!(body["role"].as_str().is_some());
    assert!(body["siteTitle"].as_str().is_some());
}

#[tokio::test]
async fn get_profile_unauthorized() {
    let (app, _pool) = common::setup().await;
    let (status, _body) = common::req(app, "GET", "/api/me/profile", None, None).await;
    assert_eq!(status, StatusCode::UNAUTHORIZED);
}

#[tokio::test]
async fn update_profile_display_name() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let (status, body) = common::req(
        app,
        "PUT",
        "/api/me/profile",
        Some(&token),
        Some(json!({ "displayName": "Test Display" })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["displayName"].as_str().unwrap(), "Test Display");
}

#[tokio::test]
async fn update_profile_email() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let email = format!("{username}@example.com");
    let (status, body) = common::req(
        app,
        "PUT",
        "/api/me/profile",
        Some(&token),
        Some(json!({ "email": &email })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["email"].as_str().unwrap(), email);
}

#[tokio::test]
async fn update_profile_invalid_email() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let (status, _body) = common::req(
        app,
        "PUT",
        "/api/me/profile",
        Some(&token),
        Some(json!({ "email": "notanemail" })),
    )
    .await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
}

#[tokio::test]
async fn update_profile_clear_email() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let email = format!("{username}@example.com");

    // First set an email
    let (status, _) = common::req(
        app.clone(),
        "PUT",
        "/api/me/profile",
        Some(&token),
        Some(json!({ "email": &email })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);

    // Then clear it
    let (status, body) = common::req(
        app,
        "PUT",
        "/api/me/profile",
        Some(&token),
        Some(json!({ "email": "" })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert!(body["email"].is_null() || body["email"].as_str().map_or(true, |s| s.is_empty()));
}

#[tokio::test]
async fn update_site_title() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let (status, body) = common::req(
        app,
        "PUT",
        "/api/me/site",
        Some(&token),
        Some(json!({ "siteTitle": "My Awesome Site" })),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["siteTitle"].as_str().unwrap(), "My Awesome Site");
}

#[tokio::test]
async fn update_site_title_empty() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let (status, _body) = common::req(
        app,
        "PUT",
        "/api/me/site",
        Some(&token),
        Some(json!({ "siteTitle": "" })),
    )
    .await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
}

#[tokio::test]
async fn get_storage() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let (status, body) = common::req(app, "GET", "/api/me/storage", Some(&token), None).await;
    assert_eq!(status, StatusCode::OK);
    assert!(body["totalBudgetBytes"].is_number());
    assert!(body["totalUsedBytes"].is_number());
}

#[tokio::test]
async fn get_devices() {
    let (app, _pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let (status, body) = common::req(app, "GET", "/api/me/devices", Some(&token), None).await;
    assert_eq!(status, StatusCode::OK);
    assert!(body.is_array());
}

#[tokio::test]
async fn password_change_validates_and_revokes_other_sessions_and_reset_codes() {
    let (app, pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let second = common::login(app.clone(), &username).await;
    sqlx::query("INSERT INTO password_reset_tokens (token_hash,user_id,expires_at) SELECT SHA2(username,256),id,DATE_ADD(NOW(), INTERVAL 1 HOUR) FROM users WHERE username = ?")
        .bind(&username).execute(&pool).await.unwrap();
    let path = "/api/me/password";
    let change = |old: &str, new: &str| Some(json!({"currentPassword":old, "newPassword":new}));
    let valid = change("TestPass1!", "NewTestPass2!");
    assert_eq!(
        common::req(app.clone(), "POST", path, None, valid.clone())
            .await
            .0,
        StatusCode::UNAUTHORIZED
    );
    for invalid in [
        change("incorrect", "NewTestPass2!"),
        change("TestPass1!", "TestPass1!"),
        change("TestPass1!", "abc"),
    ] {
        assert_eq!(
            common::req(app.clone(), "POST", path, Some(&token), invalid)
                .await
                .0,
            StatusCode::BAD_REQUEST
        );
    }
    assert_eq!(
        common::req(app.clone(), "GET", "/api/me/profile", Some(&second), None)
            .await
            .0,
        StatusCode::OK
    );
    assert_eq!(
        common::req(app.clone(), "POST", path, Some(&token), valid)
            .await
            .0,
        StatusCode::NO_CONTENT
    );
    assert_eq!(
        common::req(app.clone(), "GET", "/api/me/profile", Some(&second), None)
            .await
            .0,
        StatusCode::UNAUTHORIZED
    );
    assert_eq!(
        common::req(app.clone(), "GET", "/api/me/profile", Some(&token), None)
            .await
            .0,
        StatusCode::OK
    );
    let active: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM password_reset_tokens WHERE token_hash=SHA2(?,256) AND consumed_at IS NULL").bind(&username).fetch_one(&pool).await.unwrap();
    assert_eq!(active, 0);
    for (password, status) in [
        ("TestPass1!", StatusCode::UNAUTHORIZED),
        ("NewTestPass2!", StatusCode::OK),
    ] {
        assert_eq!(
            common::req(
                app.clone(),
                "POST",
                "/api/login",
                None,
                Some(json!({"username": username, "password":password}))
            )
            .await
            .0,
            status
        );
    }
}

#[tokio::test]
async fn stable_username_and_same_email_keep_verification_and_failed_updates_are_atomic() {
    let (app, pool) = common::setup().await;
    let username = common::uid();
    let (token, _) = common::register_user(app.clone(), &username).await;
    let email = format!("{username}@example.com");
    sqlx::query("UPDATE users SET email=?,email_verified_at=NOW() WHERE username=?")
        .bind(&email)
        .bind(&username)
        .execute(&pool)
        .await
        .unwrap();
    let path = "/api/me/profile";
    let (status, profile) = common::req(
        app.clone(),
        "PUT",
        path,
        Some(&token),
        Some(json!({"username":"ignored","displayName":"Alice","email":email.to_uppercase()})),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(profile["username"], username);
    assert_eq!(profile["emailVerified"], true);
    assert_eq!(
        common::req(
            app.clone(),
            "PUT",
            path,
            Some(&token),
            Some(json!({"displayName":"discard", "email":"@invalid"}))
        )
        .await
        .0,
        StatusCode::BAD_REQUEST
    );
    let (_, persisted) = common::req(app.clone(), "GET", path, Some(&token), None).await;
    assert_eq!(persisted["displayName"], "Alice");
}
