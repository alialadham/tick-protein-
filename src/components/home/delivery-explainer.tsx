import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const tiers = [
  {
    range: "1–7 cans",
    unit: "2.50 JOD",
    delivery: "+ 2 JOD delivery",
    note: "Stock the fridge.",
    highlight: false,
  },
  {
    range: "8–10 cans",
    unit: "2.50 JOD",
    delivery: "Free delivery",
    note: "Delivery's on us.",
    highlight: true,
  },
  {
    range: "11+ cans",
    unit: "2.00 JOD",
    delivery: "Free delivery",
    note: "Best value — beats buying 10.",
    highlight: false,
    best: true,
  },
];

export function DeliveryExplainer() {
  return (
    <section className="border-t border-line bg-carbon py-20 sm:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="The maths works in your favour"
            title="More cans, lower price. Tick the threshold."
            description="Eight cans unlock free delivery. Eleven drop the per-can price — so a case of 11 (22 JOD) actually costs less than 10. The cart tracks it for you in real time."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.range} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl border p-7 transition-shadow",
                  t.best
                    ? "border-tick bg-carbon text-bone shadow-lift"
                    : t.highlight
                      ? "border-tick/40 bg-chalk shadow-card"
                      : "border-line bg-chalk"
                )}
              >
                {t.best && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-tick px-3 py-1 text-xs font-semibold text-white">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden /> Best value
                  </span>
                )}
                <p className={cn("eyebrow", t.best ? "text-ember" : "text-muted")}>{t.range}</p>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="tnum text-4xl font-extrabold tracking-tight">{t.unit}</span>
                  <span className={cn("text-sm", t.best ? "text-muted-dark" : "text-muted")}>/ can</span>
                </p>
                <p className={cn("mt-2 text-sm font-medium", t.delivery.startsWith("Free") ? "text-success" : t.best ? "text-muted-dark" : "text-muted")}>
                  {t.delivery}
                </p>
                <p className={cn("mt-4 text-sm", t.best ? "text-muted-dark" : "text-muted")}>{t.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center rounded-md bg-tick px-7 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_12px_30px_-14px_rgba(226,35,26,0.75)] transition-colors hover:bg-tick-dark"
            >
              Start a case
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
