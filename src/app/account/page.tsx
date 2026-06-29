"use client";

import Link from "next/link";
import { Briefcase, LogOut, Package, ShoppingBag, Wallet } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { useStore } from "@/components/providers/store-provider";
import { RequireAuth } from "@/components/account/require-auth";
import { OrderCard } from "@/components/account/order-card";
import { Badge } from "@/components/ui/badge";
import { formatJOD } from "@/lib/utils";

export default function AccountPage() {
  return (
    <RequireAuth>
      <Dashboard />
    </RequireAuth>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();
  const { orders, inquiries } = useStore();
  if (!user) return null;

  const myOrders = orders
    .filter((o) => o.userId === user.id)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  const totalSpent = myOrders.reduce((sum, o) => sum + o.total, 0);
  const myInquiries = inquiries.filter((q) => q.userId === user.id);

  const stats = [
    { icon: Package, label: "Orders placed", value: String(myOrders.length) },
    { icon: Wallet, label: "Total spent", value: formatJOD(totalSpent) },
    { icon: ShoppingBag, label: "Most recent", value: myOrders[0]?.code ?? "—" },
  ];

  return (
    <div className="bg-carbon text-bone">
      <section className="border-b border-line bg-black/35">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-12">
          <div>
            <p className="eyebrow text-tick">My account</p>
            <h1 className="mt-2 flex items-center gap-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Hi, {user.name.split(" ")[0]}
              <Badge variant="outline" className="capitalize">{user.role}</Badge>
            </h1>
            <p className="mt-2 text-muted">{user.email}</p>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-bone transition-colors hover:border-tick hover:text-tick"
          >
            <LogOut className="size-4" aria-hidden /> Sign out
          </button>
        </div>
      </section>

      <div className="shell py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card-sheen rounded-2xl border border-line bg-chalk p-6 shadow-card">
                <Icon className="size-5 text-tick" aria-hidden />
                <p className="mt-4 eyebrow text-muted">{s.label}</p>
                <p className="tnum mt-1 text-2xl font-extrabold tracking-tight">{s.value}</p>
              </div>
            );
          })}
        </div>

        {user.role === "business" && (
          <div className="card-sheen mt-8 rounded-2xl border border-line bg-chalk p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold"><Briefcase className="size-5 text-tick" aria-hidden /> B2B inquiries</h2>
              <Link href="/b2b" className="text-sm font-semibold text-tick hover:underline">New inquiry</Link>
            </div>
            {myInquiries.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No inquiries yet. Submit a bulk request from the B2B page.</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {myInquiries.map((q) => (
                  <li key={q.id} className="flex items-center justify-between rounded-xl border border-line bg-black/25 px-4 py-3 text-sm">
                    <span>{q.monthlyQty} · {q.businessType}</span>
                    <Badge variant="red">{q.status}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-10 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Recent orders</h2>
          <Link href="/account/orders" className="text-sm font-semibold text-tick hover:underline">View all</Link>
        </div>

        {myOrders.length === 0 ? (
          <div className="card-sheen mt-4 rounded-3xl border border-dashed border-line-strong bg-chalk p-10 text-center">
            <p className="font-semibold">No orders yet</p>
            <Link href="/shop" className="mt-4 inline-flex h-11 items-center rounded-full bg-tick px-6 font-semibold text-white transition-colors hover:bg-tick-dark">Start shopping</Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {myOrders.slice(0, 4).map((o) => (
              <OrderCard key={o.code} order={o} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
