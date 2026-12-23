import { Activity } from "lucide-react";
import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = { title: "Sign in | Doctor Tracker" };

export default function LoginPage() {
  // Below desktop the top half is green, and the equal outer rows keep the form in the middle.
  return (
    <main className="grid h-dvh overflow-y-auto grid-rows-[minmax(min-content,1fr)_auto_1fr] bg-[linear-gradient(to_bottom,var(--primary)_50%,transparent_50%)] lg:h-auto lg:flex-1 lg:grid-cols-2 lg:grid-rows-1 lg:bg-none">
      {/* Phone and tablet heading. Desktop has its own panel below. */}
      <header className="flex flex-col items-center justify-end gap-4 px-6 py-6 text-center text-primary-foreground lg:hidden">
        <p className="flex items-center gap-2 text-lg font-semibold">
          <Activity aria-hidden /> Doctor Tracker
        </p>
        <div className="max-w-sm space-y-2 md:max-w-md">
          <p className="text-3xl font-semibold tracking-tight text-balance">Doctors and patients, in one place.</p>
          <p className="text-sm text-primary-foreground/80">Administrator access only</p>
        </div>
      </header>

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

      <section className="flex justify-center px-4 lg:items-center lg:p-6">
        <div className="w-full max-w-sm space-y-8 rounded-2xl border bg-card p-6 shadow-lg md:max-w-md md:p-8 lg:max-w-sm lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
            <p className="text-sm text-muted-foreground">Enter your admin account details.</p>
          </div>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
