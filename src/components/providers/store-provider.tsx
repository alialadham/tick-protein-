"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Inquiry, InquiryStatus, Order, OrderStatus, Review, ReviewStatus } from "@/lib/types";
import { SEED_INQUIRIES, SEED_ORDERS } from "@/lib/orders";
import { SEED_REVIEWS } from "@/lib/reviews";
import { loadJSON, saveJSON, STORAGE_KEYS } from "@/lib/storage";

// This provider stands in for the backend's data tables. Orders, reviews and
// B2B inquiries all flow through here and persist to localStorage. Swapping in
// Supabase means replacing the bodies of these methods with queries.
interface StoreContextValue {
  orders: Order[];
  reviews: Review[];
  inquiries: Inquiry[];
  hydrated: boolean;
  placeOrder: (order: Order) => void;
  updateOrderStatus: (code: string, status: OrderStatus) => void;
  submitReview: (review: Review) => void;
  setReviewStatus: (id: string, status: ReviewStatus) => void;
  submitInquiry: (inquiry: Inquiry) => void;
  setInquiryStatus: (id: string, status: InquiryStatus) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function usePersistedState<T>(key: string, seed: T) {
  const [value, setValue] = useState<T>(seed);
  const [ready, setReady] = useState(false);
  // Hydrate from localStorage after mount only (client) — intentional
  // setState-in-effect; server render uses the deterministic seed.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const stored = loadJSON<T | null>(key, null);
    if (stored !== null) {
      setValue(stored);
    } else {
      saveJSON(key, seed);
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  const update = (next: T | ((current: T) => T)) => {
    setValue((current) => {
      const resolved = typeof next === "function" ? (next as (current: T) => T)(current) : next;
      saveJSON(key, resolved);
      return resolved;
    });
  };
  return [value, update, ready] as const;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders, oReady] = usePersistedState<Order[]>(STORAGE_KEYS.orders, SEED_ORDERS);
  const [reviews, setReviews, rReady] = usePersistedState<Review[]>(STORAGE_KEYS.reviews, SEED_REVIEWS);
  const [inquiries, setInquiries, iReady] = usePersistedState<Inquiry[]>(STORAGE_KEYS.inquiries, SEED_INQUIRIES);

  const placeOrder = (order: Order) => setOrders((current) => [order, ...current]);
  const updateOrderStatus = (code: string, status: OrderStatus) =>
    setOrders((current) => current.map((o) => (o.code === code ? { ...o, status } : o)));

  const submitReview = (review: Review) => setReviews((current) => [review, ...current]);
  const setReviewStatus = (id: string, status: ReviewStatus) =>
    setReviews((current) => current.map((r) => (r.id === id ? { ...r, status } : r)));

  const submitInquiry = (inquiry: Inquiry) => setInquiries((current) => [inquiry, ...current]);
  const setInquiryStatus = (id: string, status: InquiryStatus) =>
    setInquiries((current) => current.map((q) => (q.id === id ? { ...q, status } : q)));

  return (
    <StoreContext.Provider
      value={{
        orders,
        reviews,
        inquiries,
        hydrated: oReady && rReady && iReady,
        placeOrder,
        updateOrderStatus,
        submitReview,
        setReviewStatus,
        submitInquiry,
        setInquiryStatus,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
