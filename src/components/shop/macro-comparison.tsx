import { ArrowRight } from "lucide-react";
import Link from "next/link";

const rows = [
  { label: "Protein", shake: "32g", pudding: "25g" },
  { label: "Calories", shake: "300", pudding: "475" },
  { label: "Carbs", shake: "28g", pudding: "40g" },
  { label: "Fat", shake: "6g", pudding: "22.4g" },
];

export function MacroComparison() {
  return (
    <section className="bg-carbon pb-12 sm:pb-16">
      <div className="shell">
        <div className="grid gap-8 rounded-2xl border border-line bg-black p-6 text-bone shadow-lift sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow text-ember">Macro comparison</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Shake or pudding. Same TICK standard.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-dark">
              Choose lighter, drinkable protein for the day, or a richer spoonable dessert replacement when you want more energy.
            </p>
            <Link href="#shop-grid" className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-ember">
              Browse all products
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
            <div className="grid grid-cols-3 border-b border-white/10 text-sm font-bold">
              <div className="p-4 text-muted-dark">Per product</div>
              <div className="p-4">Shake</div>
              <div className="p-4">Pudding</div>
            </div>
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-3 border-b border-white/10 last:border-b-0">
                <div className="p-4 text-sm text-muted-dark">{row.label}</div>
                <div className="tnum p-4 text-lg font-extrabold">{row.shake}</div>
                <div className="tnum p-4 text-lg font-extrabold">{row.pudding}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
