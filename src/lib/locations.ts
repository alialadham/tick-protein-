import type { LocationCategory, StoreLocation } from "./types";
import { jitter } from "./utils";

// ⚠️ Coordinates are APPROXIMATE placeholders for Amman areas and must be
// replaced with verified lat/lng before launch. The nearest-store feature and
// map pins use them only to demonstrate behaviour. See BACKEND_PLAN.md.
const AREA_COORDS: Record<string, [number, number]> = {
  "Al Yasmeen": [31.84, 35.96],
  "Al Hurriya Street": [31.97, 35.91],
  "Al Bunayyat": [31.82, 35.97],
  Fuheis: [32.01, 35.77],
  "7th Circle": [31.945, 35.865],
  Sweifieh: [31.95, 35.86],
  Shmeisani: [31.97, 35.895],
  "Al Madinah Street": [31.96, 35.87],
  Sweileh: [32.03, 35.835],
  "University Street": [32.015, 35.87],
  "Marj Al Hamam": [31.865, 35.835],
  "Makkah Street": [31.956, 35.855],
  "Business Park": [32.02, 35.87],
  Khalda: [31.985, 35.82],
  Abdoun: [31.942, 35.888],
  "Palm Village": [31.99, 35.79],
  "6th Circle": [31.952, 35.878],
  "Al Jandaweel / Al Bayader": [31.96, 35.83],
};

interface RawLocation {
  name: string;
  area: string;
  category: LocationCategory;
}

const RAW: RawLocation[] = [
  // Gyms
  { name: "Pro Gym", area: "Al Yasmeen", category: "Gyms" },
  { name: "Left Lab Gym", area: "Al Hurriya Street", category: "Gyms" },
  { name: "Steel Gym", area: "Al Hurriya Street", category: "Gyms" },
  { name: "Z Pulse", area: "Al Bunayyat", category: "Gyms" },
  { name: "Zink Market", area: "Fuheis", category: "Gyms" },
  { name: "Super Pump Gym", area: "7th Circle", category: "Gyms" },
  { name: "Wild Gym", area: "Sweifieh", category: "Gyms" },
  { name: "Shield Gym", area: "Shmeisani", category: "Gyms" },
  { name: "Max Pump Gym", area: "Al Madinah Street", category: "Gyms" },
  { name: "Coach Gym", area: "Sweileh", category: "Gyms" },
  { name: "Wellness Way Ladies", area: "University Street", category: "Gyms" },
  { name: "Theeb Gym", area: "Marj Al Hamam", category: "Gyms" },
  { name: "Power Body Gym", area: "Makkah Street", category: "Gyms" },
  { name: "RIZUP Gym", area: "Business Park", category: "Gyms" },
  { name: "Vega Gym", area: "Khalda", category: "Gyms" },
  { name: "Factory Gym", area: "Khalda", category: "Gyms" },
  { name: "Evo Gym", area: "Khalda", category: "Gyms" },
  { name: "Power Fitness Gym", area: "Khalda", category: "Gyms" },

  // Cafés & Markets
  { name: "Eco Market", area: "Abdoun", category: "Cafés & Markets" },
  { name: "Family Box Market", area: "Abdoun", category: "Cafés & Markets" },
  { name: "Cancun Market", area: "Abdoun", category: "Cafés & Markets" },
  { name: "District Market", area: "Abdoun", category: "Cafés & Markets" },
  { name: "JJ's Palm Village Branch", area: "Palm Village", category: "Cafés & Markets" },
  { name: "Kilo Market", area: "6th Circle", category: "Cafés & Markets" },
  { name: "Bayader Supply Center", area: "Al Jandaweel / Al Bayader", category: "Cafés & Markets" },
  { name: "Odai Express", area: "Al Jandaweel / Al Bayader", category: "Cafés & Markets" },
];

const roundCoord = (n: number) => Number(n.toFixed(6));

export const LOCATION_CATEGORIES: LocationCategory[] = [
  "Gyms",
  "Cafés & Markets",
  "Supplement Stores",
];

export const locations: StoreLocation[] = RAW.map((raw, i) => {
  const base = AREA_COORDS[raw.area] ?? [31.95, 35.91];
  return {
    id: raw.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name: raw.name,
    area: raw.area,
    category: raw.category,
    lat: roundCoord(base[0] + jitter(i + 1)),
    lng: roundCoord(base[1] + jitter(i + 7)),
  };
});

export interface LocationGroup {
  category: LocationCategory;
  areas: { area: string; items: StoreLocation[] }[];
  total: number;
}

/** Group by category → area for the directory view. */
export function groupLocations(items: StoreLocation[]): LocationGroup[] {
  return LOCATION_CATEGORIES.map((category) => {
    const inCat = items.filter((l) => l.category === category);
    const areaMap = new Map<string, StoreLocation[]>();
    for (const l of inCat) {
      areaMap.set(l.area, [...(areaMap.get(l.area) ?? []), l]);
    }
    return {
      category,
      total: inCat.length,
      areas: [...areaMap.entries()].map(([area, items]) => ({ area, items })),
    };
  });
}

/** Haversine distance in km. */
export function distanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function nearestLocations(
  origin: { lat: number; lng: number },
  items: StoreLocation[],
  count = 3
): (StoreLocation & { km: number })[] {
  return items
    .map((l) => ({ ...l, km: distanceKm(origin, l) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, count);
}

/** Public Google Maps directions URL (safe — no API key needed). */
export function directionsUrl(l: StoreLocation): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`;
}
