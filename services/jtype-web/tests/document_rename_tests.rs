mod common;
use axum::{http::StatusCode, Router};
use serde_json::{json, Value};

struct Pair {
    app: Router,
    token: String,
    ws: String,
    note: Value,
    links: Value,
}

impl Pair {
    async fn new(app: Router) -> Self {
        let (token, _) = common::register_user(app.clone(), &common::uid()).await;
        let ws = common::create_workspace(app.clone(), &token, &common::wname()).await;
        common::save_doc(app.clone(), &token, &ws, "A.md", "# First").await;
        let note = common::save_doc(app.clone(), &token, &ws, "A.md", "# Second").await;
        let links =
            common::save_doc(app.clone(), &token, &ws, "Links.md", "[[A]] and `[[A]]`").await;
        Self {
            app,
            token,
            ws,
            note,
            links,
        }
    }
    fn plan(&self, to: &str) -> Value {
        let mut note = self.note.clone();
        note.as_object_mut().unwrap().remove("content");
        let mut links = self.links.clone();
        links["content"] = json!("[[B]] and `[[A]]`");
        json!({"documentId":note["documentId"],"fromRelativePath":"A.md","toRelativePath":to,"snapshot":[note,links]})
    }
    async fn req(&self, action: &str, body: Option<Value>) -> (StatusCode, Value) {
        common::req(
            self.app.clone(),
            if body.is_some() { "POST" } else { "GET" },
            &format!("/api/v1/workspaces/{}/{}", self.ws, action),
            Some(&self.token),
            body,
        )
        .await
    }
    async fn rename(&self, body: Value) -> (StatusCode, Value) {
        self.req("documents/rename", Some(body)).await
    }
    async fn read(&self, action: &str) -> Value {
        let (s, v) = self.req(action, None).await;
        assert_eq!(s, StatusCode::OK, "{v}");
        v
    }
    async fn pull(&self) -> Value {
        let (s, v) = self
            .req(
                "sync/pull",
                Some(json!({"sinceClock":self.links["updatedClock"]})),
            )
            .await;
        assert_eq!(s, StatusCode::OK, "{v}");
        v
    }
}

#[tokio::test]
async fn retains_identity_history_links_and_sync_move() {
    let (app, _pool) = common::setup().await;
    let p = Pair::new(app).await;
    let plan = p.plan("B.md");
    let (s, v) = p.rename(plan.clone()).await;
    assert_eq!(s, StatusCode::OK, "{v}");
    let id = p.note["documentId"].as_str().unwrap();
    let note = p.read(&format!("documents/{id}")).await;
    assert_eq!(note["relativePath"], "B.md");
    assert_eq!(note["content"], "# Second");
    assert_eq!(note["versionId"], p.note["versionId"]);
    assert_eq!(
        p.read(&format!("documents/{id}/versions"))
            .await
            .as_array()
            .unwrap()
            .len(),
        2
    );
    assert_eq!(p.read("trash").await, json!([]));
    let pull = p.pull().await;
    assert_eq!(pull["renamedPaths"][0]["documentId"], id);
    assert_eq!(pull["renamedPaths"][0]["toRelativePath"], "B.md");
    assert_eq!(pull["deletedPaths"][0]["relativePath"], "A.md");
    assert_eq!(pull["documents"][1]["content"], "[[B]] and `[[A]]`");
    assert_eq!(pull["documents"][1]["documentId"], p.links["documentId"]);
    assert_ne!(pull["documents"][1]["versionId"], p.links["versionId"]);
    assert_eq!(p.rename(plan).await.0, StatusCode::CONFLICT);
    let (s,_)=p.req("sync/push",Some(json!({"documents":[{"relativePath":"A.md","content":"stale","baseContentHash":p.note["contentHash"]}]}))).await;
    assert_eq!(s, StatusCode::CONFLICT);
    assert_eq!(p.read("documents").await.as_array().unwrap().len(), 2);
    common::save_doc(p.app.clone(), &p.token, &p.ws, "A.md", "# New").await;
    let pull = p.pull().await;
    assert_eq!(pull["renamedPaths"], json!([]));
    assert_eq!(pull["deletedPaths"], json!([]));
}

#[tokio::test]
async fn rejects_collisions_stale_snapshot_bad_paths_and_cross_workspace_id() {
    let (app, _pool) = common::setup().await;
    let p = Pair::new(app.clone()).await;
    let other = Pair::new(app).await;
    let initial = p.read("documents").await;
    for to in [
        "../unsafe.md",
        "target/L.md",
        "/.git/HEAD",
        ".JTYPE/A.md",
        "Docs//a.md",
        "C:\\x.md",
        "A.board",
    ] {
        assert_eq!(
            p.rename(p.plan(to)).await.0,
            StatusCode::BAD_REQUEST,
            "{to}"
        );
    }
    for to in ["Links.md", "links.md", "a.md"] {
        assert_eq!(p.rename(p.plan(to)).await.0, StatusCode::CONFLICT, "{to}");
    }
    for field in ["contentHash", "relativePath", "documentId"] {
        let mut stale = p.plan("B.md");
        stale["snapshot"][1][field] = other.note["documentId"].clone();
        assert_eq!(p.rename(stale).await.0, StatusCode::CONFLICT);
    }
    assert_eq!(p.rename(other.plan("B.md")).await.0, StatusCode::CONFLICT);
    assert_eq!(initial, p.read("documents").await);
    let plan = p.plan("B.md");
    common::save_doc(
        p.app.clone(),
        &p.token,
        &p.ws,
        "Links.md",
        "unrelated changes",
    )
    .await;
    assert_eq!(p.rename(plan).await.0, StatusCode::CONFLICT);
    assert_eq!(p.pull().await["renamedPaths"], json!([]));
    assert_eq!(p.read("documents").await[0]["relativePath"], "A.md");
    assert_eq!(p.read("trash").await, json!([]));
}

