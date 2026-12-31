use axum::http::{header, HeaderMap};

/// Only the navigation and empty states belong to JType. Published notes,
/// titles, slugs and site branding always come from the author.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum SiteLanguage {
    #[default]
    En,
    Zh,
    Ja,
    Ko,
}

impl SiteLanguage {
    pub fn from_headers(headers: &HeaderMap) -> Self {
        let mut best = Self::En;
        let mut weight = 0.0;
        for value in headers.get_all(header::ACCEPT_LANGUAGE) {
            let Ok(list) = value.to_str() else { continue };
            for item in list.split(',') {
                let mut parts = item.split(';');
                let tag = parts.next().unwrap_or_default().trim().to_ascii_lowercase();
                let language = match tag.split('-').next().unwrap_or_default() {
                    "zh" => Self::Zh,
                    "ja" => Self::Ja,
                    "ko" => Self::Ko,
                    "en" => Self::En,
                    _ => continue,
                };
                let q = parts
                    .find_map(|s| s.trim().strip_prefix("q="))
                    .map_or(1.0, |s| s.parse::<f32>().unwrap_or(0.0));
                if q > weight && q <= 1.0 {
                    best = language;
                    weight = q;
                }
            }
        }
        best
    }

    pub(super) fn tag(self) -> &'static str {
        match self {
            Self::En => "en",
            Self::Zh => "zh-Hans",
            Self::Ja => "ja",
            Self::Ko => "ko",
        }
    }

    pub fn preview(self) -> &'static str {
        match self {
            Self::En => "Preview",
            Self::Zh => "预览",
            Self::Ja => "プレビュー",
            Self::Ko => "미리보기",
        }
    }

    pub(super) fn select_page(self) -> &'static str {
        match self {
            Self::En => "Select a page to begin.",
            Self::Zh => "请选择页面开始阅读。",
            Self::Ja => "ページを選んでください。",
            Self::Ko => "페이지를 선택하세요.",
        }
    }

    pub(super) fn empty(self) -> &'static str {
        match self {
            Self::En => "No published workspaces yet.",
            Self::Zh => "还没有已发布的工作区。",
            Self::Ja => "公開済みのワークスペースはまだありません。",
            Self::Ko => "아직 게시된 작업 공간이 없습니다.",
        }
    }

    pub(super) fn pages(self, n: i64, published: bool) -> String {
        match (self, published) {
            (Self::En, _) => format!(
                "{n} {}page{}",
                if published { "published " } else { "" },
                if n == 1 { "" } else { "s" }
            ),
            (Self::Zh, true) => format!("已发布 {n} 个页面"),
            (Self::Zh, false) => format!("{n} 个页面"),
            (Self::Ja, true) => format!("{n} ページ公開中"),
            (Self::Ja, false) => format!("{n} ページ"),
            (Self::Ko, true) => format!("게시된 페이지 {n}개"),
            (Self::Ko, false) => format!("페이지 {n}개"),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn language_uses_supported_tags_and_weights() {
        for (value, expected) in [
            ("de,zh-CN;q=0.6,en;q=0.3", SiteLanguage::Zh),
            ("zh;q=0,KO-kr,ja", SiteLanguage::Ko),
            ("zh;q=0.3,ja-JP;q=0.7", SiteLanguage::Ja),
            ("fr,zh;q=0", SiteLanguage::En),
        ] {
            let mut headers = HeaderMap::new();
            headers.insert(header::ACCEPT_LANGUAGE, value.parse().unwrap());
            assert_eq!(SiteLanguage::from_headers(&headers), expected);
        }
    }
}
