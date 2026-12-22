"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Paginated } from "@/types/api";

export interface Doctor {
  _id: string;
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
  createdAt: string;
  patientCount: number;
}

interface DoctorOptions {
  specializations: string[];
  hospitals: string[];
  doctors: { _id: string; name: string }[];
}

// The query string is part of the key, so each page and filter combination is cached separately.
export function useDoctors(queryString: string) {
  return useQuery({
    queryKey: ["doctors", "list", queryString],
    queryFn: () => api<Paginated<Doctor>>(`/doctors?${queryString}`),
    // Keep showing the old rows while the next ones load.
    placeholderData: keepPreviousData,
  });
}

export function useDoctor(id: string) {
  return useQuery({
    queryKey: ["doctors", "detail", id],
    queryFn: () => api<Doctor>(`/doctors/${id}`),
  });
}

export function useDoctorOptions() {
  return useQuery({
    queryKey: ["doctors", "options"],
    queryFn: () => api<DoctorOptions>("/doctors/options"),
    staleTime: 5 * 60_000,
  });
}

export type NewDoctor = Pick<Doctor, "name" | "specialization" | "hospital" | "phone" | "email">;

export function useCreateDoctor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (doctor: NewDoctor) => api("/doctors", { method: "POST", body: doctor }),
    // Refetches the list, the filter options and the dashboard totals.
    onSuccess: () =>
      Promise.all(["doctors", "dashboard"].map((key) => queryClient.invalidateQueries({ queryKey: [key] }))),
  });
}
