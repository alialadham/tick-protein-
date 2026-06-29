// Shared domain types for TICK Protein.
// These mirror the future database schema (see BACKEND_PLAN.md) so the
// localStorage mock can be swapped for Supabase with minimal churn.

export type Role = "customer" | "business" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  /** Mock only — NEVER store plaintext passwords in production. */
  password: string;
  role: Role;
  phone?: string;
  company?: string;
}

/** Kept for the legacy flavor-selector primitive; products are now per-flavor. */
export interface Flavor {
  id: string;
  name: string;
  color: string;
  short?: string;
}

export interface Macros {
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
}

export type Category = "Shakes" | "Puddings" | "World Cup Flavors";
export const CATEGORIES: Category[] = ["Shakes", "Puddings", "World Cup Flavors"];

export interface Product {
  id: string;
  slug: string;
  /** Full display name, e.g. "Protein Pudding — Oreo". */
  name: string;
  /** Short flavor label for cards, e.g. "Oreo". */
  shortName: string;
  category: Category;
  flavor: string;
  /** Accent color used for the flavor dot / splash / fallback visual. */
  flavorColor: string;
  tagline: string;
  description: string;
  longDescription: string[];
  format: string;
  badges: string[];
  macros: Macros;
  /** Headline list-price per unit (actual charged price comes from pricing.ts). */
  priceUnit: number;
  /** Real product photo path, or null to use the branded SVG fallback. */
  image: string | null;
  /** Optional secondary photo (e.g. World Cup celebration side). */
  imageAlt?: string | null;
  accent: string;
  worldCup?: boolean;
  limited?: boolean;
}

export interface CartItem {
  /** Stable key — equals the product slug (products are single-flavor SKUs). */
  key: string;
  slug: string;
  name: string;
  flavorName: string;
  flavorColor: string;
  image: string | null;
  qty: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

export interface OrderLine {
  slug: string;
  name: string;
  flavorName: string;
  flavorColor: string;
  image?: string | null;
  qty: number;
}

export interface Order {
  code: string;
  userId: string | null;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    area: string;
    notes?: string;
  };
  items: OrderLine[];
  totalQty: number;
  unitPrice: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: "Cash on Delivery" | "Zain Cash";
  status: OrderStatus;
  createdAt: string;
}

export type ReviewStatus = "pending" | "approved" | "rejected";

export interface Review {
  id: string;
  name: string;
  rating: number; // 1-5
  title?: string;
  body: string;
  product?: string;
  /** Optional data-URL photo (mock). Real app stores in object storage. */
  photo?: string | null;
  status: ReviewStatus;
  featured?: boolean;
  createdAt: string;
}

export type InquiryStatus = "New" | "In Review" | "Contacted" | "Closed";

export interface Inquiry {
  id: string;
  company: string;
  contact: string;
  email: string;
  phone: string;
  businessType: string;
  monthlyQty: string;
  message: string;
  status: InquiryStatus;
  userId: string | null;
  createdAt: string;
}

export type LocationCategory = "Gyms" | "Cafés & Markets" | "Supplement Stores";

export interface StoreLocation {
  id: string;
  name: string;
  area: string;
  category: LocationCategory;
  lat: number;
  lng: number;
}
