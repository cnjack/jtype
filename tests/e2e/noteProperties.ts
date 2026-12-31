import { expect, test, type Page } from "@playwright/test";

export async function checkNoteProperties(page: Page, web: boolean) {
  const editor = page.locator("#editor");
  const doc = "---\nowner: Lin # keep\ntags:\n  - a\n  - b\naliases:\n  - 春季发布\n---\n\n    code\n";
  await editor.fill(doc);
  if (web) await page.getByRole("button", { name: "Document info", exact: true }).click();
  const panel = page.locator("#properties-panel");
  await expect(panel.getByLabel("Tags", { exact: true })).toBeDisabled();
  await panel.getByLabel("Title", { exact: true }).fill("Spring Launch");
  const expected = doc.replace("春季发布\n", "春季发布\ntitle: Spring Launch\n");
  await expect(editor).toHaveValue(expected);
  await page.keyboard.press("Control+s");
  if (web) await expect(page.getByRole("button", { name: "No unsaved changes" })).toBeVisible();
  else await expect.poll(() => page.evaluate(() => window.__E2E_FS__["C:/workspace/intro.md"])).toBe(expected);
  await page.screenshot({ path: test.info().outputPath("properties.png") });
  return expected;
}

export async function checkLocalizedPropertyLabels(page: Page, locale: string, readOnly = false) {
  const panel = page.locator("#properties-panel");
  const translations: Record<string, string[]> = {
    en: ["Title", "Description", "Tags", "URL slug", "Created at", "Updated at"],
    zh: ["标题", "描述", "标签", "网址别名", "创建时间", "更新时间"],
    ja: ["タイトル", "説明", "タグ", "URL スラッグ", "作成日時", "更新日時"],
    ko: ["제목", "설명", "태그", "URL 슬러그", "생성 일시", "수정 일시"],
  };
  await panel.locator("summary").click();
  await expect(panel.locator(".field-label")).toHaveText(translations[locale]);
  for (const label of translations[locale]) {
    const input = panel.getByRole("textbox", { name: label, exact: true });
    await expect(input).toBeVisible();
    if (readOnly) await expect(input).toBeDisabled();
  }
  await page.screenshot({ path: test.info().outputPath(`fields-${locale}.png`) });
  await panel.locator("summary").click();
}
