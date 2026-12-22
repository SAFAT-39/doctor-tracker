"use client";

import { Pencil } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { StateMessage } from "@/components/shared/state-message";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useDoctorOptions } from "@/features/doctors/api";
import { useUpdatePatient, type Patient, type PatientValues } from "./api";
import { PatientForm } from "./patient-form";

const toFormValues = (patient: Patient): PatientValues => ({
  name: patient.name,
  age: String(patient.age),
  gender: patient.gender,
  phone: patient.phone,
  email: patient.email ?? "",
  condition: patient.condition,
  diagnosis: patient.diagnosis ?? "",
  // The API sends a full timestamp; a date input needs YYYY-MM-DD.
  admissionDate: patient.admissionDate.slice(0, 10),
  doctorId: patient.doctorId?._id ?? "",
});

// Only mounted while the dialog is open, so doctors are not fetched for every row.
function EditPatientForm({ patient, onDone }: { patient: Patient; onDone: () => void }) {
  const updatePatient = useUpdatePatient(patient._id);
  const { data: options, error, refetch } = useDoctorOptions();

  async function save(values: PatientValues) {
    await updatePatient.mutateAsync(values);
    toast.success(`${values.name} was updated`);
    onDone();
  }

  if (!options) {
    return error ? (
      <StateMessage title="Could not load doctors" description={error.message} actionLabel="Try again" onAction={() => refetch()} />
    ) : (
      // The select needs its options before it can show the current doctor.
      <Skeleton className="h-96 w-full" aria-label="Loading form" />
    );
  }

  return (
    <PatientForm
      defaultValues={toFormValues(patient)}
      doctors={options.doctors}
      submitLabel="Save changes"
      onSave={save}
    />
  );
}

export function EditPatientDialog({ patient }: { patient: Patient }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className={"hover: cursor-pointer"} variant="ghost" size="icon" aria-label={`Edit ${patient.name}`} />}>
        <Pencil aria-hidden />
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto p-5 text-left sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit patient</DialogTitle>
          <DialogDescription>Update {patient.name}’s details.</DialogDescription>
        </DialogHeader>
        <EditPatientForm patient={patient} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
