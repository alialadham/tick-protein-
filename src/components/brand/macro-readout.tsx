"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { Macros } from "@/lib/types";
import { cn } from "@/lib/utils";

function CountUp({ to, decimals = 0, duration = 1.1 }: { to: number; decimals?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(to * eased); // inside rAF callback, not synchronous in the effect body
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  // Reduced-motion users get the final value immediately without animating.
  const display = reduce ? to : val;
  return (
    <span ref={ref} className="tnum">
      {display.toFixed(decimals)}
    </span>
  );
}

const CELLS = [
  { key: "protein", label: "Protein", unit: "g", decimals: 0 },
  { key: "carbs", label: "Carbs", unit: "g", decimals: 0 },
  { key: "fat", label: "Fat", unit: "g", decimals: 1 },
  { key: "calories", label: "Calories", unit: "kcal", decimals: 0 },
] as const;

export function MacroReadout({
  macros,
  tone = "dark",
  className,
}: {
  macros: Macros;
  tone?: "dark" | "light";
  className?: string;
}) {
  const onDark = tone === "dark";
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4",
        onDark ? "border-graphite-2 bg-graphite-2" : "border-line bg-line",
        className
      )}
    >
      {CELLS.map((cell) => (
        <div
          key={cell.key}
          className={cn("flex flex-col gap-1 px-4 py-4", onDark ? "bg-carbon" : "bg-chalk")}
        >
          <dt className={cn("eyebrow", onDark ? "text-muted-dark" : "text-muted")}>{cell.label}</dt>
          <dd className={cn("font-display text-3xl font-extrabold leading-none", onDark ? "text-bone" : "text-carbon")}>
            <CountUp to={macros[cell.key]} decimals={cell.decimals} />
            <span className={cn("ml-0.5 text-base font-semibold", onDark ? "text-muted-dark" : "text-muted")}>
              {cell.unit}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
