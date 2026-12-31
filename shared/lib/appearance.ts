/** Device preferences only. These values never travel with a document or board. */
export const appearanceKey = "jtype.appearance.v1";
export const legacyZoomKey = "jtype.ui.zoomLevel";
export const uiFaces = ["system", "pingfang", "serif"] as const;
export const bodyFaces = ["interface", ...uiFaces, "mono"] as const;
export const codeFaces = ["system", "Menlo", "Monaco", "Consolas", "Courier"] as const;
export const lineHeights = [1.5, 1.65, 1.75, 2] as const;
export const zoomDefaults = { uiZoom: 100, markdownZoom: 100, pdfZoom: 100 };
export const ranges = {
  fontSize: { min: 12, max: 24, step: 1 },
  uiZoom: { min: 80, max: 130, step: 10 },
  markdownZoom: { min: 50, max: 250, step: 10 },
  pdfZoom: { min: 50, max: 250, step: 10 },
};
export type ZoomTarget = "markdownZoom" | "pdfZoom";
export type TemporaryZoom = { target: ZoomTarget; value: number } | null;
export type FontRole = "uiFont" | "bodyFont" | "codeFont";
export type FontDraft = { role: FontRole; names: string[]; query: string };

export function cleanFamilies(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const names = new Map<string, string>();
  for (const entry of value) {
    if (typeof entry !== "string") continue;
    const name = entry.trim().replace(/ +/g, " ");
    if (!/^[\p{L}\p{N}][\p{L}\p{N}\p{M} ._+-]{0,79}$/u.test(name)) continue;
    const key = name.toLowerCase();
    if (!names.has(key)) names.set(key, name);
    if (names.size === 10) break;
  }
  return [...names.values()];
}

export type Appearance = typeof zoomDefaults & {
  families: Record<FontRole, string[]>;
  uiFont: typeof uiFaces[number];
  bodyFont: typeof bodyFaces[number];
  codeFont: typeof codeFaces[number];
  monoEditor: boolean;
  fontSize: number;
  lineHeight: typeof lineHeights[number];
  showZoom: boolean;
  showSidebar: boolean;
};
export const defaults: Appearance = {
  families: { uiFont: [], bodyFont: [], codeFont: [] },
  ...zoomDefaults, uiFont: "system", bodyFont: "interface", codeFont: "system",
  monoEditor: false, fontSize: 16, lineHeight: 1.75, showZoom: true, showSidebar: true,
};

export function constrain(key: keyof typeof ranges, value: unknown): number {
  const { min, max, step } = ranges[key];
  if (typeof value !== "number" || !Number.isFinite(value)) return defaults[key];
  return Math.max(min, Math.min(max, Math.round(value / step) * step));
}

export function normalizeAppearance(data: unknown): Appearance {
  if (!data || typeof data !== "object") return { ...defaults };
  const raw = data as Partial<Appearance>;
  function pick<T>(value: unknown, choices: readonly T[], fallback: T) {
    return choices.includes(value as T) ? value as T : fallback;
  }
  return {
    families: {
      uiFont: cleanFamilies(raw.families?.uiFont),
      bodyFont: cleanFamilies(raw.families?.bodyFont),
      codeFont: cleanFamilies(raw.families?.codeFont),
    },
    uiFont: pick(raw.uiFont, uiFaces, defaults.uiFont),
    bodyFont: pick(raw.bodyFont, bodyFaces, defaults.bodyFont),
    codeFont: pick(raw.codeFont, codeFaces, defaults.codeFont),
    fontSize: constrain("fontSize", raw.fontSize),
    lineHeight: pick(raw.lineHeight, lineHeights, defaults.lineHeight),
    monoEditor: raw.monoEditor === true,
    showZoom: raw.showZoom !== false,
    showSidebar: raw.showSidebar !== false,
    uiZoom: constrain("uiZoom", raw.uiZoom),
    markdownZoom: constrain("markdownZoom", raw.markdownZoom),
    pdfZoom: constrain("pdfZoom", raw.pdfZoom),
  };
}

export function readAppearance(storage: Pick<Storage, "getItem" | "removeItem">): Appearance {
  // The old shared factor could be a temporary PDF zoom. Never migrate it as a default.
  if (storage.getItem(legacyZoomKey) !== null) storage.removeItem(legacyZoomKey);
  try {
    return normalizeAppearance(JSON.parse(storage.getItem(appearanceKey) ?? "null"));
  } catch {
    return { ...defaults };
  }
}

export function zoomFor(prefs: Appearance, temporary: TemporaryZoom, target: ZoomTarget) {
  return temporary?.target === target ? temporary.value : prefs[target];
}

export function fontVariables(prefs: Appearance) {
  const fallback = 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  const faces = {
    system: fallback,
    pingfang: '"PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
    serif: '"Songti SC", SimSun, "Noto Serif CJK SC", Georgia, serif',
    mono: "var(--font-mono)",
    interface: "var(--font-sans)",
  };
  const mono = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';
  const stack = (role: FontRole, preset: string) =>
    [...cleanFamilies(prefs.families?.[role]).map(name => JSON.stringify(name)), preset].join(", ");
  return {
    "--font-sans": stack("uiFont", faces[prefs.uiFont]),
    "--font-mono": stack("codeFont", prefs.codeFont === "system" ? mono : prefs.codeFont + ", " + mono),
    "--jtype-body": stack("bodyFont", faces[prefs.bodyFont]),
    "--jtype-editor": prefs.monoEditor ? faces.mono : "var(--jtype-body)",
    "--jtype-size": prefs.fontSize + "px",
    "--jtype-leading": String(prefs.lineHeight),
    "--jtype-ui-scale": String(prefs.uiZoom / 100),
  };
}

export function shortcutLabel(keys: string, platform: string) {
  return /Mac|iPhone|iPad/.test(platform)
    ? keys.replace(/^(Mod|Ctrl)\+/, "⌘ ").replace("Shift+", "⇧ ")
    : keys.replace("Mod", "Ctrl");
}
