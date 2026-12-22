"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAddPatient, type PatientValues } from "./api";
import { PatientForm } from "./patient-form";

const emptyPatient = (): PatientValues => ({
  name: "",
  age: "",
  gender: "",
  phone: "",
  email: "",
  condition: "",
  diagnosis: "",
  admissionDate: new Date().toISOString().slice(0, 10),
});

export function AddPatientDialog({ doctorId, doctorName }: { doctorId: string; doctorName: string }) {
  const [open, setOpen] = useState(false);
  const addPatient = useAddPatient(doctorId);

  async function save(values: PatientValues) {
    await addPatient.mutateAsync(values);
    toast.success(`${values.name} was added`);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="h-10" />}>
        <Plus aria-hidden /> Add patient
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto p-5 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add patient</DialogTitle>
          <DialogDescription>Under the care of {doctorName}.</DialogDescription>
        </DialogHeader>
        <PatientForm defaultValues={emptyPatient()} submitLabel="Save patient" onSave={save} />
      </DialogContent>
    </Dialog>
  );
}
