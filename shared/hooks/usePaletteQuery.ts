import { useEffect, useState } from "react";

export function usePaletteQuery(open: boolean) {
  const [query, onQuery] = useState("");
  useEffect(() => {
    if (!open) onQuery("");
  }, [open]);
  return { open, query, onQuery };
}
