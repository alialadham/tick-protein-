import { cn } from "@/lib/utils";

/** Oversized low-contrast TICK wordmark used as editorial depth behind sections. */
export function Watermark({ text = "TICK", className }: { text?: string; className?: string }) {
  return (
    <span aria-hidden className={cn("watermark", className)}>
      {text}
    </span>
  );
}
