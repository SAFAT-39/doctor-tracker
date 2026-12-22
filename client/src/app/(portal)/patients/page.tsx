import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { PatientList } from "@/features/patients/patient-list";

export const metadata: Metadata = { title: "Patients | Doctor Tracker" };

export default function PatientsPage() {
  return (
    <>
      <PageHeader title="Patients" description="Every patient across all doctors." />
      {/* Required because the list reads the URL's search parameters. */}
      <Suspense>
        <PatientList />
      </Suspense>
    </>
  );
}
