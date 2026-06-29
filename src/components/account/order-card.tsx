"use client";

import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import type { Order } from "@/lib/types";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { getProduct } from "@/lib/products";
import { StatusBadge } from "./status-badge";
import { formatJOD } from "@/lib/utils";

export function OrderCard({ order, showReorder = true }: { order: Order; showReorder?: boolean }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const date = new Date(order.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const reorder = () => {
    let added = 0;
    for (const line of order.items) {
      const product = getProduct(line.slug);
      if (product) {
        addItem(product, line.qty);
        added += line.qty;
      }
    }
    toast(`Re-added ${added} items from ${order.code}`);
    router.push("/cart");
  };

  return (
    <div className="card-sheen rounded-2xl border border-line bg-chalk p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="tnum font-bold tracking-tight">{order.code}</p>
          <p className="text-xs text-muted">{date} · {order.paymentMethod}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <ul className="mt-4 space-y-1.5 text-sm">
        {order.items.map((line, i) => (
          <li key={i} className="flex items-center gap-2 text-muted">
            <span className="size-2.5 rounded-full ring-1 ring-black/10" style={{ backgroundColor: line.flavorColor }} aria-hidden />
            <span className="tnum">{line.qty}×</span> {line.name} · {line.flavorName}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
        <span className="tnum text-lg font-extrabold">{formatJOD(order.total)}</span>
        {showReorder && (
          <button
            onClick={reorder}
            className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-3.5 py-2 text-sm font-semibold transition-colors hover:border-tick hover:bg-tick hover:text-white"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Re-order
          </button>
        )}
      </div>
    </div>
  );
}
