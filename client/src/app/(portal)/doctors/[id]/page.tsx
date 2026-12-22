import type { Metadata } from "next";
import { Suspense } from "react";
import { DoctorDetail } from "@/features/doctors/doctor-detail";

export const metadata: Metadata = { title: "Doctor | Doctor Tracker" };

export default async function DoctorPage({ params }: PageProps<"/doctors/[id]">) {
  const { id } = await params;
  return (
    // Required because the patient list reads the URL's search parameters.
    <Suspense>
      <DoctorDetail id={id} />
    </Suspense>
  );
}
