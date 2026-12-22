"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";

// Keeps search, filters and page number in the URL, so refresh, Back and shared links work.
export function useListParams() {
  const pathname = usePathname();
  const params = useSearchParams();

  const setParams = useCallback((changes: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search);
    // A new search or filter starts again from the first page.
    if (!("page" in changes)) next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    // Next.js picks this up in useSearchParams without asking the server for the page again.
    window.history.replaceState(null, "", next.size ? `${pathname}?${next}` : pathname);
  }, [pathname]);

  const clearParams = () => window.history.replaceState(null, "", pathname);

  return { params, setParams, clearParams };
}
