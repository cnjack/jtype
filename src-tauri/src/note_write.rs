//! Guarded, same-directory replacement for named Markdown documents.
use std::fs;
use std::io::{self, Write};
use std::path::Path;
use std::sync::Mutex;

// Also order legacy IPC writes with guarded saves from other windows.
static WRITER: Mutex<()> = Mutex::new(());

pub fn save(path: &Path, content: &str, base: Option<&str>, create: bool) -> Result<bool, String> {
    if !super::workspace::is_markdown_path(path) {
        return Err("Expected a Markdown path".into());
    }
    let _lock = WRITER.lock().map_err(|e| e.to_string())?;
    if !create && base.is_none() {
        return super::workspace::write_markdown(path, content).map(|_| true);
    }
    write(path, content, base).map_err(|e| e.to_string())
}

fn write(path: &Path, content: &str, base: Option<&str>) -> io::Result<bool> {
    let dest = if base.is_none() {
        path.to_owned()
    } else {
        path.canonicalize()?
    };
    let parent = dest
        .parent()
        .ok_or_else(|| io::Error::other("Missing parent directory"))?;
    let mut tmp = tempfile::NamedTempFile::new_in(parent)?;
    tmp.write_all(content.as_bytes())?;
    if let Some(expected) = base {
        let file = fs::File::open(&dest)?;
        let metadata = file.metadata()?;
        if !metadata.is_file() || metadata.permissions().readonly() {
            return Err(io::Error::other("Read-only or invalid file"));
        }
        #[cfg(unix)]
        {
            use std::os::unix::fs::MetadataExt;
            if metadata.nlink() > 1 {
                return Err(io::Error::other(
                    "Multiple hard links. Save a separate copy.",
                ));
            }
        }
        tmp.as_file().set_permissions(metadata.permissions())?;
        #[cfg(target_os = "macos")]
        {
            use std::os::fd::AsRawFd;
            // Preserve the original ACL, Finder tags and extended attributes.
            // SAFETY: both open descriptors remain live throughout fcopyfile.
            if unsafe {
                libc::fcopyfile(
                    file.as_raw_fd(),
                    tmp.as_raw_fd(),
                    std::ptr::null_mut(),
                    libc::COPYFILE_ACL | libc::COPYFILE_XATTR,
                )
            } != 0
            {
                return Err(io::Error::last_os_error());
            }
        }
        tmp.as_file().sync_all()?;
        let disk = fs::read_to_string(&dest)?;
        if disk == content {
            return Ok(true);
        }
        if disk != expected {
            return Ok(false);
        }
        drop(file);
        replace(tmp, &dest, expected)?;
    } else {
        tmp.as_file().sync_all()?;
        tmp.persist_noclobber(dest).map_err(|e| e.error)?;
    }
    Ok(true)
}

#[cfg(any(target_os = "macos", target_os = "linux", windows))]
fn replace(tmp: tempfile::NamedTempFile, dest: &Path, expected: &str) -> io::Result<()> {
    // Keep the *actual* displaced file, even if another process replaced it
    // between our revision check and the atomic exchange.
    let path = tmp.into_temp_path();
    #[cfg(unix)]
    let old = {
        use std::{ffi::CString, os::unix::ffi::OsStrExt};
        let a = CString::new(path.as_os_str().as_bytes())?;
        let b = CString::new(dest.as_os_str().as_bytes())?;
        // SAFETY: live NUL-terminated filesystem paths, no borrowed outputs.
        #[cfg(target_os = "macos")]
        let result = unsafe { libc::renamex_np(a.as_ptr(), b.as_ptr(), libc::RENAME_SWAP) };
        #[cfg(target_os = "linux")]
        let result = unsafe {
            libc::renameat2(
                libc::AT_FDCWD,
                a.as_ptr(),
                libc::AT_FDCWD,
                b.as_ptr(),
                libc::RENAME_EXCHANGE,
            )
        };
        if result != 0 {
            return Err(io::Error::last_os_error());
        }
        path
    };
    #[cfg(windows)]
    let old = {
        use std::os::windows::ffi::OsStrExt;
        use windows_sys::Win32::Storage::FileSystem::ReplaceFileW;
        let wide = |p: &Path| p.as_os_str().encode_wide().chain([0]).collect::<Vec<_>>();
        let backup = path.with_extension("jtype-recovery");
        // SAFETY: wide paths are NUL terminated. ReplaceFile preserves ACLs.
        let ok = unsafe {
            ReplaceFileW(
                wide(dest).as_ptr(),
                wide(&path).as_ptr(),
                wide(&backup).as_ptr(),
                0,
                std::ptr::null(),
                std::ptr::null(),
            )
        };
        if ok == 0 {
            return Err(io::Error::last_os_error());
        }
        tempfile::TempPath::try_from_path(backup)?
    };
    if fs::read(&old).as_deref().ok() != Some(expected.as_bytes()) {
        let backup = old.to_path_buf();
        // Do not let a cleanup guard unlink the competing revision.
        std::mem::forget(old);
        let recovery = dest.with_file_name(format!(
            "{} (external-{}).md",
            dest.file_stem().unwrap_or_default().to_string_lossy(),
            backup.file_name().unwrap_or_default().to_string_lossy()
        ));
        let preserved = match fs::hard_link(&backup, &recovery) {
            Ok(()) => {
                let _ = fs::remove_file(&backup);
                recovery
            }
            Err(_) => backup,
        };
        return Err(io::Error::other(format!(
            "Concurrent edit. External copy preserved at {}",
            preserved.display()
        )));
    }
    Ok(())
}

