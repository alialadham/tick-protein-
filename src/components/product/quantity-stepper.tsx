"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
  ariaLabel = "Quantity",
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  className?: string;
  ariaLabel?: string;
}) {
  const set = (v: number) => onChange(Math.max(min, Math.min(max, v)));
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border border-line-strong bg-chalk",
        className
      )}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="grid size-10 place-items-center rounded-md text-bone transition-colors hover:bg-white/[0.06] disabled:opacity-40"
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <span className="tnum w-9 text-center text-base font-semibold" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => set(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="grid size-10 place-items-center rounded-md text-bone transition-colors hover:bg-white/[0.06] disabled:opacity-40"
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
