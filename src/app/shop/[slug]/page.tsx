import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProduct, products, relatedProducts } from "@/lib/products";
import { ProductDetail } from "@/components/product/product-detail";
import { ProductCard } from "@/components/product/product-card";
import { NutritionFacts } from "@/components/product/nutrition-facts";
import { MacroReadout } from "@/components/brand/macro-readout";
import { Reveal } from "@/components/ui/reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product, 3);

  return (
    <div className="bg-carbon">
      <div className="shell py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-muted">
          <Link href="/shop" className="transition-colors hover:text-bone">Shop</Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="text-bone">{product.shortName}</span>
        </nav>

        <ProductDetail product={product} />

        {/* Description + nutrition */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div>
              <div className="flex flex-wrap gap-2 border-b border-line pb-3">
                {["Description", "Ingredients", "Nutrition Info"].map((tab) => (
                  <a key={tab} href={tab === "Nutrition Info" ? "#nutrition" : "#description"} className="rounded-md border border-line bg-chalk px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-bone transition-colors hover:border-tick hover:text-tick">
                    {tab}
                  </a>
                ))}
              </div>
              <h2 id="description" className="mt-6 text-2xl font-bold tracking-tight">The details</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {product.longDescription.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-8">
                <MacroReadout macros={product.macros} tone="dark" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <h2 id="nutrition" className="mb-4 text-2xl font-bold tracking-tight">Nutrition</h2>
              <NutritionFacts macros={product.macros} />
              <p className="mt-3 text-xs text-muted">{product.format}.</p>
            </div>
          </Reveal>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-line pt-12">
            <p className="eyebrow text-tick">More {product.category}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Goes well with</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
