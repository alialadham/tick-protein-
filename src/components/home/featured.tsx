import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProducts } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Featured() {
  return (
    <section className="border-b border-line bg-carbon py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="The line-up" title={<>Shakes, puddings &amp; World Cup editions.</>} />
          </Reveal>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-bone transition-colors hover:text-tick"
          >
            Shop everything
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <ProductCard product={p} priority={i < 4} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
