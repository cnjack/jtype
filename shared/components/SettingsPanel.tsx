import type { ComponentType, CSSProperties, ReactNode } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Switch } from "@headlessui/react";
import { t } from "@lingui/core/macro";
import {
  AdjustmentsHorizontalIcon, ArrowPathIcon, ComputerDesktopIcon, InformationCircleIcon,
  MagnifyingGlassIcon, MinusIcon, PencilSquareIcon, PlusIcon, SwatchIcon, XMarkIcon,
} from "@heroicons/react/24/outline";
import { LOCALE_LABELS, SUPPORTED_LOCALES, type SupportedLocale } from "../i18n";
import {
  bodyFaces, codeFaces, defaults, lineHeights, ranges, shortcutLabel, uiFaces, zoomDefaults, zoomFor,
  type Appearance, type TemporaryZoom, type FontDraft, type FontRole,
} from "../lib/appearance";
import { FontOrder } from "./FontOrder";
import { formatAppVersion } from "../lib/version";

export type PreferenceSection = "about" | "appearance" | "interface" | "editor" | "shortcuts";
export type SettingsItem = { keywords?: string; id: string; label: string; icon: ComponentType<{ className: string }> };
export type Shortcut = { label: string; keys: string; aliases?: string[] };
interface SettingsProps {
  fontDraft: FontDraft | null;
  onFontDraft: (draft: FontDraft | null) => void;
  active: string;
  extras?: SettingsItem[];
  onSelect: (id: string) => void;
  prefs: Appearance;
  temporary: TemporaryZoom;
  onChange: (patch: Partial<Appearance>) => void;
  storageError: boolean;
  locale: SupportedLocale;
  onLocale: (locale: SupportedLocale) => void;
  query: string;
  onQuery: (value: string) => void;
  keyQuery: string;
  onKeyQuery: (value: string) => void;
  shortcuts?: Shortcut[];
  platform: string;
  children?: ReactNode;
}

export function SettingsDialog({ onClose, children, closeLabel }: {
  onClose: () => void; children: ReactNode; closeLabel?: string;
}) {
  return (
    <Dialog open onClose={onClose} className="relative z-[100]" aria-label={t`Settings`}>
      <DialogBackdrop className="fixed inset-0 bg-stone-950/25 backdrop-blur-sm" />
      <div className="fixed inset-0 flex items-center justify-center md:p-6">
        <DialogPanel className="flex h-full max-h-[860px] w-full max-w-6xl flex-col overflow-hidden bg-white text-stone-900 shadow-2xl md:rounded-2xl">
          <div className="relative flex h-11 shrink-0 items-center justify-center border-b border-line bg-stone-50">
            <DialogTitle className="text-sm font-semibold">{t`Settings`}</DialogTitle>
            <button type="button" className="absolute right-3 grid size-8 place-items-center rounded-lg text-stone-600 hover:bg-stone-200"
              title={t`Close`} aria-label={closeLabel ?? t`Close`} onClick={onClose}>
              <XMarkIcon className="size-5" />
            </button>
          </div>
          {children}
        </DialogPanel>
      </div>
    </Dialog>
  );
}

function Stepper({ field, name, prefs, temporary, onChange }: {
  field: keyof typeof ranges; name: string;
} & Pick<SettingsProps, "prefs" | "temporary" | "onChange">) {
  const { min, max, step } = ranges[field];
  const value = prefs[field];
  const reset = () => onChange({ [field]: defaults[field] });
  const button = "grid size-8 place-items-center rounded-md hover:bg-stone-200 disabled:opacity-30";
  return (
    <div className="ml-auto flex shrink-0 items-center gap-2" role="group" aria-label={name}>
      <button type="button" className={button} onClick={reset} title={t`Reset`} aria-label={t`Reset`}
        disabled={value === defaults[field] && temporary?.target !== field}><ArrowPathIcon className="size-4" /></button>
      <output className="min-w-12 text-right tabular-nums">{value}{field === "fontSize" ? " px" : "%"}</output>
      <div className="flex divide-x divide-stone-300 rounded-lg bg-stone-200/70">
        <button className={button} type="button" disabled={value <= min} aria-label={t`Decrease`} title={t`Decrease`}
          onClick={() => onChange({ [field]: value - step })}><MinusIcon className="size-4" /></button>
        <button className={button} type="button" disabled={value >= max} aria-label={t`Increase`} title={t`Increase`}
          onClick={() => onChange({ [field]: value + step })}><PlusIcon className="size-4" /></button>
      </div>
    </div>
  );
}

