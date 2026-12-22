"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser, useLogout } from "@/features/auth/api";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const { data: user, error, refetch } = useCurrentUser();
  const logout = useLogout();

  if (!user) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
        {error ? (
          <>
            <p className="text-sm text-muted-foreground">{error.message}</p>
            <Button variant="outline" onClick={() => refetch()}>Try again</Button>
          </>
        ) : (
          <Skeleton className="h-8 w-48" aria-label="Checking your session" />
        )}
      </div>
    );
  }

  return (
    <AppShell userEmail={user.email} onLogout={() => logout.mutate()} loggingOut={logout.isPending}>
      {children}
    </AppShell>
  );
}
