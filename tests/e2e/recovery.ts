import { expect, test, type Page } from "@playwright/test";
import { draftKey, type NoteDraft } from "../../shared/lib/noteDraft";

// All clipboard writes stay in the test page, including successful retries.
export async function clipboard(page: Page, mode: "unavailable" | "denied" | "allowed") {
  await page.evaluate(mode => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: mode === "unavailable" ? undefined : {
      writeText: async (text: string) => {
        if (mode === "denied") throw new DOMException("Denied", "NotAllowedError");
        document.body.dataset.lastCopy = text;
      },
    } });
  }, mode);
}

export async function checkRecovery(page: Page, scope: string[], open: () => Promise<void>) {
  const key = draftKey(...scope);
  const initial = { base: "older", content: "唯一副本\nfield note 📎" };
  const other = draftKey("web", "someone-else", "ws-1", "doc-1");
  const write = (draft: NoteDraft) => page.evaluate(({ key, draft }) => {
    localStorage.setItem(key, JSON.stringify(draft));
  }, { key, draft });
  const read = () => page.evaluate(key => localStorage.getItem(key), key);
  await page.evaluate(other => localStorage.setItem(other, "untouched"), other);
  await write(initial);
  await open();
  const dialog = page.getByRole("dialog", { name: "Unsaved draft from another revision" });
  const field = dialog.getByRole("textbox");
  const button = (name: string) => dialog.getByRole("button", { name, exact: true });
  await expect(field).toHaveValue(initial.content);
  const original = await page.locator("#editor").inputValue();
  await expect(dialog.getByText("First difference on line 1", { exact: true })).toBeVisible();
  for (const mode of ["unavailable", "denied"] as const) {
    await clipboard(page, mode);
    await button("Copy draft").click();
    await expect(dialog.getByRole("alert")).toContainText("Could not copy");
    expect(await field.evaluate((el: HTMLTextAreaElement) => [el === document.activeElement, el.selectionStart, el.selectionEnd]))
      .toEqual([true, 0, initial.content.length]);
    expect(await read()).toBe(JSON.stringify(initial));
  }
  await page.screenshot({ path: test.info().outputPath(scope[0] + "-copy-failed.png") });
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
      writeText: () => new Promise<void>(() => {}),
    } });
  });
  await page.clock.install();
  await button("Copy draft").click();
  await expect(dialog.getByRole("status")).toHaveText("Copying…");
  await page.clock.fastForward(8100);
  await expect(dialog.getByRole("alert")).toContainText("Could not copy");
  await clipboard(page, "allowed");
  await button("Copy draft").click();
  await expect(dialog.getByRole("status")).toHaveText("Copied");
  await expect(page.locator("body")).toHaveAttribute("data-last-copy", initial.content);
  const discard = button("Discard draft");
  const right = await discard.boundingBox();
  await discard.dblclick({ position: { x: 20, y: 20 }, delay: 65 });
  expect(await read()).toBe(JSON.stringify(initial));
  if (await button("Cancel").isVisible()) await button("Cancel").click();
  await discard.click();
  const left = await button("Confirm discard").boundingBox();
  expect(left!.x + left!.width).toBeLessThan(right!.x);
  await expect(button("Cancel")).toBeFocused();
  await button("Cancel").click();
  await expect(discard).toBeFocused();
  expect(await read()).toBe(JSON.stringify(initial));
  await button("Discard draft").click();
  await page.keyboard.press("Escape");
  await expect(button("Discard draft")).toBeVisible();
  await button("Discard draft").click();
  const newer = { base: "newer", content: "Written in another window" };
  await write(newer);
  await button("Confirm discard").click();
  await expect(field).toHaveValue(newer.content);
  await expect(field).toBeFocused();
  await expect(dialog.getByRole("alert")).toContainText("Another draft");
  await expect(button("Confirm discard")).toHaveCount(0);
  expect(await read()).toBe(JSON.stringify(newer));
  await page.evaluate(key => {
    const remove = Storage.prototype.removeItem;
    Storage.prototype.removeItem = function (name) {
      if (name !== key) return remove.call(this, name);
      Storage.prototype.removeItem = remove;
      throw new DOMException("storage disabled", "SecurityError");
    };
  }, key);
  await button("Discard draft").click();
  await button("Confirm discard").click();
  await expect(dialog.getByRole("alert")).toContainText("Could not discard");
  expect(await read()).toBe(JSON.stringify(newer));
  await button("Discard draft").click();
  await button("Confirm discard").click();
  await expect(dialog).toBeHidden();
  expect(await read()).toBeNull();
  expect(await page.evaluate(other => localStorage.getItem(other), other)).toBe("untouched");
  await expect(page.locator("#editor")).toHaveValue(original);

  // A corrupt record cannot hide valid versions. Keep must advance to
  // the next draft, without asking again about one already kept.
  await page.evaluate(({ key, initial, newer }) => {
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(key + ":123", JSON.stringify(newer));
    localStorage.setItem(key + ":456", "bad data");
  }, { key, initial, newer });
  await page.reload();
  if (scope[0] === "desktop" && await page.locator("#welcome-open-folder").isVisible()) {
    await page.locator("#welcome-open-folder").click();
  }
  await Promise.race([field.waitFor(), page.getByRole("button", { name: /intro\.md/ }).first().waitFor()]);
  if (!(await field.isVisible())) await open();
  await expect(field).toHaveValue(initial.content);
  await page.evaluate(key => {
    localStorage.removeItem("jtype.review-only:" + key);
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, value) {
      if (!k.startsWith("jtype.review-only:")) return set.call(this, k, value);
      Storage.prototype.setItem = set;
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    };
  }, key);
  await button("Keep draft").click();
  await expect(dialog.getByRole("alert")).toContainText("Could not save your choice");
  await expect(field).toHaveValue(initial.content);
  await button("Keep draft").click();
  await expect(field).toHaveValue(newer.content);
  await button("Discard draft").click();
  await button("Confirm discard").click();
  await expect(dialog).toHaveCount(0);
  expect(await read()).toBe(JSON.stringify(initial));
  expect(await page.evaluate(k => localStorage.getItem(k + ":456"), key)).toBe("bad data");
}

