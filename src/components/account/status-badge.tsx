import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STYLES: Record<OrderStatus, string> = {
  Pending: "bg-warning/15 text-warning",
  Confirmed: "bg-white/10 text-bone",
  Preparing: "bg-ember/15 text-ember",
  "Out for Delivery": "bg-tick/15 text-tick",
  Delivered: "bg-success/15 text-success",
  Cancelled: "bg-line-strong/60 text-muted",
};

export function StatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", STYLES[status], className)}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </span>
  );
}
