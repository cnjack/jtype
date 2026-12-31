import { useMemo } from "react";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { advancedProperties, basicProperties, inspectProperties, setProperty, type NoteProperty } from "../lib/noteProperties";

// Field keys are part of the Markdown file format. Only translate their labels.
const labels = {
  title: msg`Title`,
  description: msg`Description`,
  tags: msg`Tags`,
  slug: msg`URL slug`,
  createdAt: msg`Created at`,
  updatedAt: msg`Updated at`,
};

export function NoteProperties({ content, readOnly, onChange, onSave }: {
  content: string;
  readOnly: boolean;
  onChange: (next: string) => void;
  onSave?: () => void;
}) {
  const { i18n } = useLingui();
  const header = useMemo(() => inspectProperties(content), [content]);
  function input(name: NoteProperty) {
    const label = i18n._(labels[name]);
    const field = header?.fields[name];
    const locked = !header || field?.locked;
    const props = {
      "aria-label": label,
      disabled: readOnly || locked,
      value: field?.text ?? "",
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (locked || readOnly) return;
        const next = setProperty(content, name, event.currentTarget.value);
        if (next !== content) onChange(next);
      },
    };
    return <label className="block" key={name}>
      <span className="field-label" title={name}>{label}</span>
      {name === "description" ? <textarea rows={2} className="field-textarea" {...props} /> :
        <input className="field-input" {...props} />}
      {field?.locked && <span className="text-xs text-stone-500"><Trans>Edit this value in the Markdown source.</Trans></span>}
    </label>;
  }
  return (
    <section id="properties-panel" className="document-info-section" onKeyDown={event => {
      if (onSave && !readOnly && (event.metaKey || event.ctrlKey) && event.key === "s") {
        event.preventDefault();
        event.stopPropagation();
        onSave();
      }
    }}>
      <p className="text-sm font-semibold text-stone-950"><Trans>Properties</Trans></p>
      <p className="mt-1 text-xs text-stone-500">{header ?
        <Trans>Edits are written back to YAML frontmatter.</Trans> :
        <Trans>Check the YAML header in the Markdown source before editing properties.</Trans>}</p>
      <div className="mt-3 space-y-3">
        {basicProperties.map(input)}
        <details className="rounded-md border border-stone-200 bg-stone-50 p-2">
          <summary className="cursor-pointer text-xs font-semibold uppercase text-stone-500"><Trans>Advanced</Trans></summary>
          <div className="mt-3 space-y-3">{advancedProperties.map(input)}</div>
        </details>
      </div>
    </section>
  );
}
