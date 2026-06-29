"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Smartphone } from "lucide-react";
import { MASCOT_FRAMES, MASCOT_REST_INDEX } from "@/lib/showcase";
import { TickBullet } from "@/components/brand/tick-logo";
import { cn } from "@/lib/utils";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function MascotStory() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(MASCOT_REST_INDEX);
  const scrollingRef = useRef(false);
  const inViewRef = useRef(false);
  const scrollTimer = useRef<number | undefined>(undefined);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;

    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
    }, { threshold: 0.16 });
    observer.observe(node);

    const updateFromScroll = () => {
      rafRef.current = null;
      const rect = node.getBoundingClientRect();
      const progress = clamp01((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
      scrollingRef.current = true;
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(() => (scrollingRef.current = false), 320);
      setFrame(Math.round(progress * (MASCOT_FRAMES.length - 1)));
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
        setFrame((f) => (f + 1) % MASCOT_FRAMES.length);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [reduce]);

  const display = reduce ? MASCOT_REST_INDEX : frame;

  return (
    <section ref={ref} className="bg-tick py-20 text-white sm:py-24">
      <div className="shell grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-carbon px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
            <Smartphone className="size-3.5" aria-hidden /> TICK Mascot Story
          </span>
          <p className="eyebrow mt-4 text-white/75">Order in taps</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Order TICK from your phone
          </h2>
          <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed text-white/85">
            Choose your protein, add to cart, and checkout in seconds.
          </p>

          <ul className="mt-7 space-y-2.5">
            {["8 cans unlock free delivery", "11 cans drop the price", "Cash on Delivery or Zain Cash"].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-white/80">
                <TickBullet className="size-4" /> {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#shop-grid"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-carbon px-7 text-base font-semibold text-white transition-colors hover:bg-graphite"
            >
              Shop Products
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href="/locations"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-carbon transition-colors hover:bg-bone"
            >
              <MapPin className="size-4" aria-hidden /> Find TICK Near You
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-[490/415] w-full max-w-[34rem] overflow-hidden bg-tick">
          {MASCOT_FRAMES.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={i === MASCOT_REST_INDEX ? "TICK mascot ordering on a phone" : ""}
              fill
              priority={i === MASCOT_REST_INDEX}
              loading={i === MASCOT_REST_INDEX ? undefined : "eager"}
              sizes="(max-width: 1024px) 90vw, 440px"
              className={cn(
                "object-contain transition-opacity duration-150 ease-out",
                i === display ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
