import { test, expect, type Page } from "@playwright/test";

export const sampleNote = "# Field guide\n\n" + Array.from({ length: 42 }, (_, i) =>
  "## Observation " + (527 + i) + "\n\n" +
  "The west trail turns north at the wooden bridge. Check the distance to the next station and note the departure time in the field guide.\n\n"
).join("");
export async function checkReading(page: Page, host: string, reopen: () => Promise<void>) {
  await page.setViewportSize({ width: 1520, height: 900 });
  const editor = page.locator("#editor");
  const action = (name: string) => page.getByRole("button", { name, exact: true });
  const side = page.getByRole("complementary", { name: "Reference" });
  const pdf = side.locator("[data-page-number='2']");
  await expect(editor).toHaveValue(sampleNote);
  const pick = async (term: string) => {
    await action("Open beside").click();
    const field = page.getByLabel("Find a note or PDF");
    await field.fill(term);
    await field.press("Enter");
  };
  await pick("sample.pdf");
  await expect(pdf).toBeAttached();
  await action("Next page").click();
  await expect(side).toContainText("2 /");
  await editor.focus();
  await editor.evaluate((el: HTMLTextAreaElement) => el.setSelectionRange(el.value.length, el.value.length));
  await page.keyboard.insertText("Page two");
  await expect(editor).toHaveValue(/Page two$/);
  await pick("setup.md");
  await expect(page.getByLabel("Reference text")).toHaveAttribute("readonly", "");
  await expect(page.getByLabel("Reference text")).toHaveValue(/Setup/);
  await action("Previous reference").click();
  await expect(pdf).toBeInViewport();
  await expect(pdf.locator("canvas")).toBeInViewport();
  await expect(side).toContainText("2 /");
  await expect.poll(() => pdf.evaluate(el =>
    Math.abs(el.getBoundingClientRect().top - el.parentElement!.parentElement!.getBoundingClientRect().top)
  )).toBeLessThan(2);
  await editor.evaluate((el: HTMLTextAreaElement) => {
    el.focus();
    el.setSelectionRange(480, 495);
    el.scrollTop = 520;
  });
  await expect.poll(() => editor.evaluate(el => el.scrollTop)).toBe(520);
  await page.screenshot({ path: test.info().outputPath("reading-" + host + ".png") });
  await action("Focus mode").click();
  await expect(side).toHaveCount(0);
  await expect(page.locator(".reading-toolbar")).not.toBeVisible();
  await expect(page.locator(".reading-title")).not.toBeVisible();
  await expect(action("Exit focus mode")).toBeVisible();
  await page.screenshot({ path: test.info().outputPath("focus-" + host + ".png") });
  await page.keyboard.press("Escape");
  const position = () => editor.evaluate((el: HTMLTextAreaElement) => [el.selectionStart, el.selectionEnd, el.scrollTop]);
  await expect.poll(position).toEqual([480, 495, 520]);
  await expect(pdf).toBeInViewport();
  await expect(pdf.locator("canvas")).toBeInViewport();
  await page.keyboard.press("Control+o");
  const quick = page.locator("#quick-switcher-input");
  await quick.fill("setup.md");
  await quick.press("Enter");
  await expect(editor).toHaveValue(/Setup/);
  await expect(side).toHaveCount(0);
  await action("Previous note").click();
  await expect(editor).toHaveValue(/Page two$/);
  await expect.poll(position).toEqual([480, 495, 520]);
  await expect(pdf).toBeInViewport();
  await expect(pdf.locator("canvas")).toBeInViewport();
  await expect(action("Next note")).toBeEnabled();
  await reopen();
  await expect(side).toContainText("2 /");
  await expect(pdf).toBeInViewport();
  await expect(pdf.locator("canvas")).toBeInViewport();
  await expect.poll(position).toEqual([480, 495, 520]);
  await page.setViewportSize({ width: 580, height: 720 });
  await action("Show reference").click();
  await expect(editor).not.toBeVisible();
  await expect(page.locator(".reading-toolbar")).not.toBeVisible();
  await expect(side).toBeVisible();
  await expect(page.locator(".reading-title")).not.toBeVisible();
  if (host === "desktop") {
    await page.keyboard.press("Control+Alt+f");
    await expect(page.locator("#find-bar")).toHaveCount(0);
  }
  await action("Show editor").click();
  await expect(editor).toHaveValue(/Page two$/);
  await expect(editor).toBeVisible();
  await page.keyboard.press("Control+Equal");
  await expect(page.locator("#zoom-indicator")).toHaveText("110%");
  await action("Focus mode").click();
  await expect(action("Exit focus mode")).toBeInViewport();
  await action("Exit focus mode").click();
  await page.keyboard.press("Control+0");
  await action("Show reference").click();
  await action("Close reference").click();
  await expect(editor).toBeVisible();
  await expect(side).toHaveCount(0);
  await page.setViewportSize({ width: 1320, height: 840 });

  // A widened text column can clamp the old scrollTop at the end of a long note.
  await editor.evaluate(el => { el.scrollTop = el.scrollHeight; });
  const bottom = await editor.evaluate(el => el.scrollTop);
  await expect.poll(() => editor.evaluate(el => el.scrollTop)).toBe(bottom);
  await action("Focus mode").click();
  await expect.poll(() => editor.evaluate(el => el.scrollTop)).toBeLessThan(bottom);
  await action("Exit focus mode").click();
  await expect.poll(() => editor.evaluate(el => el.scrollTop)).toBe(bottom);

  await action("Preview").click();
  const preview = page.locator("article.preview");
  await expect(preview).toContainText("Observation 568");
  await preview.evaluate(el => { el.scrollTop = 1832; });
  await expect.poll(() => preview.evaluate(el => el.scrollTop)).toBe(1832);
  await action("Switch note guides/setup.md").click();
  await expect(editor).toHaveValue(/Setup/);
  expect(await preview.textContent()).not.toContain("Observation 568");
  await expect(preview).toContainText("Setup");
  await action("Previous note").click();
  await expect(preview).toContainText("Observation 568");
  await expect.poll(() => preview.evaluate(el => el.scrollTop)).toBe(1832);
  const tabs = page.locator(".reading-title .reading-tabs");
  await expect(tabs).toHaveCount(1);
  await page.screenshot({ path: test.info().outputPath("tabs-" + host + ".png") });
  if (host === "desktop") await page.keyboard.press("Meta+w");
  else await action("Close tab intro.md").click();
  await expect(action("Close tab intro.md")).toHaveCount(0);
  await expect(editor).toHaveValue(/Setup/);
  if (host === "desktop") {
    await page.keyboard.press("Meta+w");
    await expect(page.locator("#vault-home")).toBeVisible();
    await expect(page.locator("#workspace-sidebar")).toBeVisible();
    expect(await page.evaluate(() => window.__CLOSE_TRACE__)).toEqual([]);
  } else {
    await action("Close tab guides/setup.md").click();
  }
  await expect(tabs).toHaveCount(0);
  await expect(editor).toHaveCount(0);
}

