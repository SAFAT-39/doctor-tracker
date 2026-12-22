"use client";

import { Stethoscope, Users } from "lucide-react";
import Link from "next/link";
import { StateMessage } from "@/components/shared/state-message";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CONDITIONS } from "@/features/patients/api";
import { useDashboard } from "./api";
import { ChartCard } from "./chart-card";
import { DonutChart, MonthlyChart, RankedChart } from "./charts";

// Same colour families as the condition badges in the patient table.
const CONDITION_COLORS: Record<(typeof CONDITIONS)[number], string> = {
  Stable: "#059669",
  "Under Treatment": "#f59e0b",
  Critical: "#dc2626",
  Recovered: "#0284c7",
};

export function DashboardView() {
  const { data, error, refetch } = useDashboard();

  // Keep showing loaded numbers if only a background refresh failed.
  if (!data) {
    return error ? (
      <StateMessage title="Could not load the dashboard" description={error.message} actionLabel="Try again" onAction={() => refetch()} />
    ) : (
      <div className="grid gap-4 sm:grid-cols-2" aria-label="Loading dashboard">
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
        <Skeleton className="h-80 sm:col-span-2" />
      </div>
    );
  }

  const totals = [
    { label: "Total doctors", value: data.totalDoctors, href: "/doctors", icon: Stethoscope },
    { label: "Total patients", value: data.totalPatients, href: "/patients", icon: Users },
  ];

  // Always list the conditions in the same order, including those with no patients.
  const byCondition = CONDITIONS.map((condition) => ({
    label: condition,
    color: CONDITION_COLORS[condition],
    count: data.patientsByCondition.find((item) => item.label === condition)?.count ?? 0,
  }));

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {totals.map(({ label, value, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="rounded-xl focus-visible:outline-2"
          >
            <Card className="transition-colors hover:bg-muted/50">
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">{label}</p>
                  <p className="mt-1 text-3xl font-semibold">
                    {value.toLocaleString("en")}
                  </p>
                </div>
                <Icon
                  className="size-8 text-primary transition-transform duration-300 group-hover/card:scale-110"
                  aria-hidden
                />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <ChartCard
        title="Admissions"
        description="Patients admitted in the last 12 months"
        data={data.admissionsByMonth}
      >
        <MonthlyChart data={data.admissionsByMonth} name="Admissions" />
      </ChartCard>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <ChartCard
          title="Patients per doctor"
          description="The 10 doctors with the most patients"
          data={data.patientsPerDoctor}
        >
          <RankedChart data={data.patientsPerDoctor} name="Patients" />
        </ChartCard>
        <div className="space-y-4">
          <ChartCard
            title="Patients by condition"
            description="All patients"
            data={byCondition}
          >
            <DonutChart data={byCondition} unit="patients" />
          </ChartCard>
          <ChartCard
            title="Doctors by specialization"
            description="All doctors"
            data={data.doctorsBySpecialization}
          >
            <RankedChart data={data.doctorsBySpecialization} name="Doctors" />
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
