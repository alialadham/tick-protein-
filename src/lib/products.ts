import type { Category, Macros, Product } from "./types";

export const MADE_WITH = "Made with Optimum Nutrition Gold Standard Whey Protein";

const SHAKE_MACROS: Macros = { protein: 32, carbs: 28, fat: 6, calories: 300 };
const PUDDING_MACROS: Macros = { protein: 25, carbs: 40, fat: 22.4, calories: 475 };

const SHAKE_BADGES = ["32g protein", "300 kcal", "ON Gold Standard Whey"];
const PUDDING_BADGES = ["25g protein", "475 kcal", "ON Gold Standard Whey"];

const imgPath = (name: string | null) => (name ? `/images/products/cutouts/${name}.png` : null);

// ── Shakes ────────────────────────────────────────────────────────────────
interface ShakeDef {
  slug: string;
  flavor: string;
  color: string;
  accent: string;
  image: string | null;
  tagline: string;
  hook: string;
}
const shakeDefs: ShakeDef[] = [
  {
    slug: "shake-strawberry-chia",
    flavor: "Strawberry & Chia Seeds",
    color: "#e8456b",
    accent: "#d92f5f",
    image: "shake-strawberry-chia",
    tagline: "Bright, fruity, and seriously high-protein",
    hook: "Real strawberry with a hit of chia — light, refreshing, and the easiest 32g of protein you'll have all day.",
  },
  {
    slug: "shake-hazelnut-chocolate",
    flavor: "Hazelnut Chocolate",
    color: "#7a4a2c",
    accent: "#6b3f24",
    image: "shake-hazelnut-chocolate",
    tagline: "Chocolate-hazelnut indulgence, zero compromise",
    hook: "Rich cocoa and roasted hazelnut in a smooth, drinkable shake — dessert energy, gym-ready macros.",
  },
  {
    slug: "shake-coffee",
    flavor: "Coffee",
    color: "#4b3525",
    accent: "#3d2a1d",
    image: null, // no product photo yet — uses branded fallback
    tagline: "Your coffee break, with 32g of protein",
    hook: "Cold-brew smoothness with the protein your afternoon actually needs. Same kick, far more fuel.",
  },
];

function buildShake(d: ShakeDef): Product {
  return {
    id: d.slug,
    slug: d.slug,
    name: `Protein Shake — ${d.flavor}`,
    shortName: d.flavor,
    category: "Shakes",
    flavor: d.flavor,
    flavorColor: d.color,
    tagline: d.tagline,
    description: d.hook,
    longDescription: [
      d.hook,
      "Built on Optimum Nutrition Gold Standard Whey, every can delivers 32g of fast-absorbing protein and 300 clean calories — no chalky aftertaste, no blender, no scoop.",
      "Shake it, chill it, drink it. Recovery you actually look forward to.",
    ],
    format: "Ready-to-drink · 500ml can",
    badges: SHAKE_BADGES,
    macros: SHAKE_MACROS,
    priceUnit: 2.5,
    image: imgPath(d.image),
    accent: d.accent,
  };
}

// ── Puddings ──────────────────────────────────────────────────────────────
interface PuddingDef {
  slug: string;
  flavor: string;
  color: string;
  accent: string;
  image: string | null;
  hook: string;
}
const puddingDefs: PuddingDef[] = [
  { slug: "pudding-oreo", flavor: "Oreo", color: "#2c2b30", accent: "#23364f", image: "pudding-oreo", hook: "Cookies-and-cream crushed through a thick, spoonable protein set." },
  { slug: "pudding-mocha", flavor: "Mocha", color: "#5b4636", accent: "#6b5234", image: "pudding-mocha", hook: "Espresso meets cocoa — the afternoon pick-me-up that counts as recovery." },
  { slug: "pudding-caramel", flavor: "Caramel", color: "#c98a3c", accent: "#b3732a", image: null, hook: "Salted-sweet caramel, rich and creamy to the last spoon." },
  { slug: "pudding-lotus", flavor: "Lotus", color: "#b06a35", accent: "#9c5d2c", image: "pudding-lotus", hook: "Caramelised Biscoff flavour folded into every spoon." },
  { slug: "pudding-coconut", flavor: "Coconut", color: "#cdbfa0", accent: "#2f74b8", image: "pudding-coconut", hook: "Creamy coconut — tropical, smooth, and light on the palate." },
  { slug: "pudding-chocolate", flavor: "Chocolate", color: "#4a2f22", accent: "#3b2519", image: "pudding-chocolate", hook: "Deep, fudgy chocolate — the classic, done seriously." },
  { slug: "pudding-strawberry", flavor: "Strawberry", color: "#e8456b", accent: "#7c1f2b", image: "pudding-strawberry", hook: "Bright strawberry cream — dessert-grade, protein-packed." },
];

