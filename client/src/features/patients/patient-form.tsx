"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FormField, FormSelect } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { applyServerError } from "@/lib/form-errors";
import { CONDITIONS, GENDERS, type PatientValues } from "./api";

const schema = z.object({
  name: z.string().trim().min(2, "Use at least 2 characters").max(100),
  age: z.string().regex(/^\d{1,3}$/, "Enter the age in years").refine((age) => Number(age) <= 130, "Age must be 130 or less"),
  gender: z.string().min(1, "Select a gender"),
  phone: z.string().trim().regex(/^\+?[\d\s-]{7,20}$/, "Enter a valid phone number"),
  email: z.union([z.literal(""), z.email("Enter a valid email address")]),
  condition: z.string().min(1, "Select a condition"),
  diagnosis: z.string().max(500, "Use at most 500 characters"),
  admissionDate: z.iso.date("Choose the admission date"),
  doctorId: z.string().min(1, "Select a doctor").optional(),
});

interface PatientFormProps {
  defaultValues: PatientValues;
  submitLabel: string;
  // Pass this to let the user move the patient to another doctor.
  doctors?: { _id: string; name: string }[];
  onSave: (values: PatientValues) => Promise<unknown>;
}

// Used for adding and editing: the caller decides what saving means.
export function PatientForm({ defaultValues, submitLabel, doctors, onSave }: PatientFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PatientValues>({ resolver: zodResolver(schema), defaultValues });

  const submit = handleSubmit(async (values) => {
    try {
      await onSave(values);
    } catch (error) {
      applyServerError(error as Error, setError);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <FormField label="Name" autoComplete="off" error={errors.name?.message} {...register("name")} />
      </div>
      <FormField label="Age" inputMode="numeric" error={errors.age?.message} {...register("age")} />
      <FormSelect label="Gender" options={GENDERS} error={errors.gender?.message} {...register("gender")} />
      <FormField label="Phone" type="tel" autoComplete="off" error={errors.phone?.message} {...register("phone")} />
      <FormField label="Email (optional)" type="email" autoComplete="off" error={errors.email?.message} {...register("email")} />
      <FormSelect label="Condition" options={CONDITIONS} error={errors.condition?.message} {...register("condition")} />
      <FormField label="Admission date" type="date" error={errors.admissionDate?.message} {...register("admissionDate")} />
      <div className="sm:col-span-2">
        <FormField label="Diagnosis (optional)" error={errors.diagnosis?.message} {...register("diagnosis")} />
      </div>
      {doctors && (
        <div className="sm:col-span-2">
          <FormSelect
            label="Doctor"
            options={doctors.map((doctor) => ({ value: doctor._id, label: doctor.name }))}
            error={errors.doctorId?.message}
            {...register("doctorId")}
          />
        </div>
      )}

      {errors.root && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive sm:col-span-2">
          {errors.root.message}
        </p>
      )}

      <Button type="submit" className="h-10 sm:col-span-2" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