#[cfg(not(any(target_os = "macos", target_os = "linux", windows)))]
fn replace(tmp: tempfile::NamedTempFile, dest: &Path, _: &str) -> io::Result<()> {
    tmp.persist(dest).map_err(|e| e.error)?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_one_concurrent_writer_wins() {
        let dir = tempfile::tempdir().unwrap();
        let file = dir.path().join("name.md");
        fs::write(&file, "A").unwrap();
        let results = std::thread::scope(|s| {
            let first = s.spawn(|| save(&file, "B", Some("A"), false));
            let second = s.spawn(|| save(&file, "C", Some("A"), false));
            [
                first.join().unwrap().unwrap(),
                second.join().unwrap().unwrap(),
            ]
        });
        assert_ne!(results[0], results[1]);
        assert_eq!(
            fs::read_to_string(file).unwrap(),
            if results[0] { "B" } else { "C" }
        );
    }

    #[cfg(any(target_os = "macos", target_os = "linux", windows))]
    #[test]
    fn edit_between_check_and_exchange_keeps_both_versions() {
        let dir = tempfile::tempdir().unwrap();
        let file = dir.path().join("name.md");
        let mut tmp = tempfile::NamedTempFile::new_in(dir.path()).unwrap();
        tmp.write_all(b"C").unwrap();
        fs::write(&file, "D").unwrap();
        assert!(replace(tmp, &file, "A").is_err());
        assert_eq!(fs::read_to_string(&file).unwrap(), "C");
        assert!(dir
            .path()
            .read_dir()
            .unwrap()
            .any(|f| fs::read(f.unwrap().path()).unwrap() == b"D"));
    }
}

/// Create only, including missing parents. Never follow a linked subdirectory.
pub fn create_note(
    root: &Path,
    relative: &str,
    content: &str,
    daily: bool,
    read_only: bool,
) -> Result<(), String> {
    let mut dest = root.canonicalize().map_err(|e| e.to_string())?;
    let mut parts = relative.split('/').peekable();
    if !relative.to_lowercase().ends_with(".md") {
        return Err("Expected a Markdown path".into());
    }
    while let Some(name) = parts.next() {
        if name.is_empty()
            || name.starts_with('.')
            || name.ends_with('.')
            || name.trim() != name
            || name.contains(['\\', ':'])
            || matches!(name.to_lowercase().as_str(), "target" | "node_modules")
        {
            return Err("Invalid vault note path".into());
        }
        dest.push(name);
        if parts.peek().is_some() {
            if !read_only {
                if let Err(error) = fs::create_dir(&dest) {
                    if error.kind() != io::ErrorKind::AlreadyExists {
                        return Err(error.to_string());
                    }
                }
            }
            let meta = fs::symlink_metadata(&dest).map_err(|e| e.to_string())?;
            if !meta.is_dir()
                || meta.is_symlink()
                || dest.canonicalize().map_err(|e| e.to_string())? != dest
            {
                return Err("Invalid vault note directory".into());
            }
        }
    }
    match fs::symlink_metadata(&dest) {
        Ok(meta) => {
            if !meta.is_file()
                || meta.is_symlink()
                || dest.canonicalize().map_err(|e| e.to_string())? != dest
            {
                return Err("Invalid note destination".into());
            }
            if daily || fs::read_to_string(&dest).map_err(|e| e.to_string())? == content {
                return Ok(());
            }
            Err("Target already exists.".into())
        }
        Err(e) if e.kind() == io::ErrorKind::NotFound && !read_only => {
            save(&dest, content, None, true).map(|_| ())
        }
        Err(e) => Err(e.to_string()),
    }
}

#[test]
fn vault_note_creation_is_exclusive_and_confined() {
    let root = tempfile::tempdir().unwrap();
    let create_note = |root: &Path, relative: &str, content: &str| {
        self::create_note(root, relative, content, false, false)
    };
    create_note(root.path(), "Daily/2026-12-31.md", "A").unwrap();
    assert!(create_note(root.path(), "Daily/2026-12-31.md", "B").is_err());
    assert_eq!(
        fs::read_to_string(root.path().join("Daily/2026-12-31.md")).unwrap(),
        "A"
    );
    for path in [
        "../Outside.md",
        "/Root.md",
        ".jtype/Hidden.md",
        "unrelated.board",
    ] {
        assert!(create_note(root.path(), path, "B").is_err());
    }
    #[cfg(unix)]
    {
        let other = tempfile::tempdir().unwrap();
        std::os::unix::fs::symlink(other.path(), root.path().join("link")).unwrap();
        assert!(create_note(root.path(), "link/file.md", "copy").is_err());
        assert!(!other.path().join("file.md").exists());
        fs::write(other.path().join("file.md"), "outside").unwrap();
        std::os::unix::fs::symlink(other.path().join("file.md"), root.path().join("file.md"))
            .unwrap();
        for path in ["link/file.md", "file.md"] {
            assert!(self::create_note(root.path(), path, "outside", true, false).is_err());
            assert!(self::create_note(root.path(), path, "outside", true, true).is_err());
        }
        assert!(self::create_note(root.path(), "Daily/2026-12-31.md", "B", true, true).is_ok());
        assert!(self::create_note(root.path(), "Other/day.md", "B", true, true).is_err());
        assert!(!root.path().join("Other").exists());
    }
}
