import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { DashboardView } from "@/features/dashboard/dashboard-view";

export const metadata: Metadata = { title: "Dashboard | Doctor Tracker" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Doctors and patients at a glance." />
      <DashboardView />
    </>
  );
}
