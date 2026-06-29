"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Product } from "@/lib/types";
import { computeTotals, type CartTotals } from "@/lib/pricing";
import { loadJSON, saveJSON, STORAGE_KEYS } from "@/lib/storage";

interface CartContextValue {
  items: CartItem[];
  totalQty: number;
  totals: CartTotals;
  hydrated: boolean;
  addItem: (product: Product, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage after mount only — keeps SSR and the first client
  // render identical, then syncs real state. Intentional setState-in-effect.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setItems(loadJSON<CartItem[]>(STORAGE_KEYS.cart, []));
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (hydrated) saveJSON(STORAGE_KEYS.cart, items);
  }, [items, hydrated]);

  const addItem: CartContextValue["addItem"] = (product, qty = 1) => {
    const key = product.slug;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      const item: CartItem = {
        key,
        slug: product.slug,
        name: product.name,
        flavorName: product.flavor,
        flavorColor: product.flavorColor,
        image: product.image,
        qty,
      };
      return [...prev, item];
    });
  };

  const updateQty: CartContextValue["updateQty"] = (key, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty } : i))
    );
  };

  const removeItem = (key: string) =>
    setItems((prev) => prev.filter((i) => i.key !== key));

  const clear = () => setItems([]);

  const totalQty = useMemo(
    () => items.reduce((sum, i) => sum + i.qty, 0),
    [items]
  );
  const totals = useMemo(() => computeTotals(totalQty), [totalQty]);

  return (
    <CartContext.Provider
      value={{ items, totalQty, totals, hydrated, addItem, updateQty, removeItem, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