function buildPudding(d: PuddingDef): Product {
  return {
    id: d.slug,
    slug: d.slug,
    name: `Protein Pudding — ${d.flavor}`,
    shortName: d.flavor,
    category: "Puddings",
    flavor: d.flavor,
    flavorColor: d.color,
    tagline: `${d.flavor} pudding — dessert that counts as recovery`,
    description: d.hook,
    longDescription: [
      d.hook,
      "TICK Pudding turns the part of the day you usually feel guilty about into part of the plan: 25g of protein, a genuinely rich texture, and 475 calories of real energy.",
      "Made with Optimum Nutrition Gold Standard Whey and finished to a thick, creamy spoon.",
    ],
    format: "Spoonable · 200g cup",
    badges: PUDDING_BADGES,
    macros: PUDDING_MACROS,
    priceUnit: 2.5,
    image: imgPath(d.image),
    accent: d.accent,
  };
}

// ── World Cup 2026 special editions ─────────────────────────────────────────
const worldCupProducts: Product[] = [
  {
    id: "worldcup-strawberry",
    slug: "worldcup-strawberry",
    name: "World Cup 2026 — Strawberry Edition",
    shortName: "Strawberry Edition",
    category: "World Cup Flavors",
    flavor: "Strawberry & Chia Seeds",
    flavorColor: "#d63a63",
    tagline: "Limited Jordan World Cup 2026 can",
    description:
      "Our Strawberry & Chia shake in the limited Jordan World Cup 2026 celebration can — same 32g of protein, dressed for the occasion.",
    longDescription: [
      "Celebrate the road to 2026 with the limited-edition TICK can. Inside is the same ready-to-drink Strawberry & Chia shake: 32g of protein, 300 calories, Optimum Nutrition Gold Standard Whey.",
      "A collector's can for النشامى — for the fridge, the gym bag, and the celebration.",
    ],
    format: "Limited edition · 500ml can",
    badges: ["Limited edition", "32g protein", "World Cup 2026"],
    macros: SHAKE_MACROS,
    priceUnit: 2.5,
    image: "/images/products/cutouts/worldcup-strawberry.png",
    imageAlt: "/images/products/cutouts/worldcup-strawberry-front.png",
    accent: "#c8275a",
    worldCup: true,
    limited: true,
  },
  {
    id: "worldcup-chocolate",
    slug: "worldcup-chocolate",
    name: "World Cup 2026 — Chocolate Hazelnut Edition",
    shortName: "Chocolate Edition",
    category: "World Cup Flavors",
    flavor: "Hazelnut Chocolate",
    flavorColor: "#6a4327",
    tagline: "Limited Jordan World Cup 2026 can",
    description:
      "Our Hazelnut Chocolate shake in the limited Jordan World Cup 2026 celebration can — 32g of protein, championship packaging.",
    longDescription: [
      "The road to 2026 in a can. Inside is the same rich Hazelnut Chocolate shake: 32g of protein, 300 calories, Optimum Nutrition Gold Standard Whey.",
      "A limited celebration edition for the fans — كلنا النشامى.",
    ],
    format: "Limited edition · 500ml can",
    badges: ["Limited edition", "32g protein", "World Cup 2026"],
    macros: SHAKE_MACROS,
    priceUnit: 2.5,
    image: "/images/products/cutouts/worldcup-chocolate.png",
    imageAlt: "/images/products/cutouts/worldcup-chocolate-front.png",
    accent: "#5a3a28",
    worldCup: true,
    limited: true,
  },
];

export const products: Product[] = [
  ...shakeDefs.map(buildShake),
  ...puddingDefs.map(buildPudding),
  ...worldCupProducts,
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function relatedProducts(product: Product, count = 3): Product[] {
  return products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, count);
}

/** Curated set for the homepage featured rail. */
export const featuredProducts: Product[] = [
  "shake-strawberry-chia",
  "pudding-lotus",
  "shake-hazelnut-chocolate",
  "worldcup-strawberry",
]
  .map((slug) => getProduct(slug))
  .filter((p): p is Product => Boolean(p));

/** Hero product (the vivid strawberry can photographs best). */
export const heroProduct = getProduct("shake-strawberry-chia")!;
export const heroProductSecondary = getProduct("pudding-lotus")!;
