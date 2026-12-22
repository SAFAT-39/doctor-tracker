"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Paginated } from "@/types/api";

export const GENDERS = ["Male", "Female", "Other"] as const;
export const CONDITIONS = ["Stable", "Under Treatment", "Critical", "Recovered"] as const;

export interface Patient {
  _id: string;
  name: string;
  age: number;
  gender: (typeof GENDERS)[number];
  phone: string;
  email?: string;
  condition: (typeof CONDITIONS)[number];
  diagnosis?: string;
  admissionDate: string;
  doctorId: { _id: string; name: string } | null;
}

// What the form collects. Inputs give strings; the API converts age to a number.
export interface PatientValues {
  name: string;
  age: string;
  gender: string;
  phone: string;
  email: string;
  condition: string;
  diagnosis: string;
  admissionDate: string;
  // Only set when editing: a new patient gets the doctor from the URL.
  doctorId?: string;
}

export function usePatients(queryString: string) {
  return useQuery({
    queryKey: ["patients", "list", queryString],
    queryFn: () => api<Paginated<Patient>>(`/patients?${queryString}`),
    placeholderData: keepPreviousData,
  });
}

// A patient change also affects doctors' patient counts and the dashboard.
function useRefreshPatientData() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all(
      ["patients", "doctors", "dashboard"].map((key) => queryClient.invalidateQueries({ queryKey: [key] })),
    );
}

export function useAddPatient(doctorId: string) {
  const refresh = useRefreshPatientData();
  return useMutation({
    mutationFn: (patient: PatientValues) =>
      api(`/doctors/${doctorId}/patients`, { method: "POST", body: patient }),
    onSuccess: refresh,
  });
}

export function useUpdatePatient(id: string) {
  const refresh = useRefreshPatientData();
  return useMutation({
    mutationFn: (patient: PatientValues) => api(`/patients/${id}`, { method: "PATCH", body: patient }),
    onSuccess: refresh,
  });
}

export function useDeletePatient() {
  const refresh = useRefreshPatientData();
  return useMutation({
    mutationFn: (id: string) => api(`/patients/${id}`, { method: "DELETE" }),
    onSuccess: refresh,
  });
}
