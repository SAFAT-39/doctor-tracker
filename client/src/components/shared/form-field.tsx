import { useId } from "react";
import { useController, type Control, type FieldValues, type Path } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectMenu, type Option } from "./select-menu";

type FormFieldProps = React.ComponentProps<typeof Input> & {
  label: string;
  error?: string;
};

// Label, input and error message, linked for screen readers.
export function FormField({ label, error, ...inputProps }: FormFieldProps) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        className="h-10"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

type FormSelectProps<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  control: Control<T>;
  options: readonly Option[];
};

// The dropdown is not a native input, so it connects to the form through a controller.
export function FormSelect<T extends FieldValues>({ label, name, control, options }: FormSelectProps<T>) {
  const id = useId();
  const {
    field: { ref, value, onChange, onBlur },
    fieldState,
  } = useController({ name, control });
  const error = fieldState.error?.message;

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <SelectMenu
        id={id}
        ref={ref}
        value={value ?? ""}
        options={options}
        placeholder="Select…"
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
