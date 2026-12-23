"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export interface ActiveFilter {
  key: string;
  label: string;
}

interface FilterBarProps {
  search: React.ReactNode;
  // The filter fields. Shown inline on desktop and in a bottom panel below that.
  children: React.ReactNode;
  gridClassName: string;
  active: ActiveFilter[];
  filtered: boolean;
  total?: number;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function FilterBar({ search, children, gridClassName, active, filtered, total, onRemove, onClear }: FilterBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="min-w-0 flex-1">{search}</div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<Button variant="outline" className="h-10 gap-2 bg-background px-3 shadow-xs lg:hidden" />}>
            <SlidersHorizontal aria-hidden /> Filters
            {active.length > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                {active.length}
              </span>
            )}
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85dvh] gap-0 overflow-y-auto rounded-t-3xl">
            <div className="mx-auto w-full max-w-xl p-5">
              <div className="mx-auto -mt-2 mb-4 h-1 w-10 rounded-full bg-muted-foreground/25" aria-hidden />
              <SheetTitle className="text-lg font-semibold">Filters</SheetTitle>
              <SheetDescription>Results update as you choose.</SheetDescription>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>
              <div className="mt-6 flex gap-3">
                <Button variant="outline" className="h-11 flex-1" onClick={onClear} disabled={!filtered}>
                  Clear all
                </Button>
                <Button className="h-11 flex-1" onClick={() => setOpen(false)}>
                  {total === undefined ? "Show results" : `Show ${total} ${total === 1 ? "result" : "results"}`}
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {active.length > 0 && (
        <ul className="flex flex-wrap gap-2 lg:hidden" aria-label="Active filters">
          {active.map(({ key, label }) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => onRemove(key)}
                aria-label={`Remove filter: ${label}`}
                className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 pr-2.5 pl-3 text-xs font-medium text-primary"
              >
                {label}
                <X className="size-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={cn("hidden gap-3 lg:grid", gridClassName)}>{children}</div>
      {filtered && (
        <Button
          className="hidden cursor-pointer border-primary/30 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground lg:inline-flex"
          variant="outline"
          onClick={onClear}
        >
          <X aria-hidden /> Clear filters
        </Button>
      )}
    </div>
  );
}
