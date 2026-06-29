"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { getProduct } from "@/lib/products";
import { QuantityStepper } from "@/components/product/quantity-stepper";
import { DeliveryMeter } from "@/components/product/delivery-meter";
import { ProductImage, MissingProductImage } from "@/components/product/product-image";
import { Button } from "@/components/ui/button";
import { formatJOD } from "@/lib/utils";

export default function CartPage() {
  const { items, totals, hydrated, updateQty, removeItem } = useCart();

  if (!hydrated) {
    return (
      <div className="shell flex min-h-[50vh] items-center justify-center py-20 text-muted">
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-chalk text-bone">
          <ShoppingBag className="size-7" aria-hidden />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Your cart is empty</h1>
        <p className="mt-2 max-w-sm text-muted">Add a few cans and watch the free-delivery meter fill up.</p>
        <Link href="/shop" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">
          Browse the shop
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-carbon">
      <div className="shell py-12 sm:py-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Your cart</h1>
        <p className="mt-2 text-muted">
          {totals.totalQty} {totals.totalQty === 1 ? "item" : "items"} · {formatJOD(totals.unitPrice)} per can
          {totals.tier === "bulk" && " (bulk price)"}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <ul className="space-y-4">
            {items.map((item) => {
              const product = getProduct(item.slug);
              return (
                <li key={item.key} className="card-sheen flex gap-4 rounded-2xl border border-line bg-chalk p-4 shadow-card transition-colors hover:border-tick/45 sm:p-5">
                  <Link href={`/shop/${item.slug}`} className="relative size-20 shrink-0 overflow-hidden rounded-md border border-line bg-black sm:size-24">
                    {product ? (
                      <ProductImage product={product} sizes="96px" blend={false} className="p-1.5" />
                    ) : (
                      <MissingProductImage />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={`/shop/${item.slug}`} className="font-bold tracking-tight transition-colors hover:text-tick">
                          {item.name}
                        </Link>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                          <span className="size-3 rounded-full ring-1 ring-black/10" style={{ backgroundColor: item.flavorColor }} aria-hidden />
                          {item.flavorName}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name} ${item.flavorName}`}
                        className="rounded-lg p-2 text-muted transition-colors hover:bg-tick/10 hover:text-tick"
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QuantityStepper value={item.qty} onChange={(v) => updateQty(item.key, v)} min={0} />
                      <span className="tnum font-semibold">{formatJOD(item.qty * totals.unitPrice)}</span>
                    </div>
                  </div>
                </li>
              );
            })}

            <Link href="/shop" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-bone transition-colors hover:text-tick">
              <ArrowRight className="size-4 rotate-180" aria-hidden />
              Continue shopping
            </Link>
          </ul>

          <aside className="card-sheen rounded-3xl border border-line bg-chalk p-6 shadow-card lg:sticky lg:top-24">
            <h2 className="text-xl font-bold tracking-tight">Order summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="tnum font-medium">{formatJOD(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery</dt>
                <dd className="tnum font-medium">
                  {totals.deliveryFee === 0 ? <span className="text-success">Free</span> : formatJOD(totals.deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt className="font-bold">Total</dt>
                <dd className="tnum text-lg font-extrabold">{formatJOD(totals.total)}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <DeliveryMeter qty={totals.totalQty} />
            </div>

            <Link href="/checkout" className="mt-5 block">
              <Button size="xl" className="w-full">
                Checkout
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
