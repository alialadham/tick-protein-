// Central site config. Public env vars are inlined at build time and are safe
// to expose; secrets must never live here.

const whatsappRaw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

export const site = {
  name: "TICK",
  fullName: "TICK Protein",
  slogan: "TICK YOUR FITNESS GOALS",
  shortPitch:
    "Ready-to-drink protein shakes and high-protein puddings, made in Amman with Optimum Nutrition Gold Standard Whey.",
  city: "Amman, Jordan",

  phone: "0798896897",
  phoneHref: "tel:0798896897",
  zainCash: "0798896897",
  email: "hello@tickprotein.jo",
  emailHref: "mailto:hello@tickprotein.jo",

  // Future integrations — placeholders, wired to env (see .env.example).
  whatsapp: whatsappRaw,
  whatsappHref: whatsappRaw
    ? `https://wa.me/${whatsappRaw.replace(/[^0-9]/g, "")}`
    : "",
  mapsKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",

  nav: [
    { href: "/shop", label: "Shop" },
    { href: "/locations", label: "Locations" },
    { href: "/b2b", label: "B2B" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],

  social: [
    { label: "Instagram", href: "" },
    { label: "TikTok", href: "" },
    { label: "Facebook", href: "" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
