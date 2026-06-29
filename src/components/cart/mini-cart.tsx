"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { useMiniCart } from "./mini-cart-context";
import { useCart } from "@/components/providers/cart-provider";
import { getProduct } from "@/lib/products";
import { ProductImage, MissingProductImage } from "@/components/product/product-image";
import { QuantityStepper } from "@/components/product/quantity-stepper";
import { DeliveryMeter } from "@/components/product/delivery-meter";
import { Button } from "@/components/ui/button";
import { formatJOD } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function MiniCart() {
  const { open, setOpen } = useMiniCart();
  const { items, totals, hydrated, updateQty, removeItem } = useCart();
  const reduce = useReducedMotion();
  const close = () => setOpen(false);

  // Escape to close + lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-carbon/50 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-label="Your cart"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.36, ease }}
            className="absolute right-0 top-0 flex h-full w-[min(92vw,28rem)] flex-col border-l border-line bg-carbon shadow-lift"
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight">
                <ShoppingBag className="size-5 text-tick" aria-hidden />
                Your cart
                {hydrated && totals.totalQty > 0 && (
                  <span className="tnum text-sm font-normal text-muted">({totals.totalQty})</span>
                )}
              </h2>
              <button onClick={close} aria-label="Close cart" className="grid size-9 place-items-center rounded-full text-bone transition-colors hover:bg-white/[0.06]">
                <X className="size-5" aria-hidden />
              </button>
            </header>

            {!hydrated ? (
              <div className="flex flex-1 items-center justify-center text-muted">Loading…</div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <span className="grid size-14 place-items-center rounded-2xl bg-chalk text-bone">
                  <ShoppingBag className="size-6" aria-hidden />
                </span>
                <p className="text-lg font-semibold">Your cart is empty</p>
                <p className="text-sm text-muted">Add a few cans and watch the free-delivery meter fill up.</p>
                <Link href="/shop" onClick={close} className="mt-1 inline-flex h-11 items-center rounded-full bg-tick px-6 font-semibold text-white transition-colors hover:bg-tick-dark">
                  Browse the shop
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                  {items.map((item) => {
                    const product = getProduct(item.slug);
                    return (
                    <li key={item.key} className="flex gap-3 rounded-2xl border border-line bg-chalk p-3">
                      <Link href={`/shop/${item.slug}`} onClick={close} className="relative size-16 shrink-0 overflow-hidden rounded-md border border-line bg-black">
                        {product ? (
                          <ProductImage product={product} sizes="64px" blend={false} className="p-1" />
                        ) : (
                          <MissingProductImage />
                        )}
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link href={`/shop/${item.slug}`} onClick={close} className="text-sm font-bold leading-tight transition-colors hover:text-tick">
                              {item.name}
                            </Link>
                            <p className="text-xs text-muted">{item.flavorName}</p>
                          </div>
                          <button onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`} className="rounded-md p-1 text-muted transition-colors hover:bg-tick/10 hover:text-tick">
                            <Trash2 className="size-4" aria-hidden />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <QuantityStepper value={item.qty} onChange={(v) => updateQty(item.key, v)} min={0} />
                          <span className="tnum text-sm font-semibold">{formatJOD(item.qty * totals.unitPrice)}</span>
                        </div>
                      </div>
                    </li>
                    );
                  })}
                </ul>

                <div className="border-t border-line bg-black/45 px-5 py-4">
                  <DeliveryMeter qty={totals.totalQty} />
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-muted">{totals.deliveryFee === 0 ? "Delivery free" : `+ ${formatJOD(totals.deliveryFee)} delivery`}</span>
                    <span className="tnum text-xl font-extrabold">{formatJOD(totals.total)}</span>
                  </div>
                  <Link href="/checkout" onClick={close} className="mt-4 block">
                    <Button size="lg" className="w-full">
                      Checkout <ArrowRight className="size-4" aria-hidden />
                    </Button>
                  </Link>
                  <Link href="/cart" onClick={close} className="mt-2 block text-center text-sm font-semibold text-bone transition-colors hover:text-tick">
                    View full cart
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
