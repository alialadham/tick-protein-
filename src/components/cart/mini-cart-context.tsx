"use client";

import { createContext, useContext, useState } from "react";

interface MiniCartValue {
  open: boolean;
  setOpen: (v: boolean) => void;
}

const Ctx = createContext<MiniCartValue | null>(null);

export function MiniCartProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <Ctx.Provider value={{ open, setOpen }}>{children}</Ctx.Provider>;
}

export function useMiniCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useMiniCart must be used within MiniCartProvider");
  return ctx;
}
