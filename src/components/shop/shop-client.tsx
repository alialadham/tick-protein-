"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SlidersHorizontal, Search } from "lucide-react";
import { products } from "@/lib/products";
import { CATEGORIES, type Category } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", ...CATEGORIES];
type MacroFilter = "all" | "30" | "25";
type Sort = "featured" | "name" | "protein";

function CategoryPills({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div role="tablist" aria-label="Product categories" className="flex flex-wrap gap-1.5 rounded-md border border-line bg-chalk p-1.5">
      {FILTERS.map((f) => {
        const active = value === f;
        return (
          <button
            key={f}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(f)}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              active ? "text-white" : "text-muted hover:text-bone"
            )}
          >
            {active && (
              <motion.span
                layoutId="category-pill"
                className="absolute inset-0 rounded-md bg-tick"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">{f}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ShopClient() {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [macro, setMacro] = useState<MacroFilter>("all");
  const [sort, setSort] = useState<Sort>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = products.filter((p) => {
      const inCat = category === "All" || p.category === category;
      const inMacro =
        macro === "all" ||
        (macro === "30" && p.macros.protein >= 30) ||
        (macro === "25" && p.macros.protein >= 25);
      const inQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.flavor.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return inCat && inMacro && inQuery;
    });
    return [...result].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "protein") return b.macros.protein - a.macros.protein;
      return products.indexOf(a) - products.indexOf(b);
    });
  }, [category, macro, query, sort]);

  return (
    <section id="shop-grid" className="scroll-mt-24 border-t border-line bg-carbon py-12 sm:py-16">
      <div className="shell grid gap-8 lg:grid-cols-[15rem_1fr] lg:items-start">
        <aside className="hidden rounded-2xl border border-line bg-chalk p-5 shadow-card lg:block">
          <p className="eyebrow text-muted">Categories</p>
          <div className="mt-4 space-y-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setCategory(f)}
                className={cn(
                  "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-semibold transition-colors",
                  category === f ? "bg-tick text-white" : "text-muted hover:bg-white/[0.05] hover:text-bone"
                )}
              >
                {f === "All" ? "All Products" : f}
                <span className="tnum text-xs opacity-70">
                  {f === "All" ? products.length : products.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>

          <p className="eyebrow mt-8 text-muted">Protein</p>
          <div className="mt-4 space-y-2">
            {[
              { id: "all", label: "All macros" },
              { id: "30", label: "30g+ protein" },
              { id: "25", label: "25g+ protein" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setMacro(f.id as MacroFilter)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors",
                  macro === f.id ? "bg-white/10 text-bone" : "text-muted hover:bg-white/[0.05] hover:text-bone"
                )}
              >
                <span className={cn("size-3 rounded-sm border", macro === f.id ? "border-tick bg-tick" : "border-line-strong")} />
                {f.label}
              </button>
            ))}
          </div>
        </aside>

        <div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="lg:hidden">
              <CategoryPills value={category} onChange={setCategory} />
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products and flavors"
                className="pl-10"
              />
            </div>

            <label className="relative flex items-center gap-2 rounded-md border border-line bg-chalk px-3">
              <SlidersHorizontal className="size-4 text-muted" aria-hidden />
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-11 bg-transparent text-sm font-semibold text-bone outline-none"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="name">Sort by: Name</option>
                <option value="protein">Sort by: Protein</option>
              </select>
            </label>
          </div>

          <p className="mt-6 text-sm text-muted">
            <span className="tnum font-semibold text-bone">{filtered.length}</span> {filtered.length === 1 ? "product" : "products"}
            {category !== "All" && <> in {category}</>}
          </p>

          {filtered.length > 0 ? (
            <motion.div layout className="mt-6 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: reduce ? 0 : Math.min(i * 0.03, 0.2), ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={p} priority={i < 4} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-line-strong bg-chalk p-12 text-center">
              <p className="text-lg font-semibold">No products match “{query}”.</p>
              <p className="mt-1 text-sm text-muted">Try a different flavor or clear the search.</p>
              <button
                onClick={() => { setQuery(""); setCategory("All"); setMacro("all"); }}
                className="mt-4 text-sm font-semibold text-tick hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
