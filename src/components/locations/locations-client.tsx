"use client";

import { useMemo, useState } from "react";
import { MapPin, Navigation, Search } from "lucide-react";
import type { LocationCategory, StoreLocation } from "@/lib/types";
import {
  directionsUrl,
  groupLocations,
  locations,
  LOCATION_CATEGORIES,
  nearestLocations,
} from "@/lib/locations";
import { site } from "@/lib/site";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Approximate Amman bounding box used to place pins on the map placeholder.
const LAT_RANGE = [31.79, 32.06];
const LNG_RANGE = [35.74, 36.0];

const CAT_COLOR: Record<LocationCategory, string> = {
  Gyms: "#e2231a",
  "Cafés & Markets": "#ff7a18",
  "Supplement Stores": "#f7f7f4",
};

function toXY(l: StoreLocation) {
  const x = ((l.lng - LNG_RANGE[0]) / (LNG_RANGE[1] - LNG_RANGE[0])) * 100;
  const y = (1 - (l.lat - LAT_RANGE[0]) / (LAT_RANGE[1] - LAT_RANGE[0])) * 100;
  return {
    x: Number(Math.min(96, Math.max(4, x)).toFixed(4)),
    y: Number(Math.min(94, Math.max(6, y)).toFixed(4)),
  };
}

export function LocationsClient() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Set<LocationCategory>>(new Set(LOCATION_CATEGORIES));
  const [nearest, setNearest] = useState<(StoreLocation & { km: number })[] | null>(null);
  const [geoMsg, setGeoMsg] = useState<string | null>(null);

  const toggle = (cat: LocationCategory) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next.size === 0 ? new Set(LOCATION_CATEGORIES) : next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return locations.filter(
      (l) =>
        active.has(l.category) &&
        (!q || l.name.toLowerCase().includes(q) || l.area.toLowerCase().includes(q))
    );
  }, [query, active]);

  const groups = useMemo(() => groupLocations(filtered), [filtered]);

  const findNearest = () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGeoMsg("Location services aren't available on this device. Browse the list below.");
      return;
    }
    setGeoMsg("Finding the nearest TICK…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const origin = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const pool = filtered.length ? filtered : locations;
        setNearest(nearestLocations(origin, pool, 3));
        setGeoMsg(null);
      },
      () => setGeoMsg("We couldn't access your location. No problem — browse the list below."),
      { timeout: 8000, maximumAge: 60000 }
    );
  };

  return (
    <section className="bg-carbon py-12 sm:py-16">
      <div className="shell">
        {/* Controls */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {LOCATION_CATEGORIES.map((cat) => {
              const on = active.has(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggle(cat)}
                  aria-pressed={on}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    on ? "border-tick bg-tick text-white" : "border-line-strong text-muted hover:border-tick/60 hover:text-bone"
                  )}
                >
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: CAT_COLOR[cat] }} aria-hidden />
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search area or store…" aria-label="Search locations" className="pl-10" />
            </div>
            <button onClick={findNearest} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-tick px-5 text-sm font-semibold text-white transition-colors hover:bg-tick-dark">
              <Navigation className="size-4" aria-hidden /> Nearest to me
            </button>
          </div>
        </div>

        {/* Nearest result */}
        {(nearest || geoMsg) && (
          <div className="mt-6 rounded-2xl border border-line bg-chalk p-5 shadow-card">
            {geoMsg ? (
              <p className="text-sm text-muted">{geoMsg}</p>
            ) : (
              <>
                <p className="eyebrow text-tick">Nearest TICK to you</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {nearest!.map((l) => (
                    <div key={l.id} className="lift rounded-md border border-line bg-black/35 p-4 shadow-soft hover:border-tick/40">
                      <p className="font-semibold">{l.name}</p>
                      <p className="text-sm text-muted">{l.area} · <span className="tnum">{l.km.toFixed(1)} km</span></p>
                      <a href={directionsUrl(l)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-tick hover:underline">
                        Get directions →
                      </a>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Map placeholder */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-black">
            <div aria-hidden className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.4) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />
            <div className="absolute left-4 top-4 z-10 rounded-full border border-line bg-black/80 px-3 py-1.5 text-xs font-medium text-bone backdrop-blur">
              {site.mapsKey ? "Live map ready — connect Google Maps" : "Map preview · Amman"}
            </div>
            {filtered.map((l) => {
              const { x, y } = toXY(l);
              return (
                <span key={l.id} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                  <span className="block size-3 rounded-full ring-2 ring-black" style={{ backgroundColor: CAT_COLOR[l.category] }} />
                  <span className="pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-[0.65rem] font-medium text-bone opacity-0 shadow transition-opacity group-hover:opacity-100">
                    {l.name}
                  </span>
                </span>
              );
            })}
            <p className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 text-center text-[0.65rem] text-muted-dark">
              Pins use approximate coordinates — replace with verified locations.
            </p>
          </div>

          {/* Directory */}
          <div className="space-y-8">
            {groups.map((group) => (
              <div key={group.category}>
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight">
                  <span className="size-3 rounded-full" style={{ backgroundColor: CAT_COLOR[group.category] }} aria-hidden />
                  {group.category}
                  <span className="tnum text-sm font-normal text-muted">{group.total}</span>
                </h2>

                {group.total === 0 ? (
                  <p className="mt-3 rounded-xl border border-dashed border-line-strong bg-chalk px-4 py-4 text-sm text-muted">
                    {group.category === "Supplement Stores" ? "Coming soon — new stockists are being added." : "No matches for your filters."}
                  </p>
                ) : (
                  <div className="mt-3 space-y-4">
                    {group.areas.map((areaGroup) => (
                      <div key={areaGroup.area}>
                        <p className="eyebrow mb-2 flex items-center gap-1.5 text-muted">
                          <MapPin className="size-3.5" aria-hidden /> {areaGroup.area}
                        </p>
                        <ul className="space-y-2">
                          {areaGroup.items.map((l) => (
                            <li key={l.id} className="lift flex items-center justify-between gap-3 rounded-md border border-line bg-chalk px-4 py-3 shadow-card hover:border-tick/40">
                              <span className="font-medium">{l.name}</span>
                              <a href={directionsUrl(l)} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm font-semibold text-tick hover:underline">
                                Directions
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
