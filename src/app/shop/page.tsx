import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ShopClient } from "@/components/shop/shop-client";
import { ProductFinder } from "@/components/shop/product-finder";
import { MacroComparison } from "@/components/shop/macro-comparison";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop TICK protein shakes, puddings and World Cup editions. 2.50 JOD per can, free delivery from 8.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="Choose the can that fits the day."
        description="A cleaner TICK shop: ready-to-drink shakes, spoonable puddings, limited World Cup cans, and cart rules that stay simple."
      />
      <ProductFinder />
      <MacroComparison />
      <ShopClient />
    </>
  );
}
