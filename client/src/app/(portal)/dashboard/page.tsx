import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Dashboard | Doctor Tracker" };

export default function DashboardPage() {
  return <PageHeader title="Dashboard" description="Analytics will appear here." />;
}
