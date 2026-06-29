// Safe localStorage helpers with SSR guards and JSON (de)serialization.
// This is the seam where a real backend (Supabase) will plug in later.

const PREFIX = "tick:";

export function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Quota or serialization failure — fail silently in the mock layer.
  }
}

export function removeKey(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    /* noop */
  }
}

export const STORAGE_KEYS = {
  cart: "cart",
  auth: "auth-session",
  users: "users",
  orders: "orders",
  reviews: "reviews",
  inquiries: "inquiries",
} as const;
