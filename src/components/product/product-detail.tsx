"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ShieldCheck, ShoppingBag, Truck, Wallet } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MissingProductImage } from "@/components/product/product-image";
import { QuantityStepper } from "./quantity-stepper";
import { DeliveryMeter } from "./delivery-meter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatJOD, cn } from "@/lib/utils";
import { MADE_WITH } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  const reduce = useReducedMotion();
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { toast } = useToast();

  const gallery = [product.image, product.imageAlt].filter((src): src is string => Boolean(src));
  const [active, setActive] = useState(0);

  const handleAdd = () => {
    addItem(product, qty);
    toast(`Added ${qty} × ${product.name}`);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Visual */}
      <div>
        <div
          className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-black"
          style={{ background: `radial-gradient(115% 85% at 50% 6%, ${product.flavorColor}40, #0b0b0b 64%)` }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -top-14 left-1/2 size-80 -translate-x-1/2 rounded-full opacity-40 blur-3xl"
            style={{ backgroundColor: product.flavorColor }}
          />
          {product.limited && (
            <span className="absolute left-4 top-4 z-10">
              <Badge variant="red" className="font-semibold">Limited edition</Badge>
            </span>
          )}
          {gallery.length > 0 ? (
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={gallery[active]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-contain drop-shadow-[0_28px_42px_rgba(0,0,0,0.75)]"
              />
            </motion.div>
          ) : (
            <div className="absolute inset-0 grid place-items-center p-10">
              <MissingProductImage className="max-h-80" />
            </div>
          )}
        </div>

        {gallery.length > 1 && (
          <div className="mt-4 flex gap-3">
            {gallery.map((src, i) => (
              <button
                key={src}
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                aria-pressed={active === i}
                className={cn(
                  "relative size-20 overflow-hidden rounded-md border bg-black transition-colors",
                  active === i ? "border-tick" : "border-line hover:border-tick/50"
                )}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-contain p-1" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Buy box */}
      <div className="flex flex-col">
        <div className="flex flex-wrap gap-2">
          {product.badges.map((b) => (
            <Badge key={b} variant="red">{b}</Badge>
          ))}
        </div>
        <p className="mt-4 eyebrow text-muted">
          {product.category === "Puddings" ? "Protein Pudding" : product.worldCup ? "World Cup 2026 Edition" : "Protein Shake"}
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">{product.shortName}</h1>
        <p className="mt-3 text-lg text-muted">{product.tagline}</p>

        <p className="mt-6 flex items-baseline gap-2">
          <span className="tnum text-3xl font-extrabold">{formatJOD(product.priceUnit)}</span>
          <span className="text-sm text-muted">per {product.format.split("·")[0].trim().toLowerCase()}</span>
        </p>

        <div className="mt-6 flex items-center gap-2.5 rounded-md border border-line bg-chalk px-4 py-3">
          <span className="size-4 rounded-full ring-1 ring-black/10" style={{ backgroundColor: product.flavorColor }} aria-hidden />
          <span className="text-sm font-medium">{product.flavor}</span>
          <Check className="ml-auto size-4 text-success" strokeWidth={3} aria-hidden />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <QuantityStepper value={qty} onChange={setQty} />
          <Button size="lg" onClick={handleAdd} className="min-w-44 flex-1">
            <ShoppingBag className="size-4" aria-hidden />
            Add to cart · {formatJOD(qty * product.priceUnit)}
          </Button>
        </div>

        <div className="mt-5">
          <DeliveryMeter qty={qty} />
        </div>

        <div className="mt-6 grid gap-3 rounded-2xl border border-line bg-chalk p-4 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, label: "ON Gold Standard Whey" },
            { icon: Truck, label: "Free delivery over 8" },
            { icon: Wallet, label: "COD or Zain Cash" },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-2 text-sm font-medium text-bone">
              <t.icon className="size-4 shrink-0 text-tick" aria-hidden />
              {t.label}
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm text-muted">{MADE_WITH}.</p>
      </div>
    </div>
  );
}
