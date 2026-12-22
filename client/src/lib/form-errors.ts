import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "./api";

// Shows API errors on the matching form fields, or above the submit button.
export function applyServerError<T extends FieldValues>(error: Error, setError: UseFormSetError<T>) {
  if (error instanceof ApiError && error.errors.length > 0) {
    for (const { field, message } of error.errors) setError(field as Path<T>, { message });
    return;
  }
  setError("root", { message: error instanceof ApiError ? error.message : "Could not reach the server" });
}
