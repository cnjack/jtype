import { t } from "@lingui/core/macro";

// Only translate the enumerations we own. Keep ids, user labels and unknown
// values intact so display choices never change the data written to a file.
export function priorityLabel(value: string): string {
  switch (value) {
    case "urgent": return t`Urgent`;
    case "high": return t`High`;
    case "medium": return t`Medium`;
    case "low": return t`Low`;
    case "none": return t`No priority`;
    default: return value;
  }
}

export function roleLabel(value?: string | null): string {
  switch (value) {
    case "owner": return t`Owner`;
    case "admin": return t`Admin`;
    case "editor": return t`Editor`;
    case "viewer": return t`Viewer`;
    case "member": return t`Member`;
    case "user": return t`User`;
    default: return value ?? "";
  }
}

// Keep raw errors in the transport and retry layers. Translate at the UI boundary.
export function displayError(error: unknown, fallback?: string): string {
  const detail = (error instanceof Error ? error.message : String(error ?? "")).replace(/^Error: /, "");
  switch (detail.toLowerCase()) {
    case "invalid credentials":
    case "invalid username or password": return t`Invalid credentials`;
    case "username already exists": return t`Username already exists`;
    case "invalid email": return t`Invalid email address`;
    case "display name too long": return t`Display name is too long.`;
    case "choose a different password": return t`Choose a different password.`;
    case "current password is incorrect": return t`Current password is incorrect.`;
    case "email already in use": return t`Email already in use`;
    case "invalid verification code":
    case "wrong code":
    case "invalid code": return t`Invalid verification code`;
    case "invalid or expired code":
    case "code expired, request a new one": return t`Code invalid or expired. Request a new code.`;
    case "too many wrong attempts, request a new code": return t`Too many attempts. Request a new code.`;
    case "request a login code first": return t`Request a login code first.`;
    case "username must be 3-80 chars: a-z, 0-9, - or _": return t`Use 3–80 letters, digits, hyphens or underscores for your username.`;
    case "password must be at least 6 characters": return t`Password must be at least 6 characters`;
    case "workspace name must be 1-160 characters": return t`Use 1–160 characters for the workspace name.`;
    case "verification link is invalid or expired": return t`The verification link is invalid or expired.`;
    case "reset link is invalid or expired": return t`The reset link is invalid or expired.`;
    case "set an email in your profile first": return t`Set an email address in your profile first.`;
    case "this link no longer matches your current email": return t`This link no longer matches your current email.`;
    case "unauthorized": return t`Sign in again to continue.`;
    case "forbidden":
    case "permission denied": return t`Permission denied`;
    case "not found": return t`Not found`;
    case "failed to fetch":
    case "load failed": return t`Connection failed. Check your network and try again.`;
    case "board configuration must be a json object.": return t`Board configuration must be a JSON object.`;
    case "board configuration is missing a non-empty id.": return t`Board configuration is missing a non-empty id.`;
    case "board configuration must contain columns with string key and name values.": return t`Board configuration must contain columns with string key and name values.`;
    case "board configuration has invalid project metadata.": return t`Board configuration has invalid project metadata.`;
    case "board configuration has an invalid swimlane migration.": return t`Board configuration has an invalid swimlane migration.`;
    case "empty diagram.": return t`Empty diagram.`;
    case "could not parse the diagram xml.": return t`Could not parse the diagram XML.`;
    case "could not decompress the diagram data.": return t`Could not decompress the diagram data.`;
    case "no diagram content found in this file.": return t`No diagram content found in this file.`;
    default: {
      const failed = fallback || t`Request failed`;
      return detail ? `${failed} · ${detail}` : failed;
    }
  }
}

export function statusLabel(value: string): string {
  switch (value) {
    case "active": return t`Active`;
    case "inactive": return t`Inactive`;
    case "failed": return t`Failed`;
    case "error": return t`Error`;
    case "pending": return t`Pending`;
    case "verified": return t`Verified`;
    case "unverified": return t`Unverified`;
    case "expired": return t`Expired`;
    case "issued": return t`Issued`;
    case "disabled": return t`Disabled`;
    case "enabled": return t`Enabled`;
    default: return value;
  }
}
