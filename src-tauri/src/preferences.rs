use std::collections::HashMap;
use tauri::menu::{MenuItemKind, PredefinedMenuItem, Submenu};
use tauri::{
    menu::{Menu, MenuItem},
    AppHandle, Emitter, Manager, WebviewUrl, WebviewWindowBuilder, WindowEvent,
};

// Capture Tauri's original labels once. The same command can occur in
// multiple submenus, and reading its current text after a switch loses the key.
// Keep the native items so their roles, shortcuts and IDs do not change.
struct NativeMenu {
    settings: MenuItem<tauri::Wry>,
    closing: Vec<(&'static str, MenuItem<tauri::Wry>)>,
    groups: Vec<(String, Submenu<tauri::Wry>)>,
    actions: Vec<(String, PredefinedMenuItem<tauri::Wry>)>,
}

impl NativeMenu {
    fn capture(
        _app: &AppHandle,
        menu: &Menu<tauri::Wry>,
        settings: MenuItem<tauri::Wry>,
    ) -> tauri::Result<Self> {
        let mut groups = Vec::new();
        let mut actions = Vec::new();
        #[allow(unused_mut)]
        let mut closing = Vec::new();
        for item in menu.items()? {
            if let MenuItemKind::Submenu(group) = item {
                for (_position, child) in group.items()?.into_iter().enumerate() {
                    if let MenuItemKind::Predefined(action) = child {
                        let text = action.text()?;
                        // macOS installs Cmd+W in both File and Window. Route only
                        // the former through the document host. Red close stays native.
                        #[cfg(target_os = "macos")]
                        if text == "Close Window" {
                            let (id, title, shortcut) = if closing.is_empty() {
                                ("jtype.close-tab", "Close tab", "Cmd+W")
                            } else {
                                ("jtype.close-window", "Close Window", "Cmd+Shift+W")
                            };
                            let button = MenuItem::with_id(_app, id, title, true, Some(shortcut))?;
                            group.remove(&action)?;
                            group.insert(&button, _position)?;
                            closing.push((title, button));
                            continue;
                        }
                        if !text.is_empty() {
                            actions.push((text, action));
                        }
                    }
                }
                groups.push((group.text()?, group));
            }
        }
        Ok(Self {
            settings,
            groups,
            closing,
            actions,
        })
    }

    fn translate(&self, settings: &str, labels: &HashMap<String, String>) -> tauri::Result<()> {
        self.settings.set_text(format!("{settings}…"))?;
        for (original, action) in &self.closing {
            if let Some(text) = labels.get(*original) {
                action.set_text(text)?;
            }
        }
        for (original, group) in &self.groups {
            if let Some(text) = menu_label(original, labels) {
                group.set_text(text)?;
            }
        }
        for (original, action) in &self.actions {
            if let Some(text) = menu_label(original, labels) {
                action.set_text(text)?;
            }
        }
        Ok(())
    }
}

fn menu_label(original: &str, labels: &HashMap<String, String>) -> Option<String> {
    // Muda marks Windows access keys with '&' and appends the localized
    // application name on macOS. Preserve the mnemonic even in CJK labels.
    let clean = original.replace('&', "");
    let key = match clean.as_str() {
        "Hide Others" => "Hide Others",
        s if s.starts_with("Hide ") => "Hide JType",
        s if s.starts_with("Quit ") => "Quit JType",
        s if s.starts_with("About ") => "About JType",
        s => s,
    };
    let text = labels.get(key)?;
    if text == key {
        return Some(original.to_owned());
    }
    match original.split_once('&').and_then(|(_, s)| s.chars().next()) {
        Some(c) => Some(format!("{text} (&{})", c.to_ascii_uppercase())),
        None => Some(text.clone()),
    }
}

// The window title and menu live outside React. Keep them in sync without
// opening, focusing or recreating the preferences window.
#[tauri::command]
pub fn update_settings_language(
    app: AppHandle,
    label: String,
    labels: HashMap<String, String>,
) -> Result<(), String> {
    if let Some(menu) = app.try_state::<NativeMenu>() {
        menu.translate(&label, &labels).map_err(|e| e.to_string())?;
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
    let native = NativeMenu::capture(app, &menu, settings)?;
    app.set_menu(menu)?;
    app.manage(native);
    app.on_menu_event(|app, event| {
        if event.id().as_ref() == "jtype.settings" {
            let _ = app.emit_to("main", "open-preferences", ());
        } else if matches!(
            event.id().as_ref(),
            "jtype.close-tab" | "jtype.close-window"
        ) {
            for window in app.webview_windows().values() {
                if window.is_focused().unwrap_or(false) {
                    if window.label() == "main" && event.id().as_ref() == "jtype.close-tab" {
                        let _ = window.emit("close-current-tab", ());
                    } else {
                        let _ = window.close();
                    }
                    break;
                }
            }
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
    VerifyEmail { scope: String },
    Security { scope: String },
    Profile { scope: String },
    SaveProfile { scope: String, name: String, email: String },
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
    use super::{menu_label, HashMap, SettingsRequest};
    use serde_json::{from_value, json};

    #[test]
    fn localizes_native_commands_without_losing_access_keys() {
        let labels = HashMap::from([
            ("Copy".into(), "复制".into()),
            ("Hide".into(), "隐藏".into()),
            ("Hide JType".into(), "隐藏 JType".into()),
            ("Hide Others".into(), "隐藏其他应用".into()),
            ("Cut".into(), "Cut".into()),
        ]);
        assert_eq!(menu_label("&Copy", &labels).as_deref(), Some("复制 (&C)"));
        assert_eq!(menu_label("Copy", &labels).as_deref(), Some("复制"));
        assert_eq!(menu_label("Hide", &labels).as_deref(), Some("隐藏"));
        assert_eq!(
            menu_label("Hide JType Dev", &labels).as_deref(),
            Some("隐藏 JType")
        );
        assert_eq!(
            menu_label("Hide Others", &labels).as_deref(),
            Some("隐藏其他应用")
        );
        assert_eq!(menu_label("Cu&t", &labels).as_deref(), Some("Cu&t"));
        assert!(menu_label("Unknown", &labels).is_none());
    }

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
