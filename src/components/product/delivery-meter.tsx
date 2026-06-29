"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Truck } from "lucide-react";
import { computeTotals, PRICING } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/**
 * The conversion signature: a meter that fills as cans are added, surfacing the
 * free-delivery (8) and bulk-price (11) thresholds. "Tick" your way to a better
 * deal — directly tied to the brand promise.
 */
export function DeliveryMeter({ qty, className }: { qty: number; className?: string }) {
  const reduce = useReducedMotion();
  const totals = computeTotals(qty);
  const max = PRICING.bulkQty; // 11 fills the bar
  const pct = Math.min(100, (qty / max) * 100);

  let message: string;
  if (totals.tier === "bulk") {
    message = "Bulk price unlocked — 2.00 JOD per can + free delivery.";
  } else if (totals.tier === "free-delivery") {
    message = `Free delivery unlocked. Add ${totals.toBulkPrice} more for the 2.00 JOD bulk price.`;
  } else if (qty === 0) {
    message = "Add 8 cans for free delivery, 11 for the bulk price.";
  } else {
    message = `Add ${totals.toFreeDelivery} more for free delivery.`;
  }

  const freePct = (PRICING.freeDeliveryQty / max) * 100;

  return (
    <div className={cn("rounded-2xl border border-line bg-chalk p-4", className)}>
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-bone">
        {totals.tier === "standard" ? (
          <Truck className="size-4 text-tick" aria-hidden />
        ) : (
          <Check className="size-4 text-success" aria-hidden strokeWidth={3} />
        )}
        <span>{message}</span>
      </div>

      <div className="relative h-2.5 w-full rounded-full bg-line" aria-hidden>
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-tick to-ember"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* free-delivery milestone marker */}
        <span
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bone bg-carbon"
          style={{ left: `${freePct}%` }}
        />
      </div>

      <div className="mt-2 flex justify-between font-mono text-[0.65rem] uppercase tracking-wider text-muted">
        <span>{qty} in cart</span>
        <span style={{ marginLeft: "auto" }}>8 = free · 11 = bulk</span>
      </div>
    </div>
  );
}
