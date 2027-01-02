import { useState } from "react";

type CopyResult = { id: string; state: "busy" | "copied" | "failed" };

/** A single clipboard and one outcome for all versions in this dialog. */
export function useRecoveryCopy() {
  const [result, setResult] = useState<CopyResult | null>(null);
  async function copy(field: HTMLTextAreaElement, text: string) {
    setResult({ id: field.id, state: "busy" });
    let timeout: number | undefined;
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise<never>((_, reject) => { timeout = window.setTimeout(reject, 8000); }),
      ]);
      setResult({ id: field.id, state: "copied" });
    } catch {
      if (field.isConnected) {
        field.focus();
        field.select();
      }
      setResult({ id: field.id, state: "failed" });
    } finally {
      window.clearTimeout(timeout);
    }
  }
  return { result, copy, busy: result?.state === "busy" };
}
