"use client";

import { Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";

interface SearchInputProps {
  value: string;
  onSearch: (value: string) => void;
  label: string;
}

// The input keeps its own text, so typing does not re-render the list on every key.
export function SearchInput({ value, onSearch, label }: SearchInputProps) {
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<number>(undefined);

  // Follow outside changes such as "Clear filters".
  useEffect(() => {
    if (input.current && input.current.value.trim() !== value) {
      window.clearTimeout(timer.current);
      input.current.value = value;
    }
  }, [value]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input
        ref={input}
        type="search"
        aria-label={label}
        placeholder="Name, email or phone"
        defaultValue={value}
        maxLength={100}
        className="h-10 bg-background pl-9"
        onChange={(event) => {
          const text = event.target.value.trim();
          // Wait for a 300 ms pause before searching.
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => onSearch(text), 300);
        }}
      />
    </div>
  );
}
