// ─────────────────────────────────────────────────────────────────────────
// TICK delivery + unit-price logic — the single source of truth for money.
//
// Interpretation of the brief (documented in AI_CHANGELOG.md as an assumption):
//   • 1–7 items   → 2.50 JOD / item  + 2.00 JOD delivery
//   • 8–10 items  → 2.50 JOD / item  + FREE delivery
//   • 11+ items   → 2.00 JOD / item  + FREE delivery
//
// Note the deliberate incentive: 11 cans (22.00) costs less than 10 (25.00),
// which the cart surfaces with a progress meter to lift average order value.
// ─────────────────────────────────────────────────────────────────────────

export const PRICING = {
  baseUnit: 2.5,
  bulkUnit: 2.0,
  deliveryFee: 2.0,
  freeDeliveryQty: 8, // free delivery from this quantity up
  bulkQty: 11, // bulk unit price from this quantity up
} as const;

export type PriceTier = "standard" | "free-delivery" | "bulk";

export interface CartTotals {
  totalQty: number;
  unitPrice: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  tier: PriceTier;
  /** Cans still needed to unlock free delivery (0 once unlocked). */
  toFreeDelivery: number;
  /** Cans still needed to unlock the bulk price (0 once unlocked). */
  toBulkPrice: number;
}

export function unitPriceFor(qty: number): number {
  return qty >= PRICING.bulkQty ? PRICING.bulkUnit : PRICING.baseUnit;
}

export function tierFor(qty: number): PriceTier {
  if (qty >= PRICING.bulkQty) return "bulk";
  if (qty >= PRICING.freeDeliveryQty) return "free-delivery";
  return "standard";
}

export function computeTotals(totalQty: number): CartTotals {
  const unitPrice = unitPriceFor(totalQty);
  const subtotal = +(totalQty * unitPrice).toFixed(2);
  const deliveryFee =
    totalQty === 0 || totalQty >= PRICING.freeDeliveryQty ? 0 : PRICING.deliveryFee;
  const total = +(subtotal + deliveryFee).toFixed(2);

  return {
    totalQty,
    unitPrice,
    subtotal,
    deliveryFee,
    total,
    tier: tierFor(totalQty),
    toFreeDelivery: Math.max(0, PRICING.freeDeliveryQty - totalQty),
    toBulkPrice: Math.max(0, PRICING.bulkQty - totalQty),
  };
}
