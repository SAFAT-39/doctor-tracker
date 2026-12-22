"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { ApiError } from "@/lib/api";

// A session can expire while the app is open. A full page load also clears cached data.
function redirectIfLoggedOut(error: Error) {
  if (error instanceof ApiError && error.status === 401 && window.location.pathname !== "/login") {
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- the reload is wanted
    window.location.assign("/login");
  }
}

function createQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({ onError: redirectIfLoggedOut }),
    mutationCache: new MutationCache({ onError: redirectIfLoggedOut }),
    defaultOptions: {
      queries: {
        // Data stays fresh for 30 seconds, so moving between pages does not refetch each time.
        staleTime: 30_000,
        // Retrying cannot fix a 4xx such as "not logged in" or "invalid input".
        retry: (failures, error) => !(error instanceof ApiError && error.status < 500) && failures < 2,
      },
    },
  });
}

export function Providers({ children }: { children: React.ReactNode }) {
  // Created once per browser session, not on every render.
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
