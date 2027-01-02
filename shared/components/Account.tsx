import type { ReactNode } from "react";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { CheckIcon } from "@heroicons/react/24/outline";

export function profileKeywords() {
  return [t`Server`, t`Email address`, t`Display name`, t`Username`, t`Password`, t`Sign in`,
    "server email password username login"].join(" ");
}

export function AccountGroup({ title, children }: { title: string; children: ReactNode }) {
  return <section className="min-w-0">
    <h2 className="mb-2 px-2 text-base font-semibold">{title}</h2>
    <div className="divide-y divide-stone-200 rounded-xl bg-stone-50 px-5 text-sm">{children}</div>
  </section>;
}

export function AccountRow({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-4">
    <div className="min-w-32 flex-1">
      <div className="font-medium">{label}</div>
      {hint && <p className="mt-1 text-xs leading-relaxed text-stone-600">{hint}</p>}
    </div>
    <div className="flex max-w-full flex-wrap items-center gap-2">{children}</div>
  </div>;
}

export function ProfileEditor({ username, name, email, busy, onSave, onEmailDirty, children }: {
  username: string; name: string; email: string; busy: boolean;
  onEmailDirty: (changed: boolean) => void;
  onSave: (name: string, email: string) => void; children?: ReactNode;
}) {
  return <form key={JSON.stringify([username, name, email])} className="divide-y divide-stone-200" onSubmit={event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!busy) onSave(String(form.get("displayName")).trim(), String(form.get("email")).trim());
  }}>
    <AccountRow label={t`Username`} hint={t`Your sign-in name and public site address stay the same.`}>
      <input className="min-w-0 max-w-full bg-transparent text-right font-medium" aria-label={t`Username`}
        autoComplete="username" readOnly value={username} />
    </AccountRow>
    <AccountRow label={t`Display name`}>
      <input className="sync-input w-64 max-w-full" name="displayName" aria-label={t`Display name`}
        autoComplete="nickname" maxLength={255} defaultValue={name} disabled={busy} />
    </AccountRow>
    <AccountRow label={t`Email address`} hint={t`Verify your email to sign in by code or reset your password.`}>
      <input className="sync-input w-64 max-w-full" name="email" aria-label={t`Email address`}
        onChange={event => onEmailDirty(event.target.value.trim() !== email)}
        type="email" autoComplete="email" maxLength={255} defaultValue={email} disabled={busy} />
    </AccountRow>
    <div className="flex flex-wrap items-center justify-end gap-3 py-3">
      {children}
      <button type="submit" className="sidebar-action ml-auto px-3 text-brand-dark" title={t`Save profile`} disabled={busy}>
        <CheckIcon className="size-4" /><Trans>Save profile</Trans>
      </button>
    </div>
  </form>;
}
