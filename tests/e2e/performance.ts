import { expect, type Page } from "@playwright/test";

export const deepSetup =
  "# Guide\n\n" + "Read this first.\n\n".repeat(175) + "## Deep\n\n" + "Additional information.\n\n".repeat(45);

// First remember a location near the top. An explicit fragment on a later
// visit must win over that location, in both halves of the split view.
export async function checkFragment(page: Page) {
  const editor = page.locator("#editor");
  await expect(editor).toHaveValue(deepSetup);
  const heading = page.locator(".preview h2").filter({ hasText: "Deep" });
  await expect(heading).toHaveCount(1);
  await editor.evaluate((el) => {
    el.scrollTop = 340;
  });
  await expect.poll(() => page.locator(".preview").evaluate((el) => el.scrollTop)).toBeGreaterThan(100);
  await page.locator("[data-file-scroll] .tree-button").filter({ hasText: "intro.md" }).last().click();
  await page.locator(".preview [data-wikilink]").filter({ hasText: "Jump" }).click();
  await expect(heading).toBeInViewport();
  await expect.poll(() => editor.evaluate((el) => el.scrollTop)).toBeGreaterThan(3000);
  await editor.evaluate(async (el) => {
    el.scrollTop += 20;
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  });
  await expect(heading).toBeInViewport();
}

export async function checkTreeEnd(page: Page, file: string) {
  const scroll = page.locator("[data-file-scroll]");
  await scroll.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  const target = scroll.locator(".tree-button").filter({ hasText: file });
  await expect(target).toBeInViewport();
  expect(await scroll.locator(".tree-button").count()).toBeLessThan(100);
  await target.click();
  await expect(page.locator("#editor")).toHaveValue("# Reached the end");
}
