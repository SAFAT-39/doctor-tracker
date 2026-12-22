"use client";

import { Activity, LogOut, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NavLinks } from "./nav-links";

interface AppShellProps {
  userEmail: string;
  onLogout: () => void;
  loggingOut: boolean;
  children: React.ReactNode;
}

function Brand() {
  return (
    <span className="flex items-center gap-2 font-semibold text-primary">
      <Activity className="size-5" aria-hidden /> Doctor Tracker
    </span>
  );
}

export function AppShell({ userEmail, onLogout, loggingOut, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Shown at the bottom of both the sidebar and the mobile menu.
  const account = (
    <div className="mt-auto space-y-3 border-t pt-4">
      <p className="truncate px-1 text-sm text-muted-foreground" title={userEmail}>
        {userEmail}
      </p>
      <Button variant="outline" className="w-full" onClick={onLogout} disabled={loggingOut}>
        <LogOut aria-hidden /> Log out
      </Button>
    </div>
  );

  // On desktop the shell is exactly one screen tall and only <main> scrolls.
  return (
    <div className="flex flex-1 flex-col bg-muted/40 lg:h-dvh lg:flex-none lg:flex-row lg:overflow-hidden">
      <aside className="hidden w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r bg-background p-4 lg:flex">
        <div className="px-3 pt-2">
          <Brand />
        </div>
        <NavLinks />
        {account}
      </aside>

      <header className="sticky top-0 z-40 flex items-center justify-between border-b bg-background px-4 py-3 lg:hidden">
        <Brand />
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger render={<Button variant="outline" size="icon" aria-label="Open menu" />}>
            <Menu aria-hidden />
          </SheetTrigger>
          <SheetContent side="left" className="p-4">
            <SheetTitle className="px-3 pt-1">Menu</SheetTitle>
            <NavLinks onNavigate={() => setMenuOpen(false)} />
            {account}
          </SheetContent>
        </Sheet>
      </header>

      {/* min-w-0 stops wide tables stretching the page; relative keeps hidden elements inside. */}
      <main className="relative min-w-0 flex-1 p-4 sm:p-6 lg:overflow-y-auto lg:p-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
