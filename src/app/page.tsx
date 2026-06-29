import { Hero } from "@/components/home/hero";
import { Ticker } from "@/components/ui/ticker";
import { Featured } from "@/components/home/featured";
import { Highlights } from "@/components/home/highlights";
import { DeliveryExplainer } from "@/components/home/delivery-explainer";
import { ReviewsPreview } from "@/components/home/reviews-preview";
import { LocationsTeaser } from "@/components/home/locations-teaser";
import { ProductFinder } from "@/components/shop/product-finder";
import { MacroComparison } from "@/components/shop/macro-comparison";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Featured />
      <Highlights />
      <ProductFinder />
      <MacroComparison />
      <DeliveryExplainer />
      <ReviewsPreview />
      <LocationsTeaser />
    </>
  );
}
