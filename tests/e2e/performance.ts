import { expect, type Page } from "@playwright/test";

export const deepSetup =
  "# Guide\n\n" + "Read this first.\n\n".repeat(1000) + "## Deep\n\n" + "Additional information.\n\n".repeat(45);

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

export const longIntro = "# Morning train\n\n" + "换乘地铁 City line.\n\n".repeat(1300)
  + "\n- [ ] Destination\n\n## Terminus\n\n<script>window.untrusted = true</script>";

// Probe the first frame with the new source, without assuming a machine speed.
// Ensure the previous note is gone and the sanitized preview eventually completes.
export async function checkLongSplit(page: Page, fromPdf = false) {
  if (fromPdf) await expect(page.locator("canvas.pdf-page").first()).toBeVisible();
  else await expect(page.locator(".preview")).toContainText("Previous note");
  const first = await page.evaluate(() => new Promise<string>((resolve, reject) => {
    const button = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-file-scroll] .tree-button"))
      .find(b => b.textContent?.trim() === "intro.md");
    if (!button) return reject(new Error("missing intro.md"));
    const sample = () => {
      const editor = document.querySelector<HTMLTextAreaElement>("#editor");
      if (!editor?.value.startsWith("# Morning train")) return requestAnimationFrame(sample);
      resolve(document.querySelector(".preview")?.textContent?.trim() ?? "no preview");
    };
    requestAnimationFrame(sample);
    button.click();
  }));
  expect(first).toBe("");
  const preview = page.locator(".preview");
  await expect(preview.locator("h2")).toHaveText("Terminus");
  await expect(preview.locator("input[type=checkbox]")).toBeEnabled();
  await expect(preview.locator("script")).toHaveCount(0);
  await expect(page.locator("#editor")).toHaveValue(longIntro);
}
