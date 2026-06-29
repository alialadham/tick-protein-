"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, LogIn, ShoppingBag, Wallet } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { useStore } from "@/components/providers/store-provider";
import { generateOrderCode } from "@/lib/orders";
import { locations } from "@/lib/locations";
import type { Order } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatJOD } from "@/lib/utils";
import { site } from "@/lib/site";

const AREAS = [...new Set(locations.map((l) => l.area))].sort();

export default function CheckoutPage() {
  const { items, totals, clear } = useCart();
  const { user, hydrated: authReady, logout } = useAuth();
  const { placeOrder } = useStore();
  const [placed, setPlaced] = useState<Order | null>(null);
  const [payment, setPayment] = useState<Order["paymentMethod"]>("Cash on Delivery");

  if (placed) {
    return (
      <div className="bg-carbon">
        <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-success text-white">
            <CheckCircle2 className="size-8" aria-hidden />
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight">Order placed.</h1>
          <p className="mt-2 max-w-md text-muted">
            Thanks, {placed.customer.name.split(" ")[0]}. We&apos;ll confirm your order by phone shortly.
          </p>
          <div className="mt-6 rounded-2xl border border-line bg-chalk px-8 py-6 shadow-card">
            <p className="eyebrow text-muted">Order code</p>
            <p className="tnum mt-1 text-3xl font-extrabold tracking-tight text-tick">{placed.code}</p>
            <p className="mt-3 tnum text-sm text-muted">
              {placed.totalQty} cans · {formatJOD(placed.total)} · {placed.paymentMethod}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {user ? (
              <Link href="/account/orders" className="inline-flex h-12 items-center rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">
                View my orders
              </Link>
            ) : (
              <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">
                Keep shopping
              </Link>
            )}
            <Link href="/" className="inline-flex h-12 items-center rounded-md border border-white/20 px-7 font-semibold text-bone transition-colors hover:border-tick hover:text-tick">
              Back home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!authReady) {
    return (
      <div className="shell flex min-h-[55vh] items-center justify-center py-20 text-muted">
        Loading checkout…
      </div>
    );
  }

  if (!user || user.role === "admin") {
    return (
      <div className="bg-carbon">
        <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-chalk text-bone">
            <LogIn className="size-7 text-tick" aria-hidden />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Sign in required</h1>
          <p className="mt-2 max-w-md text-muted">
            Please sign in or create an account to complete checkout.
          </p>
          {user?.role === "admin" && (
            <p className="mt-2 max-w-md text-sm text-muted">
              Admin accounts are for store management. Sign out and use a customer or business account for checkout.
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {!user ? (
              <>
                <Link href="/login?next=/checkout" className="inline-flex h-12 items-center rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">
                  Sign in
                </Link>
                <Link href="/register?next=/checkout" className="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/[0.03] px-7 font-semibold text-bone transition-colors hover:border-tick hover:text-tick">
                  Create account
                </Link>
              </>
            ) : (
              <button onClick={logout} className="inline-flex h-12 items-center rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">
                Sign out
              </button>
            )}
            <Link href="/cart" className="inline-flex h-12 items-center rounded-md border border-white/20 px-7 font-semibold text-bone transition-colors hover:border-tick hover:text-tick">
              Back to cart
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <ShoppingBag className="size-10 text-muted" aria-hidden />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Nothing to check out</h1>
        <p className="mt-2 text-muted">Your cart is empty.</p>
        <Link href="/shop" className="mt-6 inline-flex h-12 items-center rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">
          Go to shop
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const order: Order = {
      code: generateOrderCode(),
      userId: user?.id ?? null,
      customer: {
        name: String(form.get("name") || ""),
        email: String(form.get("email") || ""),
        phone: String(form.get("phone") || ""),
        address: String(form.get("address") || ""),
        area: String(form.get("area") || ""),
        notes: String(form.get("notes") || "") || undefined,
      },
      items: items.map((i) => ({
        slug: i.slug,
        name: i.name,
        flavorName: i.flavorName,
        flavorColor: i.flavorColor,
        image: i.image,
        qty: i.qty,
      })),
      totalQty: totals.totalQty,
      unitPrice: totals.unitPrice,
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      paymentMethod: payment,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    placeOrder(order);
    clear();
    setPlaced(order);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="bg-carbon">
      <div className="shell py-12 sm:py-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Checkout</h1>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="space-y-8">
            {/* Delivery details */}
            <fieldset className="card-sheen rounded-3xl border border-line bg-chalk p-6 shadow-card">
              <legend className="px-2 text-lg font-bold tracking-tight">Delivery details</legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="name" required>Full name</Label>
                  <Input id="name" name="name" required defaultValue={user?.name} autoComplete="name" />
                </div>
                <div>
                  <Label htmlFor="email" required>Email</Label>
                  <Input id="email" name="email" type="email" required defaultValue={user?.email} autoComplete="email" />
                </div>
                <div>
                  <Label htmlFor="phone" required>Phone number</Label>
                  <Input id="phone" name="phone" type="tel" required defaultValue={user?.phone} autoComplete="tel" placeholder="07XXXXXXXX" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address" required>Address</Label>
                  <Input id="address" name="address" required autoComplete="street-address" placeholder="Building, street, floor" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="area" required>Delivery area</Label>
                  <Select id="area" name="area" required defaultValue="">
                    <option value="" disabled>Select your area in Amman</option>
                    {AREAS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                    <option value="Other">Other (we&apos;ll call to confirm)</option>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="notes">Order notes</Label>
                  <Textarea id="notes" name="notes" placeholder="Anything we should know? (optional)" />
                </div>
              </div>
            </fieldset>

            {/* Payment */}
            <fieldset className="card-sheen rounded-3xl border border-line bg-chalk p-6 shadow-card">
              <legend className="px-2 text-lg font-bold tracking-tight">Payment method</legend>
              <p className="mt-1 px-2 text-xs text-muted">Payments aren&apos;t processed online yet — you&apos;ll settle on delivery.</p>
              <div className="mt-4 space-y-3">
                <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${payment === "Cash on Delivery" ? "border-tick bg-tick/5" : "border-line-strong"}`}>
                  <input type="radio" name="payment" className="mt-1 accent-[#e2231a]" checked={payment === "Cash on Delivery"} onChange={() => setPayment("Cash on Delivery")} />
                  <span>
                    <span className="block font-semibold">Cash on Delivery</span>
                    <span className="block text-sm text-muted">Pay the driver when your order arrives.</span>
                  </span>
                </label>
                <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${payment === "Zain Cash" ? "border-tick bg-tick/5" : "border-line-strong"}`}>
                  <input type="radio" name="payment" className="mt-1 accent-[#e2231a]" checked={payment === "Zain Cash"} onChange={() => setPayment("Zain Cash")} />
                  <span>
                    <span className="flex items-center gap-2 font-semibold">
                      <Wallet className="size-4 text-ember" aria-hidden /> Zain Cash
                    </span>
                    <span className="block text-sm text-muted">Send to <span className="tnum font-medium text-bone">{site.zainCash}</span> and reference your order code.</span>
                  </span>
                </label>
              </div>
            </fieldset>
          </div>

          {/* Summary */}
          <aside className="card-sheen rounded-3xl border border-line bg-chalk p-6 shadow-card lg:sticky lg:top-24">
            <h2 className="text-xl font-bold tracking-tight">Your order</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {items.map((i) => (
                <li key={i.key} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: i.flavorColor }} aria-hidden />
                    <span className="text-muted">{i.qty}× {i.name} · {i.flavorName}</span>
                  </span>
                  <span className="tnum font-medium">{formatJOD(i.qty * totals.unitPrice)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tnum">{formatJOD(totals.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd className="tnum">{totals.deliveryFee === 0 ? <span className="text-success">Free</span> : formatJOD(totals.deliveryFee)}</dd></div>
              <div className="flex justify-between border-t border-line pt-2.5 text-base"><dt className="font-bold">Total</dt><dd className="tnum text-lg font-extrabold">{formatJOD(totals.total)}</dd></div>
            </dl>
            <Button type="submit" size="xl" className="mt-5 w-full">Place order · {formatJOD(totals.total)}</Button>
          </aside>
        </form>
      </div>
    </div>
  );
}
