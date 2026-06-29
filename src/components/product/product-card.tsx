"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { ProductImage } from "./product-image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatJOD } from "@/lib/utils";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const reduce = useReducedMotion();
  const { addItem } = useCart();
  const { toast } = useToast();
  const [added, setAdded] = useState(false);
  const timer = useRef<number | null>(null);

  const handleAdd = () => {
    addItem(product, 1);
    toast(`Added ${product.name}`);
    setAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1400);
  };

  const categoryLabel = product.category === "Puddings" ? "Protein Pudding" : product.worldCup ? "World Cup 2026" : "Protein Shake";

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="card-sheen group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-chalk shadow-card transition-[border-color,box-shadow] hover:border-tick/55 hover:shadow-lift"
    >
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-black"
        style={{ background: `radial-gradient(120% 82% at 50% 2%, ${product.flavorColor}38, #0b0b0b 64%)` }}
        aria-label={`View ${product.name}`}
      >
        {/* soft flavor glow */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-10 left-1/2 size-48 -translate-x-1/2 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
          style={{ backgroundColor: product.flavorColor }}
        />
        <span className="absolute left-3 top-3 z-10">
          {product.limited ? (
            <Badge variant="red" className="font-semibold">Limited edition</Badge>
          ) : (
            <Badge variant="mono">{categoryLabel}</Badge>
          )}
        </span>
        <span className="tnum absolute right-3 top-3 z-10 rounded-full bg-tick px-3 py-1.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(226,35,26,0.7)]">
          {formatJOD(product.priceUnit)}
        </span>
        <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
          <ProductImage product={product} priority={priority} sizes="(max-width: 640px) 90vw, 360px" blend={false} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="eyebrow text-muted">{categoryLabel}</p>
          <h3 className="mt-1.5 flex items-center gap-2 text-xl font-bold leading-tight tracking-tight">
            <span
              aria-hidden
              className="size-2.5 shrink-0 rounded-full ring-1 ring-black/10"
              style={{ backgroundColor: product.flavorColor }}
            />
            <Link href={`/shop/${product.slug}`} className="transition-colors hover:text-tick">
              {product.shortName}
            </Link>
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          <span className="tnum inline-flex items-center gap-1 rounded-full bg-tick/15 px-2.5 py-1 font-semibold text-tick">
            {product.macros.protein}g protein
          </span>
          <span className="tnum rounded-full border border-line bg-black/40 px-2.5 py-1 text-muted">{product.macros.calories} kcal</span>
          <span className="tnum rounded-full border border-line bg-black/40 px-2.5 py-1 text-muted">{product.macros.carbs}g carbs</span>
        </div>

        <div className="mt-auto flex items-center gap-2">
          <Button
            onClick={handleAdd}
            variant={added ? "dark" : "primary"}
            className="flex-1"
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? (
              <>
                <Check className="size-4" aria-hidden /> Added
              </>
            ) : (
              <>
                <Plus className="size-4" aria-hidden /> Add to cart
              </>
            )}
          </Button>
          <Link
            href={`/shop/${product.slug}`}
            aria-label={`View details for ${product.name}`}
            className="inline-flex size-11 items-center justify-center rounded-md border border-line-strong text-bone transition-colors hover:border-tick hover:bg-tick hover:text-white"
          >
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
