"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { DEMO_CREDENTIALS } from "@/lib/mock-users";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TickLogo } from "@/components/brand/tick-logo";

function getSafeNext() {
  if (typeof window === "undefined") return null;
  const next = new URLSearchParams(window.location.search).get("next");
  return next?.startsWith("/") && !next.startsWith("//") ? next : null;
}

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error ?? "Could not sign in.");
      return;
    }
    setError(null);
    const isAdmin = email.trim().toLowerCase() === "admin@tick.jo";
    const next = getSafeNext();
    router.push(isAdmin ? "/admin" : next || "/account");
  };

  return (
    <div className="bg-carbon">
      <div className="shell flex min-h-[80vh] items-center justify-center py-16">
        <div className="w-full max-w-md">
          <div className="text-center">
            <TickLogo className="text-2xl" />
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-muted">Sign in to track orders and re-order in a tap.</p>
          </div>

          <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-line bg-chalk p-7 shadow-card">
            {error && (
              <p role="alert" className="rounded-xl bg-tick/10 px-4 py-3 text-sm text-tick-dark">{error}</p>
            )}
            <div>
              <Label htmlFor="email" required>Email</Label>
              <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="password" required>Password</Label>
              <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" size="lg" className="w-full">Sign in</Button>
            <p className="text-center text-sm text-muted">
              No account?{" "}
              <Link href="/register" className="font-semibold text-tick hover:underline">Create one</Link>
            </p>
          </form>

          <div className="mt-6 rounded-2xl border border-dashed border-line-strong bg-chalk/60 p-4">
            <p className="eyebrow text-muted">Demo accounts (mock auth)</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {DEMO_CREDENTIALS.map((c) => (
                <button
                  key={c.email}
                  type="button"
                  onClick={() => { setEmail(c.email); setPassword(c.password); setError(null); }}
                  className="rounded-md border border-line-strong bg-chalk px-3 py-1.5 text-xs font-medium transition-colors hover:border-tick hover:text-tick"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
