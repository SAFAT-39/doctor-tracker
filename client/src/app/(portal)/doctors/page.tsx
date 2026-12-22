import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Doctors | Doctor Tracker" };

export default function DoctorsPage() {
  return <PageHeader title="Doctors" description="The doctor list will appear here." />;
}
