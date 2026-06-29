import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely (shadcn-style helper). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number as Jordanian Dinar. Prices use 2 decimals. */
export function formatJOD(amount: number): string {
  return `${amount.toFixed(2)} JOD`;
}

/** Short money for tight chips, e.g. "2.50". */
export function money(amount: number): string {
  return amount.toFixed(2);
}

/** Deterministic small offset so duplicate coordinates don't stack on the map. */
export function jitter(seed: number, scale = 0.012): number {
  const x = Math.sin(seed * 99.13) * 10000;
  return (x - Math.floor(x) - 0.5) * scale;
}
