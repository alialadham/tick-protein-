"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Read-only star display. */
export function Stars({
  rating,
  size = 16,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i <= Math.round(rating) ? "fill-tick text-tick" : "fill-transparent text-line-strong"}
          aria-hidden
        />
      ))}
    </div>
  );
}

/** Interactive rating input. */
export function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1" role="radiogroup" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          role="radio"
          aria-checked={value === i}
          aria-label={`${i} star${i > 1 ? "s" : ""}`}
          onClick={() => onChange(i)}
          className="rounded-md p-1 transition-transform hover:scale-110 active:scale-95"
        >
          <Star
            className={cn(
              "size-7 transition-colors",
              i <= value ? "fill-tick text-tick" : "fill-transparent text-line-strong"
            )}
            aria-hidden
          />
        </button>
      ))}
    </div>
  );
}