export const longTabs = ["Spring", "Summer", "Autumn", "Winter"].map(name => name + "/planning-notes-and-customer-interviews.md");

export async function checkTabOverflow(page: Page, host: string) {
  const open = async (name: string) => {
    await page.keyboard.press("Control+o");
    const input = page.locator("#quick-switcher-input");
    await input.fill(name);
    await input.press("Enter");
    await expect(page.locator("#editor")).toHaveValue("# " + name);
  };
  const active = page.locator(".reading-tab").filter({ has: page.locator('[aria-current="page"]') });
  const fullyVisible = () => active.evaluate(tab => {
    const rect = tab.getBoundingClientRect();
    const strip = tab.parentElement!.getBoundingClientRect();
    return rect.left >= strip.left - 1 && rect.right <= strip.right + 1;
  });
  await page.setViewportSize({ width: 1600, height: 880 });
  for (const name of longTabs) await open(name);
  if (host === "desktop") await page.getByRole("button", { name: "Document info", exact: true }).click();
  for (const name of longTabs) {
    const tab = page.getByRole("button", { name: "Switch note " + name, exact: true });
    await expect(tab).toHaveAttribute("title", name);
    await expect(tab).toHaveText(name);
  }
  await page.setViewportSize({ width: host === "desktop" ? 740 : 390, height: 760 });
  await expect.poll(fullyVisible).toBe(true);
  // Manual browsing must remain possible until the active file changes.
  await active.evaluate(tab => { tab.parentElement!.scrollLeft = 0; });
  await expect.poll(fullyVisible).toBe(false);
  await open(longTabs[0]!);
  await expect.poll(fullyVisible).toBe(true);
  await open(longTabs[3]!);
  await expect.poll(fullyVisible).toBe(true);
  // Playwright scrolls before clicking. Hit-test the button in place first.
  await expect.poll(() => active.locator("button").last().evaluate(button => {
    const rect = button.getBoundingClientRect();
    return button.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
  })).toBe(true);
  await page.screenshot({ path: test.info().outputPath("narrow-tabs-" + host + ".png") });
  await page.getByRole("button", { name: "Close tab " + longTabs[3], exact: true }).click();
  await expect(page.locator("#editor")).toHaveValue("# " + longTabs[2]);
  await expect.poll(fullyVisible).toBe(true);
}
