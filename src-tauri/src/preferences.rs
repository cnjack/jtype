#[cfg(not(target_os = "macos"))]
use tauri::menu::Submenu;
#[cfg(target_os = "macos")]
use tauri::menu::{MenuItemKind, PredefinedMenuItem};
use tauri::{
    menu::{Menu, MenuItem},
    AppHandle, Emitter, Manager, WebviewUrl, WebviewWindowBuilder, WindowEvent,
};

struct PreferencesItem(MenuItem<tauri::Wry>);

// The window title and menu live outside React. Keep them in sync without
// opening, focusing or recreating the preferences window.
#[tauri::command]
pub fn update_settings_language(app: AppHandle, label: String) -> Result<(), String> {
    if let Some(item) = app.try_state::<PreferencesItem>() {
        item.0
            .set_text(format!("{label}…"))
            .map_err(|e| e.to_string())?;
    }
    if let Some(window) = app.get_webview_window("preferences") {
        window
            .set_title(&format!("{label} – JType"))
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}

pub fn install(app: &AppHandle) -> tauri::Result<()> {
    let menu = Menu::default(app)?;
    let settings = MenuItem::with_id(
        app,
        "jtype.settings",
        "Settings…",
        true,
        Some("CmdOrCtrl+,"),
    )?;
    #[cfg(target_os = "macos")]
    if let Some(MenuItemKind::Submenu(application)) = menu.items()?.first() {
        application.insert_items(&[&settings, &PredefinedMenuItem::separator(app)?], 2)?;
    }
    #[cfg(not(target_os = "macos"))]
    menu.prepend(&Submenu::with_items(app, "JType", true, &[&settings])?)?;
    app.set_menu(menu)?;
    app.manage(PreferencesItem(settings));
    app.on_menu_event(|app, event| {
        if event.id().as_ref() == "jtype.settings" {
            let _ = app.emit_to("main", "open-preferences", ());
        }
    });
    if let Some(main) = app.get_webview_window("main") {
        let handle = app.clone();
        main.on_window_event(move |event| {
            if matches!(event, WindowEvent::Destroyed) {
                if let Some(settings) = handle.get_webview_window("preferences") {
                    let _ = settings.close();
                }
            }
        });
    }
    Ok(())
}

// Keep the main window's vault, unsaved buffer and auth session in the main webview.
#[tauri::command]
pub async fn open_settings_window(app: AppHandle, title: String) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("preferences") {
        window.set_title(&title).map_err(|e| e.to_string())?;
        window.unminimize().map_err(|e| e.to_string())?;
        window.show().map_err(|e| e.to_string())?;
        window.set_focus().map_err(|e| e.to_string())?;
        return Ok(());
    }
    let window =
        WebviewWindowBuilder::new(&app, "preferences", WebviewUrl::App("index.html".into()))
            .title(title)
            .inner_size(1060., 820.)
            .min_inner_size(580., 460.)
            .center()
            .build()
            .map_err(|e| e.to_string())?;
    window.on_window_event(move |event| {
        if matches!(event, WindowEvent::Destroyed) {
            let _ = app.emit_to("main", "settings-closed", ());
        }
    });
    Ok(())
}

#[tauri::command]
pub async fn close_settings_window(app: AppHandle) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("preferences") {
        window.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}

// Keep this route narrower than general event emission. The main webview
// owns the authenticated session and resolves IDs against its live state.
#[derive(Clone, serde::Serialize, serde::Deserialize)]
#[serde(tag = "kind", rename_all = "camelCase", deny_unknown_fields)]
pub enum SettingsRequest {
    Ready,
    Endpoint { scope: String, url: String },
    Login { scope: String, url: String },
    Cancel { scope: String },
    Reopen { scope: String },
    Logout { scope: String },
    Sync { scope: String },
    Start { scope: String },
    Disconnect { scope: String },
    Bind { scope: String, id: String },
}

#[tauri::command]
pub fn settings_account_request(
    window: tauri::WebviewWindow,
    request: SettingsRequest,
) -> Result<(), String> {
    if window.label() != "preferences" {
        return Err("Only the settings window may send account requests".into());
    }
    window
        .emit_to("main", "settings-account-request", request)
        .map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    use super::SettingsRequest;
    use serde_json::{from_value, json};

    #[test]
    fn accepts_only_scoped_settings_actions() {
        assert!(from_value::<SettingsRequest>(json!({"kind":"bind","scope":"a","id":"b"})).is_ok());
        for invalid in [
            json!({"kind":"logout"}),
            json!({"kind":"bind","scope":"a"}),
            json!({"kind":"sync","scope":"a","token":"ignored"}),
            json!({"kind":"write_file","scope":"a"}),
        ] {
            assert!(from_value::<SettingsRequest>(invalid).is_err());
        }
    }
}
