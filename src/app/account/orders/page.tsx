"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { useStore } from "@/components/providers/store-provider";
import { RequireAuth } from "@/components/account/require-auth";
import { OrderCard } from "@/components/account/order-card";

export default function OrdersPage() {
  return (
    <RequireAuth>
      <Orders />
    </RequireAuth>
  );
}

function Orders() {
  const { user } = useAuth();
  const { orders } = useStore();
  if (!user) return null;

  const myOrders = orders
    .filter((o) => o.userId === user.id)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  return (
    <div className="bg-carbon text-bone">
      <div className="shell py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted">
          <Link href="/account" className="transition-colors hover:text-bone">Account</Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="text-bone">Orders</span>
        </nav>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Order history</h1>

        {myOrders.length === 0 ? (
          <div className="card-sheen mt-8 rounded-3xl border border-dashed border-line-strong bg-chalk p-12 text-center">
            <p className="text-lg font-semibold">No orders yet</p>
            <Link href="/shop" className="mt-4 inline-flex h-11 items-center rounded-full bg-tick px-6 font-semibold text-white transition-colors hover:bg-tick-dark">Start shopping</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {myOrders.map((o) => (
              <OrderCard key={o.code} order={o} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
