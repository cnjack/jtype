import { expect, test } from "@playwright/test";
import {
  appearanceKey, defaults, fontVariables, legacyZoomKey, normalizeAppearance, readAppearance, zoomFor,
} from "../../shared/lib/appearance";

test("retire the shared zoom without changing other device settings or new preferences", () => {
  const data = new Map([[legacyZoomKey, "2.5"], ["jtype-locale", "zh"]]);
  const storage = { getItem: (key: string) => data.get(key) ?? null, removeItem: (key: string) => { data.delete(key); } };
  expect(readAppearance(storage)).toMatchObject({ uiZoom: 100, markdownZoom: 100, pdfZoom: 100 });
  expect([...data.keys()]).toEqual(["jtype-locale"]);
  data.set(appearanceKey, JSON.stringify({ markdownZoom: 120 }));
  expect(readAppearance(storage)).toMatchObject({ uiZoom: 100, markdownZoom: 120, pdfZoom: 100 });
  data.set(appearanceKey, "invalid json");
  expect(readAppearance(storage)).toEqual(defaults);
});

test("malformed preferences cannot inject styles or exceed the supported range", () => {
  expect(normalizeAppearance(null)).toEqual(defaults);
  expect(normalizeAppearance({
    uiFont: "url(data:text/plain,....)", bodyFont: "x", codeFont: 1, monoEditor: "true", lineHeight: 0,
    uiZoom: 1, markdownZoom: 900, pdfZoom: 114, fontSize: NaN,
  })).toEqual({ ...defaults, uiZoom: 80, markdownZoom: 250, pdfZoom: 110 });
});

test("editor uses the body by default and can switch without changing the preview", () => {
  const standard = fontVariables(defaults);
  expect(standard["--jtype-size"]).toBe("16px");
  expect(standard["--jtype-leading"]).toBe("1.75");
  expect(standard["--jtype-editor"]).toBe("var(--jtype-body)");
  const mono = fontVariables({ ...defaults, monoEditor: true });
  expect(mono).toEqual({ ...standard, "--jtype-editor": "var(--font-mono)" });
});

test("a temporary zoom never leaks into the other viewer", () => {
  const prefs = { ...defaults, markdownZoom: 130, pdfZoom: 90 };
  const temporary = { target: "pdfZoom", value: 160 } as const;
  expect(zoomFor(prefs, temporary, "pdfZoom")).toBe(160);
  expect(zoomFor(prefs, temporary, "markdownZoom")).toBe(130);
  expect(zoomFor(prefs, null, "pdfZoom")).toBe(90);
});

test("font priority is local, validated, role-specific and ends in the previous preset", () => {
  const prefs = normalizeAppearance({ ...defaults, families: {
    uiFont: ["Uninstalled Test", "  Arial", "arial", "中文  字体", "x; color: red", "url(https://example.invalid)", 42],
    bodyFont: null, codeFont: ["Fira Code", "Menlo"],
  } });
  expect(prefs.families.uiFont).toEqual(["Uninstalled Test", "Arial", "中文 字体"]);
  expect(prefs.families.bodyFont).toEqual([]);
  const css = fontVariables(prefs);
  expect(css["--font-sans"]).toMatch(/^"Uninstalled Test", "Arial", "中文 字体", system-ui/);
  expect(css["--font-mono"]).toMatch(/^"Fira Code", "Menlo", ui-monospace/);
  expect(css["--jtype-body"]).toBe("var(--font-sans)");
  expect(normalizeAppearance({ uiFont: "serif" }).families).toEqual(defaults.families);
});