function Choice<T extends string | number>({ name, value, options, labels, onChange }: {
  name: string; value: T; options: readonly T[]; labels?: Record<string, string>; onChange: (next: T) => void;
}) {
  return (
    <select aria-label={name} value={value} onChange={e => onChange(options[e.target.selectedIndex]!)}
      className="ml-auto max-w-full cursor-pointer rounded-md bg-transparent px-1 py-1.5 text-right hover:bg-stone-200/70">
      {options.map(option => <option key={option} value={option}>{labels?.[String(option)] ?? option}</option>)}
    </select>
  );
}

function Toggle({ name, value, onChange }: { name: string; value: boolean; onChange: (checked: boolean) => void }) {
  return (
    <Switch aria-label={name} checked={value} onChange={onChange}
      className="group ml-auto flex h-6 w-11 shrink-0 items-center rounded-full bg-stone-300 p-0.5 transition data-checked:bg-brand">
      <span className="size-5 rounded-full bg-white shadow-sm transition-transform group-data-checked:translate-x-5" />
    </Switch>
  );
}

type Row = { name: string; hint?: string; keywords?: string; control: ReactNode };
type Group = { id: PreferenceSection; title: string; rows: Row[]; action?: ReactNode };

export function preferenceSections(): SettingsItem[] {
  return [
    { id: "about", label: t`About`, icon: InformationCircleIcon },
    { id: "appearance", label: t`Appearance`, icon: SwatchIcon },
    { id: "interface", label: t`Interface`, icon: ComputerDesktopIcon },
    { id: "editor", label: t`Editor`, icon: PencilSquareIcon },
    { id: "shortcuts", label: t`Keyboard shortcuts`, icon: AdjustmentsHorizontalIcon },
  ];
}

