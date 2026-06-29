import type { Inquiry, Order } from "./types";

/** Generate a human-friendly unique order code, e.g. TICK-8F3K2Q. */
export function generateOrderCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `TICK-${code}`;
}

// Seed orders attached to the demo customer so the account dashboard and admin
// views are populated on first run.
export const SEED_ORDERS: Order[] = [
  {
    code: "TICK-7H2M9X",
    userId: "user-customer",
    customer: {
      name: "Sami Customer",
      email: "customer@tick.jo",
      phone: "0790000001",
      address: "Building 12, Khalda",
      area: "Khalda",
      notes: "Leave with reception.",
    },
    items: [
      { slug: "shake-hazelnut-chocolate", name: "Protein Shake — Hazelnut Chocolate", flavorName: "Hazelnut Chocolate", flavorColor: "#7a4a2c", image: "/images/products/shake-hazelnut-chocolate.jpg", qty: 8 },
    ],
    totalQty: 8,
    unitPrice: 2.5,
    subtotal: 20,
    deliveryFee: 0,
    total: 20,
    paymentMethod: "Cash on Delivery",
    status: "Delivered",
    createdAt: "2026-05-28T10:30:00.000Z",
  },
  {
    code: "TICK-4QK8RP",
    userId: "user-customer",
    customer: {
      name: "Sami Customer",
      email: "customer@tick.jo",
      phone: "0790000001",
      address: "Building 12, Khalda",
      area: "Khalda",
    },
    items: [
      { slug: "pudding-lotus", name: "Protein Pudding — Lotus", flavorName: "Lotus", flavorColor: "#b06a35", image: "/images/products/pudding-lotus.jpg", qty: 7 },
      { slug: "pudding-oreo", name: "Protein Pudding — Oreo", flavorName: "Oreo", flavorColor: "#2c2b30", image: "/images/products/pudding-oreo.jpg", qty: 5 },
    ],
    totalQty: 12,
    unitPrice: 2.0,
    subtotal: 24,
    deliveryFee: 0,
    total: 24,
    paymentMethod: "Zain Cash",
    status: "Out for Delivery",
    createdAt: "2026-06-18T16:05:00.000Z",
  },
];

export const SEED_INQUIRIES: Inquiry[] = [
  {
    id: "inq-001",
    company: "Factory Gym",
    contact: "Khaled M.",
    email: "khaled@factorygym.jo",
    phone: "0791234567",
    businessType: "Gym chain",
    monthlyQty: "400–600 cans / month",
    message: "Interested in stocking both shakes and puddings at two Khalda branches.",
    status: "In Review",
    userId: null,
    createdAt: "2026-06-12T09:00:00.000Z",
  },
];
