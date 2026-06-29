"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import type { Role } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TickLogo } from "@/components/brand/tick-logo";
import { cn } from "@/lib/utils";

function getSafeNext() {
  if (typeof window === "undefined") return null;
  const next = new URLSearchParams(window.location.search).get("next");
  return next?.startsWith("/") && !next.startsWith("//") ? next : null;
}

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [role, setRole] = useState<Role>("customer");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password !== String(f.get("confirm"))) {
      setError("Passwords don't match.");
      return;
    }
    if (password.length < 6) {
      setError("Use at least 6 characters for your password.");
      return;
    }
    const res = register({
      name: String(f.get("name")),
      email: String(f.get("email")),
      password,
      role,
      company: role === "business" ? String(f.get("company") || "") : undefined,
      phone: String(f.get("phone") || "") || undefined,
    });
    if (!res.ok) {
      setError(res.error ?? "Could not create account.");
      return;
    }
    router.push(getSafeNext() || (role === "business" ? "/b2b" : "/account"));
  };

  return (
    <div className="bg-carbon">
      <div className="shell flex min-h-[85vh] items-center justify-center py-16">
        <div className="w-full max-w-md">
          <div className="text-center">
            <TickLogo className="text-2xl" />
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Create your account</h1>
            <p className="mt-2 text-sm text-muted">Customers shop and track orders. Business accounts submit bulk inquiries.</p>
          </div>

          <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-line bg-chalk p-7 shadow-card">
            {error && <p role="alert" className="rounded-xl bg-tick/10 px-4 py-3 text-sm text-tick-dark">{error}</p>}

            <div className="grid grid-cols-2 gap-2">
              {(["customer", "business"] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={cn(
                    "rounded-md border px-4 py-3 text-sm font-semibold capitalize transition-colors",
                    role === r ? "border-tick bg-tick/15 text-tick" : "border-line-strong text-muted hover:border-tick/60"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>

            <div>
              <Label htmlFor="name" required>{role === "business" ? "Contact name" : "Full name"}</Label>
              <Input id="name" name="name" required autoComplete="name" />
            </div>
            {role === "business" && (
              <div>
                <Label htmlFor="company" required>Company name</Label>
                <Input id="company" name="company" required />
              </div>
            )}
            <div>
              <Label htmlFor="email" required>Email</Label>
              <Input id="email" name="email" type="email" required autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="07XXXXXXXX" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="password" required>Password</Label>
                <Input id="password" name="password" type="password" required autoComplete="new-password" />
              </div>
              <div>
                <Label htmlFor="confirm" required>Confirm</Label>
                <Input id="confirm" name="confirm" type="password" required autoComplete="new-password" />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">Create account</Button>
            <p className="text-center text-sm text-muted">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-tick hover:underline">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
