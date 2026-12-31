//! Vault-local rename. The frontend supplies the exact revisions it previewed.
use serde::Deserialize;
use std::{fs, io, path::Path};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ReferenceEdit {
    relative_path: String,
    before: String,
    after: String,
}

fn move_new(source: &Path, dest: &Path) -> io::Result<()> {
    #[cfg(any(target_os = "linux", target_os = "macos"))]
    {
        use std::{ffi::CString, os::unix::ffi::OsStrExt};
        let a = CString::new(source.as_os_str().as_bytes())?;
        let b = CString::new(dest.as_os_str().as_bytes())?;
        // SAFETY: both bytestrings are valid for the duration of this call.
        #[cfg(target_os = "macos")]
        let result = unsafe { libc::renamex_np(a.as_ptr(), b.as_ptr(), libc::RENAME_EXCL) };
        #[cfg(target_os = "linux")]
        let result = unsafe {
            libc::renameat2(
                libc::AT_FDCWD,
                a.as_ptr(),
                libc::AT_FDCWD,
                b.as_ptr(),
                libc::RENAME_NOREPLACE,
            )
        };
        if result != 0 {
            return Err(io::Error::last_os_error());
        }
        Ok(())
    }
    #[cfg(windows)]
    {
        use std::os::windows::ffi::OsStrExt;
        let wide = |p: &Path| p.as_os_str().encode_wide().chain([0]).collect::<Vec<_>>();
        // SAFETY: the arguments are NUL-terminated. MoveFileW never replaces.
        let ok = unsafe {
            windows_sys::Win32::Storage::FileSystem::MoveFileW(
                wide(source).as_ptr(),
                wide(dest).as_ptr(),
            )
        };
        if ok == 0 {
            return Err(io::Error::last_os_error());
        }
        Ok(())
    }
    #[cfg(not(any(target_os = "macos", target_os = "linux", windows)))]
    {
        fs::hard_link(source, dest)?;
        fs::remove_file(source)
    }
}

fn checked(root: &Path, path: &str) -> Result<std::path::PathBuf, String> {
    if path.contains('\\')
        || path.split('/').any(|s| {
            matches!(
                s.to_ascii_lowercase().as_str(),
                "" | "." | ".." | ".jtype" | ".git" | "target" | "node_modules"
            )
        })
    {
        return Err(format!("Invalid or protected vault path: {path}"));
    }
    let joined = super::safe_join(root, path)?;
    let mut cursor = root.to_path_buf();
    for part in Path::new(path).components() {
        cursor.push(part);
        if cursor.is_symlink() {
            return Err(format!("Cannot edit protected or linked path: {path}"));
        }
    }
    Ok(joined)
}

pub fn validate(root: &Path, from: &str, to: &str, edits: &[ReferenceEdit]) -> Result<(), String> {
    let source = checked(root, from)?;
    let dest = checked(root, to)?;
    let markdown = super::workspace::is_markdown_path(&source);
    if markdown != super::workspace::is_markdown_path(&dest)
        || (!markdown && (source.extension() != dest.extension() || !edits.is_empty()))
    {
        return Err("Cannot change file type while renaming".into());
    }
    if !source.is_file() || dest.exists() {
        return Err(format!(
            "Missing source or destination already exists: {from} → {to}"
        ));
    }
    for edit in edits {
        let file = checked(root, &edit.relative_path)?;
        if !super::workspace::is_markdown_path(&file) {
            return Err("Only Markdown references can be updated".into());
        }
        if fs::read_to_string(&file).map_err(|e| e.to_string())? != edit.before {
            return Err(format!("File changed on disk: {}", edit.relative_path));
        }
    }
    Ok(())
}

pub fn rename(root: &Path, from: &str, to: &str, edits: &[ReferenceEdit]) -> Result<(), String> {
    validate(root, from, to, edits)?;
    let source = checked(root, from)?;
    let dest = checked(root, to)?;
    fs::create_dir_all(dest.parent().ok_or("Missing parent")?).map_err(|e| e.to_string())?;
    move_new(&source, &dest).map_err(|e| e.to_string())?;
    let write = |edit: &ReferenceEdit, reverse: bool| {
        if edit.before == edit.after {
            return Ok(());
        }
        let file = if edit.relative_path == from {
            &dest
        } else {
            &root.join(&edit.relative_path)
        };
        let (new, old) = if reverse {
            (&edit.before, &edit.after)
        } else {
            (&edit.after, &edit.before)
        };
        match super::note_write::save(file, new, Some(old), false) {
            Ok(true) => Ok(()),
            Ok(false) => Err(format!("File changed on disk: {}", edit.relative_path)),
            Err(reason) => Err(format!("{}: {reason}", edit.relative_path)),
        }
    };
    for (index, edit) in edits.iter().enumerate() {
        if let Err(error) = write(edit, false) {
            let mut errors = vec![error];
            for done in edits[..index].iter().rev() {
                if let Err(e) = write(done, true) {
                    errors.push(e);
                }
            }
            if let Err(e) = move_new(&dest, &source) {
                errors.push(format!("Could not restore {from}: {e}"));
            }
            return Err(errors.join("\n"));
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn refuses_unsafe_renames_and_undo_after_replacement() {
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        fs::write(root.join("B.md"), "replacement").unwrap();
        fs::write(root.join("A.pdf"), "pdf").unwrap();
        fs::write(root.join("B.pdf"), "other").unwrap();
        for bad in [
            "target/A.md",
            "node_modules/A.md",
            ".git/A.md",
            ".jtype/A.md",
            "../X.md",
            "./X.md",
            "a//X.md",
            "X.pdf",
        ] {
            assert!(rename(root, "B.md", bad, &[]).is_err());
        }
        assert!(rename(root, "A.pdf", "B.pdf", &[]).is_err());
        assert!(rename(root, "A.pdf", "A.md", &[]).is_err());
        let stale = ReferenceEdit {
            relative_path: "B.md".into(),
            before: "first".into(),
            after: "first".into(),
        };
        assert!(rename(root, "B.md", "A.md", &[stale]).is_err());
        assert_eq!(
            fs::read_to_string(root.join("B.md")).unwrap(),
            "replacement"
        );
        assert_eq!(fs::read_to_string(root.join("B.pdf")).unwrap(), "other");
    }

    #[test]
    fn cannot_clobber_dest_or_stale_reference() {
        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        fs::write(root.join("A.md"), "source").unwrap();
        fs::write(root.join("B.md"), "keep").unwrap();
        assert!(rename(root, "A.md", "B.md", &[]).is_err());
        assert_eq!(fs::read_to_string(root.join("B.md")).unwrap(), "keep");
        let mut change = ReferenceEdit {
            relative_path: "B.md".into(),
            before: "old".into(),
            after: "new".into(),
        };
        assert!(rename(root, "A.md", "C.md", &[change]).is_err());
        assert!(!root.join("C.md").exists());
        change = ReferenceEdit {
            relative_path: "B.md".into(),
            before: "keep".into(),
            after: "new".into(),
        };
        rename(root, "A.md", "C.md", &[change]).unwrap();
        assert_eq!(fs::read_to_string(root.join("C.md")).unwrap(), "source");
        assert_eq!(fs::read_to_string(root.join("B.md")).unwrap(), "new");
    }
}
