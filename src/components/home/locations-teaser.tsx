import Link from "next/link";
import { MapPin, Navigation } from "lucide-react";
import { locations } from "@/lib/locations";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function LocationsTeaser() {
  const areas = [...new Set(locations.map((l) => l.area))];
  const sampleAreas = areas.slice(0, 9);

  return (
    <section className="bg-carbon py-20 text-bone sm:py-24">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Find us"
            title="TICK is already across Amman."
            description={`Stocked in ${locations.length} gyms, markets and cafés across ${areas.length} areas — and growing. Let us point you to the nearest fridge.`}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/locations"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-tick px-6 text-base font-semibold text-white transition-colors hover:bg-tick-dark"
            >
              <Navigation className="size-4" aria-hidden />
              Find TICK near you
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-graphite-2 bg-graphite p-6">
            <div className="flex items-center gap-2 text-sm text-muted-dark">
              <MapPin className="size-4 text-tick" aria-hidden /> Selected areas
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {sampleAreas.map((area) => (
                <span key={area} className="rounded-full border border-graphite-2 bg-carbon px-3.5 py-2 text-sm text-bone/90">
                  {area}
                </span>
              ))}
              <span className="rounded-full bg-tick/15 px-3.5 py-2 text-sm font-medium text-tick">
                +{Math.max(0, areas.length - sampleAreas.length)} more
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
