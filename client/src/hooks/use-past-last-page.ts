"use client";

import { useEffect } from "react";
import type { Paginated } from "@/types/api";

// Deleting the only row on the last page would leave an empty page, so go back to the new last one.
export function usePastLastPage(
  data: Paginated<unknown> | undefined,
  isPlaceholderData: boolean,
  setParams: (changes: Record<string, string>) => void,
) {
  const lastPage = data && !isPlaceholderData && data.totalPages > 0 && data.page > data.totalPages ? data.totalPages : null;

  useEffect(() => {
    if (lastPage) setParams({ page: String(lastPage) });
  }, [lastPage, setParams]);
}