export async function checkUndoneRecovery(page: Page, desktop: boolean, open: () => Promise<void>) {
  const editor = page.locator("#editor");
  const dialog = page.getByRole("dialog", { name: "Unsaved draft from another revision" });
  const reopen = async () => {
    await page.reload();
    if (desktop) {
      // Wait for the previous vault to reopen before using the welcome action.
      const sidebar = page.locator("#workspace-sidebar");
      if (!await sidebar.waitFor({ timeout: 1800 }).then(() => true, () => false) &&
        !await dialog.getByRole("textbox").isVisible()) {
        await page.locator("#welcome-open-folder").click();
      }
    }
    if (!await editor.isVisible() && !await dialog.getByRole("textbox").isVisible()) await open();
  };
  await open();
  await expect(editor).toHaveValue(/Intro/i);
  const original = await editor.inputValue();
  await editor.fill("unwanted pending change");
  await reopen();
  await expect(editor).toHaveValue("unwanted pending change");
  await editor.fill(original);
  await page.keyboard.press("Control+s");
  await expect(editor).toHaveValue(original);
  await reopen();
  await expect(dialog.getByRole("textbox")).toHaveValue("unwanted pending change");
  await dialog.getByRole("button", { name: "Keep draft" }).click();
  await expect(page.getByText(/Recovery storage is full/)).toHaveCount(0);
  await page.clock.install();
  await page.clock.fastForward(2000);
  await expect(editor).toHaveValue(original);
  await reopen();
  await expect(dialog.getByRole("textbox")).toHaveValue("unwanted pending change");
  await expect(editor).toHaveValue(original);
}
