"use client";

import { ToastProvider } from "./toast-provider";
import { AuthProvider } from "./auth-provider";
import { StoreProvider } from "./store-provider";
import { CartProvider } from "./cart-provider";
import { MiniCartProvider } from "@/components/cart/mini-cart-context";

/** Compose every client provider once, used by the root layout. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <StoreProvider>
          <CartProvider>
            <MiniCartProvider>{children}</MiniCartProvider>
          </CartProvider>
        </StoreProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
