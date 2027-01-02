import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";

/** A running client can outlive the hashed board chunk during deployment.
 * Keep navigation available and leave reloading to the user. */
export function BoardLoadError() {
  return <div role="alert" className="m-auto flex items-center gap-2 text-sm">
    <Trans>Request failed</Trans>
    <button type="button" className="subtle-button" title={t`Refresh`} aria-label={t`Refresh`}
      onClick={() => window.location.reload()}>
      <ArrowPathIcon className="size-4" />
    </button>
  </div>;
}
