"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";

export interface User {
  id: string;
  email: string;
  role: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export function useCurrentUser() {
  return useQuery({
    queryKey: ["me"],
    queryFn: () => api<{ user: User }>("/auth/me"),
    select: (data) => data.user,
  });
}

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: Credentials) => api("/auth/login", { method: "POST", body }),
    onSuccess: () => {
      queryClient.clear();
      router.replace("/dashboard");
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api("/auth/logout", { method: "POST" }),
    onSuccess: () => {
      // Drop cached data so the next person at this browser cannot see it.
      queryClient.clear();
      router.replace("/login");
    },
    onError: (error) => toast.error(error.message),
  });
}
