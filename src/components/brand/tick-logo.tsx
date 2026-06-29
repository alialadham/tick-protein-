import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * TICK wordmark — white on the brand-red lozenge, echoing the can label.
 * Scales with the parent font-size (set via `className`, e.g. text-2xl).
 */
export function TickLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex select-none items-center text-2xl", className)} aria-label="TICK Protein">
      <span className="relative inline-flex -skew-x-6 items-center rounded-[0.34em] bg-tick px-[0.42em] pb-[0.14em] pt-[0.1em] leading-none shadow-[0_6px_18px_-8px_rgba(226,35,26,0.8)]">
        <span className="skew-x-6 font-display text-[1em] font-extrabold tracking-[-0.04em] text-white">
          TICK
        </span>
        <span className="ml-[0.12em] -translate-y-[0.55em] skew-x-6 text-[0.42em] font-bold text-white/85">
          ®
        </span>
      </span>
    </span>
  );
}

/** Red tick bullet — the brand's checkmark used as a list / achievement marker. */
export function TickBullet({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-tick text-white",
        className
      )}
      aria-hidden
    >
      <Check className="size-3.5" strokeWidth={3} />
    </span>
  );
}
