import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { LocationsClient } from "@/components/locations/locations-client";
import { locations } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Locations",
  description: "Find TICK protein in gyms, markets and cafés across Amman. Get directions or find the nearest stockist.",
};

export default function LocationsPage() {
  const areas = new Set(locations.map((l) => l.area)).size;
  return (
    <>
      <PageHeader
        eyebrow="Where to find us"
        title="TICK, across Amman."
        description={`Stocked in ${locations.length} gyms, markets and cafés across ${areas} areas. Filter by type, search your neighbourhood, or let us find the nearest fridge.`}
      />
      <LocationsClient />
    </>
  );
}
