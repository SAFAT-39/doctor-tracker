"use client";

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
    <>
      <header className="flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-6">
        <span className="font-semibold">Doctor Tracker</span>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-muted-foreground sm:inline">{user.email}</span>
          <Button variant="outline" onClick={() => logout.mutate()} disabled={logout.isPending}>
            Log out
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </>
  );
}
