"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Dumbbell, Flame, IceCream2, ShoppingBag } from "lucide-react";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";

const goals = [
  {
    id: "protein",
    label: "More protein",
    icon: Dumbbell,
    title: "Start with a shake.",
    body: "32g protein, ready to drink, built for training days.",
    href: "/shop?goal=shake",
    product: "shake-strawberry-chia",
  },
  {
    id: "calories",
    label: "Lower calories",
    icon: Flame,
    title: "Go shake-first.",
    body: "300 calories with 32g protein when you want a lighter option.",
    href: "/shop?goal=shake",
    product: "shake-hazelnut-chocolate",
  },
  {
    id: "dessert",
    label: "Dessert replacement",
    icon: IceCream2,
    title: "Pick a pudding.",
    body: "Spoonable, rich, and still protein-led with 25g per cup.",
    href: "/shop?goal=pudding",
    product: "pudding-lotus",
  },
  {
    id: "go",
    label: "Shake on the go",
    icon: ShoppingBag,
    title: "Keep cans ready.",
    body: "Grab-and-go recovery for the gym bag, office fridge, or car.",
    href: "/shop?goal=shake",
    product: "shake-coffee",
  },
  {
    id: "bulk",
    label: "Bulk order",
    icon: BriefcaseBusiness,
    title: "Talk to B2B.",
    body: "Wholesale, gyms, cafés, offices, and distribution requests.",
    href: "/b2b#inquiry",
    product: null,
  },
] as const;

export function ProductFinder() {
  const [active, setActive] = useState<(typeof goals)[number]>(goals[0]);
  const product = active.product ? products.find((p) => p.slug === active.product) : null;
  const Icon = active.icon;

  return (
    <section className="border-t border-line bg-carbon py-12 sm:py-16">
      <div className="shell">
        <div className="grid gap-5 rounded-2xl border border-line bg-chalk p-4 shadow-card sm:p-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-tick">Smart Product Finder</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">What are you looking for?</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {goals.map((goal) => {
                const GoalIcon = goal.icon;
                const selected = active.id === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setActive(goal)}
                    aria-pressed={selected}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                      selected ? "border-tick bg-tick text-white" : "border-line-strong bg-black/30 text-bone hover:border-tick/60"
                    )}
                  >
                    <GoalIcon className="size-4" aria-hidden />
                    {goal.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card-sheen rounded-2xl border border-line bg-black/35 p-5">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-tick text-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-xl font-extrabold tracking-tight">{active.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{active.body}</p>
                {product && (
                  <p className="tnum mt-3 text-sm font-semibold text-bone">
                    {product.macros.protein}g protein · {product.macros.calories} kcal · {product.priceUnit.toFixed(2)} JOD
                  </p>
                )}
                <Link href={active.href} className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-tick transition-colors hover:text-tick-dark">
                  {active.id === "bulk" ? "Open B2B form" : "Shop recommendation"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
