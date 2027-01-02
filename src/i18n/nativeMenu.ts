import { t } from "@lingui/core/macro";

// Tauri's built-in menu roles have generated IDs. Match their original
// names once on the host, including the Windows and macOS variants.
export function nativeMenuLabels() {
  return {
    "File": t({ context: "Native menu", message: "File" }),
    "Edit": t({ context: "Native menu", message: "Edit" }),
    "View": t({ context: "Native menu", message: "View" }),
    "Window": t({ context: "Native menu", message: "Window" }),
    "Help": t({ context: "Native menu", message: "Help" }),
    "About JType": t({ context: "Native menu", message: "About JType" }),
    "About": t({ context: "Native menu", message: "About" }),
    "Services": t({ context: "Native menu", message: "Services" }),
    "Hide": t({ context: "Native menu", message: "Hide" }),
    "Hide JType": t({ context: "Native menu", message: "Hide JType" }),
    "Hide Others": t({ context: "Native menu", message: "Hide Others" }),
    "Quit JType": t({ context: "Native menu", message: "Quit JType" }),
    "Quit": t({ context: "Native menu", message: "Quit" }),
    "Exit": t({ context: "Native menu", message: "Exit" }),
    "Close": t({ context: "Native menu", message: "Close" }),
    "Close tab": t`Close tab`,
    "Close Window": t({ context: "Native menu", message: "Close Window" }),
    "Undo": t({ context: "Native menu", message: "Undo" }),
    "Redo": t({ context: "Native menu", message: "Redo" }),
    "Cut": t({ context: "Native menu", message: "Cut" }),
    "Copy": t({ context: "Native menu", message: "Copy" }),
    "Paste": t({ context: "Native menu", message: "Paste" }),
    "Select All": t({ context: "Native menu", message: "Select All" }),
    "Toggle Full Screen": t({ context: "Native menu", message: "Toggle Full Screen" }),
    "Minimize": t({ context: "Native menu", message: "Minimize" }),
    "Zoom": t({ context: "Native menu", message: "Zoom" }),
    "Maximize": t({ context: "Native menu", message: "Maximize" }),
  };
}
