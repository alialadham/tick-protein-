"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Rotate3d, ShoppingBag } from "lucide-react";
import { getProduct } from "@/lib/products";
import { ANGLE_FRAMES, ANGLE_FRONT_INDEX, ANGLE_PRODUCT_SLUG } from "@/lib/showcase";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { cn, formatJOD } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const clamp = (n: number) => Math.min(ANGLE_FRAMES.length - 1, Math.max(0, n));
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function AngleShowcase() {
  const product = getProduct(ANGLE_PRODUCT_SLUG);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(ANGLE_FRONT_INDEX);
  const scrollingRef = useRef(false);
  const inViewRef = useRef(false);
  const scrollTimer = useRef<number | undefined>(undefined);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;

    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
    }, { threshold: 0.12 });
    observer.observe(node);

    const updateFromScroll = () => {
      rafRef.current = null;
      const rect = node.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp01(-rect.top / travel);
      scrollingRef.current = true;
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(() => (scrollingRef.current = false), 320);
      setFrame(clamp(Math.round(progress * (ANGLE_FRAMES.length - 1))));
    };

    const onScroll = () => {
      if (rafRef.current === null) rafRef.current = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(scrollTimer.current);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!scrollingRef.current && (inViewRef.current || document.visibilityState === "visible")) {
        setFrame((f) => (f + 1) % ANGLE_FRAMES.length);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [reduce]);

  const { addItem } = useCart();
  const { toast } = useToast();
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const macros = [
    { label: "Protein", value: `${product.macros.protein}g` },
    { label: "Calories", value: `${product.macros.calories}` },
    { label: "Carbs", value: `${product.macros.carbs}g` },
    { label: "Fat", value: `${product.macros.fat}g` },
  ];

  const display = reduce ? ANGLE_FRONT_INDEX : frame;

  const handleAdd = () => {
    addItem(product, 1);
    toast(`Added ${product.name}`);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section ref={ref} className="relative min-h-[180vh] bg-gradient-to-b from-bone via-white to-bone md:min-h-[240vh]">
      <div className="sticky top-0 z-10 flex h-[100svh] min-h-[680px] items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/3 size-[36rem] -translate-x-1/2 rounded-full opacity-25 blur-[130px]" style={{ backgroundColor: product.flavorColor }} />
        </div>

        <div className="shell relative grid w-full items-center gap-8 lg:grid-cols-2">
          {/* Info */}
          <motion.div className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tick px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <Rotate3d className="size-3.5" aria-hidden /> 3D Product Showcase
            </span>
            <p className="eyebrow mt-4 text-tick">Scroll product rotation</p>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              {product.shortName}
            </motion.h2>
            <p className="mt-3 max-w-md text-lg text-muted">{product.tagline}</p>

            <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {macros.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07, ease }}
                  className="bg-chalk px-4 py-3"
                >
                  <p className="eyebrow text-muted">{m.label}</p>
                  <p className="tnum mt-1 text-2xl font-extrabold tracking-tight">{m.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="tnum text-2xl font-extrabold">{formatJOD(product.priceUnit)}</span>
              <Button onClick={handleAdd} variant={added ? "dark" : "primary"} size="lg" className="min-w-40">
                {added ? <><Check className="size-4" aria-hidden /> Added</> : <><ShoppingBag className="size-4" aria-hidden /> Add to cart</>}
              </Button>
              <Link
                href={`/shop/${product.slug}`}
                className="inline-flex h-12 items-center gap-1.5 rounded-full border border-carbon/25 px-5 text-base font-semibold text-carbon transition-colors hover:bg-carbon hover:text-bone"
              >
                View product <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </motion.div>

          {/* Rotating product */}
          <div className="relative order-1 mx-auto aspect-[3/4] w-full max-w-[22rem] sm:max-w-md lg:order-2 lg:max-w-[30rem]">
            {ANGLE_FRAMES.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={i === ANGLE_FRONT_INDEX ? product.name : ""}
                fill
                priority={i === ANGLE_FRONT_INDEX}
                loading={i === ANGLE_FRONT_INDEX ? undefined : "eager"}
                sizes="(max-width: 1024px) 70vw, 400px"
                className={cn(
                  "object-contain transition-opacity duration-150 ease-out",
                  i === display ? "opacity-100" : "opacity-0"
                )}
              />
            ))}

            {!reduce && (
              <span className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-chalk/90 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
                <Rotate3d className="size-3.5 text-tick" aria-hidden /> Auto-rotating — scroll to spin
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
