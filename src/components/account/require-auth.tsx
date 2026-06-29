"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { LogIn } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";

/** Gates a page behind the mock auth. Shows a sign-in prompt when signed out. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, hydrated } = useAuth();

  if (!hydrated) {
    return <div className="shell flex min-h-[50vh] items-center justify-center text-muted">Loading…</div>;
  }

  if (!user) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-carbon text-bone">
          <LogIn className="size-7" aria-hidden />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Sign in to continue</h1>
        <p className="mt-2 max-w-sm text-muted">Access your dashboard, order history and re-orders.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/login" className="inline-flex h-12 items-center rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">Sign in</Link>
          <Link href="/register" className="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/[0.03] px-7 font-semibold text-bone transition-colors hover:border-tick hover:text-tick">Create account</Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
