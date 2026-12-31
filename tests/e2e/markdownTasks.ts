import { expect, test, type Page } from "@playwright/test";

export const taskSample = "---\ntitle: Check\n---\n\n# Check\n\n- [ ] repeat\n- [ ] repeat\n\n```md\n- [ ] repeat\n```\n\n<input type=\"checkbox\">";
export const toggled = taskSample.replace("- [ ] repeat\n\n```", "- [x] repeat\n\n```");

export async function editTasks(page: Page) {
  const editor = page.locator(".jtype-document #editor");
  await editor.fill("- [x] ready");
  await editor.press("Enter");
  await expect(editor).toHaveValue("- [x] ready\n- [ ] ");
  await editor.press("Tab");
  await expect(editor).toHaveValue("- [x] ready\n  - [ ] ");
  await editor.press("Shift+Tab");
  await editor.press("Enter");
  await expect(editor).toHaveValue("- [x] ready\n");
  await editor.fill(taskSample);
  const boxes = page.locator(".jtype-document .preview input[type=checkbox]");
  await expect(boxes).toHaveCount(3);
  await expect(boxes.last()).toBeDisabled();
  await boxes.nth(1).click();
  await expect(editor).toHaveValue(toggled);
  await expect(boxes.first()).not.toBeChecked();
  await expect(boxes.nth(1)).toBeChecked();
  await page.screenshot({ path: test.info().outputPath("task-toggle.png") });
  await page.getByTitle("Undo task change").click();
  await expect(editor).toHaveValue(taskSample);
  await expect(boxes.nth(1)).not.toBeChecked();
  await boxes.nth(1).click();
  await expect(editor).toHaveValue(toggled);
}
