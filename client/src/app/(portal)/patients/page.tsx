import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Patients | Doctor Tracker" };

export default function PatientsPage() {
  return <PageHeader title="Patients" description="The patient list will appear here." />;
}
