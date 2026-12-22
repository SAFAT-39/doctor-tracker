import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { AddDoctorDialog } from "@/features/doctors/add-doctor-dialog";
import { DoctorList } from "@/features/doctors/doctor-list";

export const metadata: Metadata = { title: "Doctors | Doctor Tracker" };

export default function DoctorsPage() {
  return (
    <>
      <PageHeader
        title="Doctors"
        description="Search and filter your medical staff."
        action={<AddDoctorDialog />}
      />
      {/* Required because the list reads the URL's search parameters. */}
      <Suspense>
        <DoctorList />
      </Suspense>
    </>
  );
}
