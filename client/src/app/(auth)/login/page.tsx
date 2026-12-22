import { Activity } from "lucide-react";
import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = { title: "Sign in | Doctor Tracker" };

export default function LoginPage() {
  return (
    <main className="grid flex-1 lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <p className="flex items-center gap-2 text-lg font-semibold">
          <Activity aria-hidden /> Doctor Tracker
        </p>
        <div className="max-w-md space-y-3">
          <h2 className="text-4xl font-semibold tracking-tight">Doctors and patients, in one place.</h2>
          <p className="text-primary-foreground/80">
            Manage records, find anyone quickly and see how your care teams are doing.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/70">Administrator access only</p>
      </section>

      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-8">
          <div className="space-y-2">
            <p className="flex items-center gap-2 font-semibold text-primary lg:hidden">
              <Activity aria-hidden /> Doctor Tracker
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
            <p className="text-sm text-muted-foreground">Enter your admin account details.</p>
          </div>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
