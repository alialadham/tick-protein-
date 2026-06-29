# TICK Protein

> **TICK YOUR FITNESS GOALS** — premium e-commerce for a ready-to-drink protein brand in Amman.

A full marketing + storefront for TICK Protein: B2C shop, cart & checkout, customer/business/admin
accounts, B2B bulk inquiries, private review moderation, an Amman stockist locator, and a premium
animated brand experience. Built frontend-first with mock data, structured to drop a Supabase
backend in later.

## Stack
- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first tokens in `src/app/globals.css`)
- **Framer Motion** (animation, reduced-motion aware) · **lucide-react** (icons)
- shadcn-style UI primitives in `src/components/ui`
- State via React context + `localStorage` (cart, auth, orders, reviews, inquiries)

## Getting started
```bash
npm install
npm run dev        # http://localhost:3000
```
Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

## Demo accounts (mock auth)
| Role | Email | Password |
| --- | --- | --- |
| Customer | `customer@tick.jo` | `demo1234` |
| Business | `business@tick.jo` | `demo1234` |
| Admin | `admin@tick.jo` | `admin1234` |

The admin dashboard is at `/admin`. Reviews you submit go to the admin moderation queue and only
appear publicly once approved.

## Project structure
```
src/
  app/                 # routes (home, shop, cart, checkout, account, b2b, locations, reviews, contact, admin)
  components/
    providers/         # cart, auth, store (mock backend), toast
    ui/                # button, card, input, tabs, … (shadcn-style)
    brand/ product/ home/ layout/ …
  lib/                 # products, locations, pricing, reviews, orders, users, site, types, storage
```

## Pricing logic
Single source of truth: `src/lib/pricing.ts`.
- 1–7 cans → 2.50 JOD/can + 2 JOD delivery
- 8–10 cans → 2.50 JOD/can + free delivery
- 11+ cans → 2.00 JOD/can + free delivery

## Configuration
Copy `.env.example` → `.env.local`. All keys are optional for the mock build:
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` — enables a real map on `/locations` (placeholder otherwise)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — enables the WhatsApp contact card

See **`BACKEND_PLAN.md`** for the Supabase schema/auth plan and **`AI_CHANGELOG.md`** for change history.

## Notes / TODO
- Location coordinates in `src/lib/locations.ts` are **approximate placeholders** — replace before launch.
- `ProductVisual` renders branded SVG placeholders; drop real photos into `/public/products` and swap it.
- No real payments yet (Cash on Delivery + Zain Cash reference only).
