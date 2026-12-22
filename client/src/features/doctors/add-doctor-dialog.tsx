"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { useCreateDoctor, useDoctorOptions, type NewDoctor } from "./api";

// Mirrors the server's rules to give quick feedback. The server still validates everything.
const text = z.string().trim().min(2, "Use at least 2 characters").max(100, "Use at most 100 characters");
const schema = z.object({
  name: text,
  specialization: text,
  hospital: text,
  phone: z.string().trim().regex(/^\+?[\d\s-]{7,20}$/, "Enter a valid phone number"),
  email: z.string().trim().pipe(z.email("Enter a valid email address")),
});

const emptyDoctor: NewDoctor = { name: "", specialization: "", hospital: "", phone: "", email: "" };

function AddDoctorForm({ onDone }: { onDone: () => void }) {
  const createDoctor = useCreateDoctor();
  const { data: options } = useDoctorOptions();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<NewDoctor>({ resolver: zodResolver(schema), defaultValues: emptyDoctor });

  // Puts a server error next to the field that caused it.
  function showServerError(error: Error) {
    if (!(error instanceof ApiError)) {
      setError("root", { message: "Could not reach the server" });
    } else if (error.status === 409) {
      setError("email", { message: "A doctor with this email already exists" });
    } else if (error.errors.length > 0) {
      for (const { field, message } of error.errors) setError(field as keyof NewDoctor, { message });
    } else {
      setError("root", { message: error.message });
    }
  }

  const submit = handleSubmit((values) =>
    createDoctor.mutate(values, {
      onSuccess: () => {
        toast.success(`${values.name} was added`);
        onDone();
      },
      onError: showServerError,
    }),
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <FormField label="Name" autoComplete="off" error={errors.name?.message} {...register("name")} />
      <FormField label="Specialization" list="specializations" error={errors.specialization?.message} {...register("specialization")} />
      <FormField label="Hospital" list="hospitals" error={errors.hospital?.message} {...register("hospital")} />
      <FormField label="Phone" type="tel" autoComplete="off" error={errors.phone?.message} {...register("phone")} />
      <FormField label="Email" type="email" autoComplete="off" error={errors.email?.message} {...register("email")} />

      {/* Suggestions of existing values; a new one can still be typed. */}
      <datalist id="specializations">
        {options?.specializations.map((value) => <option key={value} value={value} />)}
      </datalist>
      <datalist id="hospitals">
        {options?.hospitals.map((value) => <option key={value} value={value} />)}
      </datalist>

      {errors.root && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {errors.root.message}
        </p>
      )}

      <Button type="submit" className="h-10 w-full" disabled={createDoctor.isPending}>
        {createDoctor.isPending ? "Saving…" : "Save doctor"}
      </Button>
    </form>
  );
}

export function AddDoctorDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="h-10" />}>
        <Plus aria-hidden /> Add doctor
      </DialogTrigger>
      {/* The form unmounts when closed, so it always opens empty. */}
      <DialogContent className="max-h-[90dvh] overflow-y-auto p-5 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add doctor</DialogTitle>
          <DialogDescription>All fields are required.</DialogDescription>
        </DialogHeader>
        <AddDoctorForm onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
