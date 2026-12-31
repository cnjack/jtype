#[cfg(not(target_os = "macos"))]
use tauri::menu::Submenu;
#[cfg(target_os = "macos")]
use tauri::menu::{MenuItemKind, PredefinedMenuItem};
use tauri::{
    menu::{Menu, MenuItem},
    AppHandle, Emitter, Manager, WebviewUrl, WebviewWindowBuilder, WindowEvent,
};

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
        return window
            .emit("show-appearance", ())
            .map_err(|e| e.to_string());
    }
    WebviewWindowBuilder::new(&app, "preferences", WebviewUrl::App("index.html".into()))
        .title(title)
        .inner_size(1060., 820.)
        .min_inner_size(580., 460.)
        .center()
        .build()
        .map(|_| ())
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn close_settings_window(app: AppHandle, section: Option<String>) -> Result<(), String> {
    if let Some(id) = section {
        if !matches!(id.as_str(), "account" | "workspace" | "cli") {
            return Err("Invalid settings page".into());
        }
        if let Some(main) = app.get_webview_window("main") {
            main.unminimize().map_err(|e| e.to_string())?;
            main.set_focus().map_err(|e| e.to_string())?;
            main.emit("settings-section", id)
                .map_err(|e| e.to_string())?;
        }
    }
    if let Some(window) = app.get_webview_window("preferences") {
        window.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}