#[tokio::test]
async fn viewer_forbidden_and_two_competing_moves_cannot_both_commit() {
    let (app, _pool) = common::setup().await;
    let p = Pair::new(app.clone()).await;
    let (viewer, _) = common::register_user(app.clone(), &common::uid()).await;
    let (s, i) = p.req("invites", Some(json!({"role":"viewer"}))).await;
    assert_eq!(s, StatusCode::OK);
    let invite = i["inviteToken"].as_str().unwrap();
    assert_eq!(
        common::req(
            app.clone(),
            "POST",
            &format!("/api/v1/workspace-invites/{invite}/accept"),
            Some(&viewer),
            None
        )
        .await
        .0,
        StatusCode::OK
    );
    assert_eq!(
        common::req(
            app.clone(),
            "POST",
            &format!("/api/v1/workspaces/{}/documents/rename", p.ws),
            Some(&viewer),
            Some(p.plan("B.md"))
        )
        .await
        .0,
        StatusCode::FORBIDDEN
    );
    let (a, b) = tokio::join!(p.rename(p.plan("B.md")), p.rename(p.plan("B.md")));
    assert!(
        matches!(
            (a.0, b.0),
            (StatusCode::OK, StatusCode::CONFLICT) | (StatusCode::CONFLICT, StatusCode::OK)
        ),
        "{a:?} {b:?}"
    );
    assert_eq!(p.read("documents").await.as_array().unwrap().len(), 2);
    assert_eq!(p.pull().await["renamedPaths"].as_array().unwrap().len(), 1);
}

#[tokio::test]
async fn full_pull_replays_moves_and_old_writes_cannot_touch_a_reoccupied_path() {
    let (app, _pool) = common::setup().await;
    let p = Pair::new(app).await;
    assert_eq!(p.rename(p.plan("B.md")).await.0, StatusCode::OK);
    let (s, pull) = p.req("sync/pull", Some(json!({"sinceClock":0}))).await;
    assert_eq!(s, StatusCode::OK);
    assert_eq!(pull["renamedPaths"][0]["fromRelativePath"], "A.md");
    assert_eq!(pull["deletedPaths"], json!([]));
    let (status, _) = p.req("sync/push", Some(json!({
        "documents": [p.note.clone()]
    }))).await;
    assert_eq!(status, StatusCode::CONFLICT);
    let fresh = common::save_doc(p.app.clone(), &p.token, &p.ws, "A.md", "# Second").await;
    assert_ne!(fresh["documentId"], p.note["documentId"]);
    assert_eq!(fresh["contentHash"], p.note["contentHash"]);
    for item in [
        json!({"documents":[],"deletedPaths":[{"relativePath":"B.md"}]}),
        json!({"documents":[{"relativePath":"B.md","content":"late","baseContentHash":p.note["contentHash"]}]}),
        json!({"documents":[],"deletedPaths":[{"relativePath":"A.md"}]}),
        json!({"documents":[],"deletedPaths":[{"relativePath":"A.md","documentId":p.note["documentId"]}]}),
        json!({"documents":[{"relativePath":"A.md","content":"late","baseContentHash":p.note["contentHash"]}]}),
    ] {
        let (s, b) = p.req("sync/push", Some(item)).await;
        assert_eq!(s, StatusCode::CONFLICT, "{b}");
    }
    assert_eq!(p.read("trash").await, json!([]));
    let current = p
        .read(&format!(
            "documents/{}",
            fresh["documentId"].as_str().unwrap()
        ))
        .await;
    assert_eq!(current["content"], "# Second");
    let (s,b)=p.req("sync/push",Some(json!({"documents":[{"relativePath":"A.md","documentId":fresh["documentId"],"content":"fresh","baseContentHash":fresh["contentHash"]}]}))).await;
    assert_eq!(s, StatusCode::OK, "{b}");
    assert_eq!(p.req("sync/push",Some(json!({"documents":[],"deletedPaths":[{"relativePath":"A.md","documentId":fresh["documentId"]}]}))).await.0,StatusCode::OK);
}

#[tokio::test]
async fn card_move_uses_unique_clocks_and_refuses_file_directory_overlap() {
    let (app, _pool) = common::setup().await;
    let mut p = Pair::new(app).await;
    p.note = common::save_doc(
        p.app.clone(),
        &p.token,
        &p.ws,
        "A.md",
        "---\nboard: B\n---\n# A",
    )
    .await;
    p.links = common::save_doc(
        p.app.clone(),
        &p.token,
        &p.ws,
        "Links.md",
        "---\nboard: B\n---\n[[A]]",
    )
    .await;
    assert_eq!(
        p.rename(p.plan("Links.md/sub.md")).await.0,
        StatusCode::CONFLICT
    );
    assert_eq!(
        p.req("folders", Some(json!({"relativePath":"Existing.md/sub"})))
            .await
            .0,
        StatusCode::OK
    );
    assert_eq!(
        p.rename(p.plan("existing.md")).await.0,
        StatusCode::CONFLICT
    );
    let mut plan = p.plan("Folder/B.md");
    plan["snapshot"][1]["content"] = json!("---\nboard: B\n---\n[[Folder/B]]");
    let (s, v) = p.rename(plan).await;
    assert_eq!(s, StatusCode::OK, "{v}");
    assert_ne!(v[0]["updatedClock"], v[1]["updatedClock"]);
    assert_eq!(
        v[0]["updatedClock"],
        p.pull().await["renamedPaths"][0]["movedClock"]
    );
}
