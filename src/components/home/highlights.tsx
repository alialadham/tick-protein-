import { Award, Clock, Dumbbell, IceCream2, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Watermark } from "@/components/brand/watermark";

const items = [
  {
    icon: ShieldCheck,
    title: "Optimum Nutrition Gold Standard Whey",
    body: "Every batch is built on the most trusted whey in the world. No mystery blends, no compromise on the protein that matters.",
    wide: true,
  },
  { icon: Dumbbell, title: "High-protein nutrition", body: "32g in every shake, 25g in every pudding — engineered for real recovery." },
  { icon: IceCream2, title: "Genuinely great taste", body: "Flavors people finish, not endure. Dessert-grade, not supplement-grade." },
  { icon: Award, title: "Premium ingredients", body: "Quality sourcing and tight quality control, batch after batch." },
  { icon: Clock, title: "Convenient & ready", body: "Grab, shake, go. Healthy choices that fit the busiest training day." },
  { icon: MapPin, title: "Made in Amman", body: "Stocked across the city's gyms, markets and cafés — protein that's local." },
];

export function Highlights() {
  return (
    <section className="relative overflow-hidden bg-carbon py-20 text-bone sm:py-24">
      <Watermark className="pointer-events-none absolute -right-8 -top-10 text-[14rem] text-white/[0.03] sm:text-[20rem]" />
      <div className="shell relative">
        <Reveal>
          <SectionHeading tone="dark" eyebrow="Why TICK" title="Built like a supplement. Enjoyed like a treat." />
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-graphite-2 bg-graphite-2 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className={`flex h-full flex-col gap-4 bg-carbon p-7 ${item.wide ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                  <span className="grid size-11 place-items-center rounded-xl bg-tick text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-dark">{item.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