export function SettingsPanel(props: SettingsProps) {
  const { prefs, temporary, onChange, active, query, onQuery, keyQuery, onKeyQuery, extras = [] } = props;
  const sections = preferenceSections();
  const search = query.trim().toLowerCase();
  const select = (id: string) => {
    onQuery("");
    props.onSelect(id);
  };
  const nav = (items: SettingsItem[]) => items.map(({ id, label, icon: Icon }) => (
    <button type="button" key={id} aria-current={!search && active === id ? "page" : undefined}
      className="flex min-h-9 shrink-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm hover:bg-stone-100 aria-[current=page]:bg-brand-soft aria-[current=page]:font-medium aria-[current=page]:text-brand-dark"
      onClick={() => select(id)}>
      <Icon className="size-[1.15rem] shrink-0" />{label}
    </button>
  ));
  const faces = {
    system: t`System default`, interface: t`Same as interface`, pingfang: "PingFang SC",
    serif: t`Serif`, mono: t`Monospace font`,
  };
  const roles = { uiFont: t`Interface font`, bodyFont: t`Text font`, codeFont: t`Monospace font` };
  const fontControl = (role: FontRole, preset: ReactNode) => {
    const names = prefs.families[role];
    const name = roles[role] + " · " + t`Font order`;
    return <div className="flex max-w-full flex-wrap items-center justify-end gap-2">
      {names.length > 0 && <span title={names.join(" → ")} className="max-w-28 truncate text-xs text-brand-dark">{names[0]}{names.length > 1 ? " +" + (names.length - 1) : ""}</span>}
      {preset}
      <button type="button" className="rounded-lg p-2 text-brand-dark hover:bg-brand-soft" title={name}
        onClick={() => props.onFontDraft({ role, names, query: "" })}>
        <AdjustmentsHorizontalIcon className="size-4" />
      </button>
    </div>;
  };
  const numberRow = (field: keyof typeof ranges, name: string, hint: string): Row => ({
    name, keywords: field === "fontSize" ? "font size 字体大小" : "zoom 缩放",
    hint: temporary?.target === field ? t`Currently ${temporary.value}% for this document. The control sets the default.` : hint,
    control: <Stepper {...{ name, field, prefs, temporary, onChange }} />,
  });
  const toggle = (field: "monoEditor" | "showSidebar" | "showZoom", name: string, hint: string): Row => ({
    name, hint, control: <Toggle name={name} value={prefs[field]} onChange={value => onChange({ [field]: value })} />,
  });
  const modified = temporary || prefs.uiZoom !== 100 || prefs.markdownZoom !== 100 || prefs.pdfZoom !== 100;
  const shortcutRows = [
    { label: t`Zoom in`, keys: "Mod++" },
    { label: t`Zoom out`, keys: "Mod+−" },
    { label: t`Reset zoom`, keys: "Mod+0" },
    ...(props.shortcuts ?? []),
  ].map(({ label, keys, aliases = [] }: Shortcut) => {
    const display = shortcutLabel(keys, props.platform);
    return { name: label, keywords: [display, ...aliases].join(" "), control: <kbd className="rounded-md bg-stone-200/70 px-2 py-1 font-sans text-xs">{display}</kbd> };
  });
  const groups: Group[] = [
    { id: "about", title: t`About`, rows: [
      { name: "JType", keywords: "version", control: <span>{formatAppVersion()}</span> },
      { name: t`Language`, control: <Choice name={t`Language`} value={props.locale} options={SUPPORTED_LOCALES} labels={LOCALE_LABELS} onChange={props.onLocale} /> },
    ] },
    { id: "appearance", title: t`Fonts`, rows: [
      { name: t`Interface font`, hint: t`Sidebars, menus and settings.`, control:
        fontControl("uiFont", <Choice name={t`Interface font`} value={prefs.uiFont} options={uiFaces} labels={faces} onChange={uiFont => onChange({ uiFont })} />) },
      { name: t`Text font`, hint: t`Markdown editing and reading.`, control:
        fontControl("bodyFont", <Choice name={t`Text font`} value={prefs.bodyFont} options={bodyFaces} labels={faces} onChange={bodyFont => onChange({ bodyFont })} />) },
      { name: t`Monospace font`, hint: t`Code blocks, inline code and source text.`, control:
        fontControl("codeFont", <Choice name={t`Monospace font`} value={prefs.codeFont} options={codeFaces} labels={{ system: t`System monospace` }} onChange={codeFont => onChange({ codeFont })} />) },
      numberRow("fontSize", t`Text size`, t`Shared by the editor and preview.`),
    ] },
    { id: "appearance", title: t`Zoom`, action:
      <button type="button" onClick={() => onChange(zoomDefaults)} disabled={!modified} title={t`Reset all to 100%`}
        className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-brand-dark hover:bg-brand-soft disabled:opacity-60">
        <ArrowPathIcon className="size-4" />{t`Reset all to 100%`}
      </button>, rows: [
      numberRow("uiZoom", t`Interface zoom`, t`Sidebars, toolbars and settings only.`),
      numberRow("markdownZoom", t`Markdown zoom`, t`Editor and preview. Keyboard changes last until you switch documents.`),
      numberRow("pdfZoom", t`PDF zoom`, t`Only affects the PDF reader.`),
    ] },
    { id: "interface", title: t`Interface`, rows: [
      toggle("showZoom", t`Show current zoom`, t`Click the percentage in the status bar to open zoom settings.`),
      toggle("showSidebar", t`Show sidebar`, t`Show the file tree next to your document.`),
    ] },
    { id: "editor", title: t`Editor`, rows: [
      { name: t`Line height`, hint: t`Shared by the editor and preview.`, control:
        <Choice name={t`Line height`} value={prefs.lineHeight} options={lineHeights} onChange={lineHeight => onChange({ lineHeight })} /> },
      toggle("monoEditor", t`Use monospace in the editor`, t`Keep the text font in reading view.`),
    ] },
    { id: "shortcuts", title: t`Keyboard shortcuts`, rows: shortcutRows },
  ];
  const matching = groups.map(group => {
    if (!search) return group;
    const section = sections.find(item => item.id === group.id)?.label;
    return { ...group, rows: group.rows.filter(row =>
      [section, group.title, row.name, row.hint, row.keywords].join(" ").toLowerCase().includes(search)) };
  }).filter(group => search ? group.rows.length > 0 : group.id === active);
  const matchedExtras = search ? extras.filter(item => [item.label, item.keywords].join(" ").toLowerCase().includes(search)) : [];
  const zoom = zoomFor(prefs, temporary, "markdownZoom");
  const preview = matching.some(group => group.id === "appearance" || group.id === "editor");
  return (
    <div className="jtype-settings grid min-h-0 min-w-0 flex-1 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] bg-white text-stone-900 md:grid-cols-[14rem_minmax(0,1fr)] md:grid-rows-1">
      {props.fontDraft && <FontOrder draft={props.fontDraft} prefs={prefs} label={roles[props.fontDraft.role]}
        onDraft={props.onFontDraft} onApply={onChange} />}
      <aside className="min-h-0 min-w-0 border-b border-stone-200 p-3 md:overflow-y-auto md:border-r md:border-b-0">
        <label className="flex items-center gap-2 rounded-full border border-stone-200 px-3 py-1.5 text-sm text-stone-500 focus-within:border-brand">
          <MagnifyingGlassIcon className="size-4 shrink-0" />
          <input type="search" data-autofocus value={query} onChange={e => onQuery(e.target.value)} placeholder={t`Search settings`}
            aria-label={t`Search settings`} className="min-w-0 flex-1 bg-transparent text-stone-900 outline-none" />
        </label>
        <nav className="mt-2 flex gap-0.5 overflow-x-auto md:flex-col">
          <h3 className="mt-3 mb-1 hidden px-2.5 text-xs font-medium text-stone-500 md:block">{t`Options`}</h3>
          {nav(sections)}
          {extras.length > 0 && <h3 className="mt-5 mb-1 hidden px-2.5 text-xs font-medium text-stone-500 md:block">{t`Account and tools`}</h3>}
          {nav(extras)}
        </nav>
      </aside>
      <div key={search ? "search" : active} className="min-h-0 overflow-y-auto p-4 sm:p-7 lg:px-12">
        <div className="mx-auto max-w-[43rem] space-y-5">
          {props.storageError && <p role="alert" className="text-sm text-amber-800">{t`Preferences could not be saved on this device.`}</p>}
          {search && !matching.length && !matchedExtras.length && <p className="text-sm text-stone-600">{t`No matching settings.`}</p>}
          {matchedExtras.length > 0 && <div className="flex flex-col">{nav(matchedExtras)}</div>}
          {matching.map(group => {
            const shortcutFilter = group.id === "shortcuts" && !search;
            const rows = shortcutFilter ? group.rows.filter(row => (row.name + " " + row.keywords).toLowerCase().includes(keyQuery.toLowerCase().trim())) : group.rows;
            return (
              <section key={group.title}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 px-2">
                  <h2 className="text-base font-semibold">{group.title}</h2>{group.action}
                </div>
                <div className="divide-y divide-stone-200 rounded-xl bg-stone-50 px-4 sm:px-5">
                  {shortcutFilter && <div className="py-3"><input type="search" className="sync-input w-full" value={keyQuery}
                    onChange={e => onKeyQuery(e.target.value)} placeholder={t`Search shortcuts`} aria-label={t`Search shortcuts`} /></div>}
                  {!rows.length && <p className="py-4 text-sm text-stone-600">{t`No matching settings.`}</p>}
                  {rows.map(row => (
                    <div key={row.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3.5 text-sm">
                      <div className="min-w-0 flex-[1_1_10rem]">
                        <div className="font-medium">{row.name}</div>
                        {row.hint && <p className="mt-1 text-xs leading-relaxed text-stone-600">{row.hint}</p>}
                      </div>
                      {row.control}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
          {preview && <section>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-2">
              <h2 className="text-base font-semibold">{t`Note preview`}</h2>
              <span className="text-xs text-stone-600 tabular-nums" aria-live="polite">{prefs.fontSize} px × {zoom}% = {Number((prefs.fontSize * zoom / 100).toFixed(2))} px</span>
            </div>
            <div className="jtype-type-sample rounded-xl bg-brand-soft px-5 py-4 wrap-anywhere"
              style={{ "--jtype-zoom": zoom / 100, fontFamily: active === "editor" && !search ? "var(--jtype-editor)" : "var(--jtype-body)" } as CSSProperties}>
              {t`A short note in Markdown.`} <code className="rounded bg-brand/10 px-1.5 text-[0.9em] text-brand-dark">interval = 500</code>
            </div>
          </section>}
          {!search && !matching.length && props.children}
        </div>
      </div>
    </div>
  );
}
