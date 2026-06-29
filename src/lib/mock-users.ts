import type { User } from "./types";

// ⚠️ MOCK AUTH ONLY. These seed accounts and plaintext passwords exist purely
// so the demo is explorable without a backend. Replace entirely with Supabase
// Auth before any real deployment (see BACKEND_PLAN.md). Never ship this file
// to production as-is.
export const SEED_USERS: User[] = [
  {
    id: "user-customer",
    name: "Sami Customer",
    email: "customer@tick.jo",
    password: "demo1234",
    role: "customer",
    phone: "0790000001",
  },
  {
    id: "user-business",
    name: "Nadia (Vega Gym)",
    email: "business@tick.jo",
    password: "demo1234",
    role: "business",
    phone: "0790000002",
    company: "Vega Gym",
  },
  {
    id: "user-admin",
    name: "TICK Admin",
    email: "admin@tick.jo",
    password: "admin1234",
    role: "admin",
    phone: "0798896897",
  },
];

export const DEMO_CREDENTIALS = [
  { label: "Customer", email: "customer@tick.jo", password: "demo1234" },
  { label: "Business", email: "business@tick.jo", password: "demo1234" },
  { label: "Admin", email: "admin@tick.jo", password: "admin1234" },
];
