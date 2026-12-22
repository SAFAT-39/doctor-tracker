import type { Patient } from "./api";
import { DeletePatientButton } from "./delete-patient-button";
import { EditPatientDialog } from "./edit-patient-dialog";

export function PatientActions({ patient }: { patient: Patient }) {
  return (
    <div className="flex justify-end gap-1">
      <EditPatientDialog patient={patient} />
      <DeletePatientButton patient={patient} />
    </div>
  );
}
