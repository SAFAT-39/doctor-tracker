"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

// Plain text, or a value with a different label (such as an id with a name).
export type Option = string | { value: string; label: string };

export const toOption = (option: Option) =>
  typeof option === "string" ? { value: option, label: option } : option;

type SelectMenuProps = Omit<React.ComponentProps<typeof SelectTrigger>, "value" | "onChange"> & {
  value: string;
  options: readonly Option[];
  placeholder?: string;
  onChange: (value: string) => void;
};

// Our styled dropdown. The list opens under the field, lined up with its left edge.
export function SelectMenu({ value, options, placeholder, onChange, ...triggerProps }: SelectMenuProps) {
  const items = options.map(toOption);
  const selected = items.some((item) => item.value === value);

  return (
    <Select
      items={items}
      // null shows the placeholder.
      value={selected ? value : null}
      onValueChange={(next) => onChange(next ?? "")}
    >
      <SelectTrigger
        // An empty value such as "All hospitals" is a real choice, so it is not greyed out.
        className={cn(
          "w-full cursor-pointer bg-background px-3 font-normal text-foreground data-[size=default]:h-10",
          selected && "data-placeholder:text-foreground",
        )}
        {...triggerProps}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent
        align="start"
        alignItemWithTrigger={false}
        // About six options are visible; the rest scroll.
        className="max-h-[min(15rem,var(--available-height))] w-auto max-w-(--available-width) min-w-(--anchor-width) p-1"
      >
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value} className="cursor-pointer py-2 pl-2.5">
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
