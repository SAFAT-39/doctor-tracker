interface SelectFilterProps {
  label: string;
  allLabel: string;
  value: string;
  // Plain text, or a value with a different label (such as an id with a name).
  options: (string | { value: string; label: string })[];
  onChange: (value: string) => void;
}

const fieldClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function SelectFilter({ label, allLabel, value, options, onChange }: SelectFilterProps) {
  return (
    <label className="block space-y-1 text-xs font-medium text-muted-foreground">
      {label}
      <select className={`${fieldClass} text-foreground`} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((option) => {
          const { value, label } = typeof option === "string" ? { value: option, label: option } : option;
          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>
    </label>
  );
}

interface DateFilterProps {
  label: string;
  value: string;
  min?: string;
  max?: string;
  onChange: (value: string) => void;
}

export function DateFilter({ label, value, min, max, onChange }: DateFilterProps) {
  return (
    <label className="block space-y-1 text-xs font-medium text-muted-foreground">
      {label}
      <input
        type="date"
        className={`${fieldClass} text-foreground`}
        value={value}
        min={min || undefined}
        max={max || undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
