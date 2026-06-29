"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Stars } from "@/components/ui/star-rating";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ReviewsPreview() {
  const { reviews } = useStore();
  const approved = reviews
    .filter((r) => r.status === "approved")
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  if (approved.length === 0) return null;

  return (
    <section className="border-t border-line bg-carbon py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="From the community" title="Ticked off, in a good way." />
          </Reveal>
          <Link
            href="/reviews"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-bone transition-colors hover:text-tick"
          >
            All reviews
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {approved.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-chalk p-7 shadow-card">
                <Stars rating={r.rating} />
                {r.title && <figcaption className="mt-4 text-lg font-bold tracking-tight">{r.title}</figcaption>}
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-muted">“{r.body}”</blockquote>
                <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 text-sm">
                  <span className="grid size-9 place-items-center rounded-full bg-carbon font-display text-sm font-bold text-bone">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold leading-tight">{r.name}</p>
                    {r.product && <p className="text-xs text-muted">{r.product}</p>}
                  </div>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
