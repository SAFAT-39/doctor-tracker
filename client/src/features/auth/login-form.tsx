"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin, type Credentials } from "./api";

const schema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export function LoginForm() {
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Credentials>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });

  // Stays disabled after success, while the dashboard loads.
  const busy = login.isPending || login.isSuccess;

  return (
    <form
      onSubmit={handleSubmit((values) => login.mutate(values))}
      noValidate
      className="space-y-5"
    >
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="username"
          className="h-10"
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
          {...register("email")}
        />
        <p id="email-error" className="text-sm text-destructive">
          {errors.email?.message}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          className="h-10"
          aria-invalid={!!errors.password}
          aria-describedby="password-error"
          {...register("password")}
        />
        <p id="password-error" className="text-sm text-destructive">
          {errors.password?.message}
        </p>
      </div>

      {login.error && (
        <p
          role="alert"
          className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {login.error.message}
        </p>
      )}

      <Button
        type="submit"
        className="h-10 w-full cursor-pointer"
        disabled={busy}
      >
        {busy && <LoaderCircle className="animate-spin" aria-hidden />}
        {busy ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
