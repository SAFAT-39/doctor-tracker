"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface Count {
  label: string;
  count: number;
}

export interface Dashboard {
  totalDoctors: number;
  totalPatients: number;
  patientsPerDoctor: Count[];
  patientsByCondition: Count[];
  doctorsBySpecialization: Count[];
  admissionsByMonth: Count[];
}

export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: () => api<Dashboard>("/dashboard"),
  });
}
