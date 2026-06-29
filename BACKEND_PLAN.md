# TICK Protein — Backend Plan

The current build is **frontend-only**. All dynamic data persists to `localStorage`
through `src/lib/storage.ts`, seeded from the `src/lib/*` data files. This document
describes the Supabase backend that the architecture is designed to drop into.

> Principle: only `NEXT_PUBLIC_*` values may reach the browser. The Supabase
> **service-role key is server-only** and must never be added to a `NEXT_PUBLIC_*`
> variable or committed. See `.env.example`.

## Where the mock plugs in
Each provider/method maps 1:1 to a future query:

| Mock (now) | Backend (later) |
| --- | --- |
| `auth-provider` (`login`/`register`/session in `localStorage`) | Supabase Auth (email/password), session cookie via `@supabase/ssr` |
| `store-provider.placeOrder / updateOrderStatus` | `orders` table insert/update |
| `store-provider.submitReview / setReviewStatus` | `reviews` table insert/update (RLS-gated) |
| `store-provider.submitInquiry / setInquiryStatus` | `inquiries` table insert/update |
| `cart-provider` | stays client-side (localStorage) or a `carts` table if cross-device carts are wanted |
| `src/lib/products.ts`, `src/lib/locations.ts` | `products` / `locations` tables (or keep as code/CMS) |

## Tables

### `profiles` (extends `auth.users`)
`id` (uuid, FK auth.users) · `full_name` · `phone` · `role` (`customer|business|admin`) · `company` · `created_at`.
Role drives access (business → inquiries, admin → dashboard).

### `products`
`id` · `slug` (unique) · `name` · `tagline` · `description` · `format` · `macros` (jsonb) · `price_unit` · `accent` · `active`.

### `flavors`
`id` · `product_id` (FK) · `name` · `color` · `sort`.

### `orders`
`code` (unique, e.g. `TICK-XXXXXX`) · `user_id` (nullable FK profiles — guest checkout allowed) · `customer` (jsonb: name/email/phone/address/area/notes) · `items` (jsonb lines) · `total_qty` · `unit_price` · `subtotal` · `delivery_fee` · `total` · `payment_method` · `status` (enum) · `created_at`.
Order status enum: `Pending, Confirmed, Preparing, Out for Delivery, Delivered, Cancelled`.
Pricing must be recomputed/validated server-side from `pricing.ts` rules — never trust client totals.

### `reviews`
`id` · `user_id` (nullable) · `name` · `rating` (1–5) · `title` · `body` · `product` · `photo_url` · `status` (`pending|approved|rejected`) · `featured` · `created_at`.
Default `status = 'pending'`. Photos → Supabase Storage bucket `review-photos`.

### `inquiries` (B2B)
`id` · `user_id` (nullable) · `company` · `contact` · `email` · `phone` · `business_type` · `monthly_qty` · `message` · `status` (`New|In Review|Contacted|Closed`) · `created_at`.

### `locations`
`id` · `name` · `area` · `category` (`Gyms|Cafés & Markets|Supplement Stores`) · `lat` · `lng` · `active`.
⚠️ Replace the approximate placeholder coordinates from `src/lib/locations.ts` with verified values.

## Auth
- Supabase Auth, email/password to start. Use `@supabase/ssr` for cookie-based sessions in the App Router.
- `profiles.role` assigned on signup (default `customer`; `business` chosen at registration; `admin` set manually).

## Admin permissions (RLS)
- **products / locations**: public `select`; write restricted to `role = 'admin'`.
- **orders**: a user reads their own (`user_id = auth.uid()`); admin reads/updates all; inserts allowed for authenticated users and guests (guest path via an Edge Function/service role).
- **reviews**: public `select` only where `status = 'approved'`; anyone may `insert` (forced `status = 'pending'`); only admin may update `status` → this is what keeps submitted reviews private until approved.
- **inquiries**: a business user reads their own; admin reads/updates all; insert allowed for authenticated + guests.

## Order storage & flow
1. Validate cart + recompute totals server-side (`pricing.ts`).
2. Insert `orders` row with generated code.
3. (Later) send confirmation via email/WhatsApp; expose status on `/account/orders`.

## Customer profiles
Backed by `profiles`; dashboard aggregates (`order count`, `total spent`, `most recent`) become SQL aggregates or a view.

## Reviews moderation
Submission → `pending`. Admin dashboard lists `pending` and approves/rejects. Public pages query `approved` only. (Mirrors current `store-provider` behavior.)

## Location management
Move `locations` to the table; keep the admin "Locations" tab read-only for now, then add CRUD.

## B2B inquiries
Insert from the public form; business users track status in their account; admin manages status.

## Payment integration (later)
- Current: **Cash on Delivery** and a **Zain Cash** reference (`0798896897`) — no online processing, no secrets.
- Later: integrate a Jordan-supported gateway / Zain Cash API behind an Edge Function. Keep all keys server-side.

## Env vars
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY   # Locations map
NEXT_PUBLIC_WHATSAPP_NUMBER       # Contact WhatsApp (digits only)
NEXT_PUBLIC_SUPABASE_URL          # public
NEXT_PUBLIC_SUPABASE_ANON_KEY     # public
SUPABASE_SERVICE_ROLE_KEY         # SERVER ONLY — never expose
```
