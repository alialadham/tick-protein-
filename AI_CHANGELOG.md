# TICK Protein — AI Changelog

Every AI-assisted change to this project is appended below, newest first.

---

## 2026-06-29 16:25 +03 — Codex

### Task summary
Fixed the UI issues shown in the uploaded screenshots while preserving ecommerce, cart, checkout, account, admin, B2B, locations, and reviews behavior.

### Issues fixed
- Account, business account, order history, and admin dashboards no longer use light `bg-bone` page backgrounds; they now use dark carbon/black surfaces, dark cards, red accents, and readable muted text.
- Signed-out account actions are now visible in normal state: desktop nav shows Sign in/Create account, mobile nav includes Sign in/Create account, and the account gate Create account button no longer depends on hover contrast.
- Product image white boxes were removed by generating local transparent PNG cutouts from the client-provided JPG photos and wiring product data to those cutouts.
- Missing product images now render a dark placeholder with: `Product image needed from the TICK owner`.
- Removed the gray wrapper/strip under the B2B “Four ways TICK fits your business” cards and restyled the pricing note as a dark callout.
- Checkout now requires a signed-in customer or business account. Signed-out users see: “Please sign in or create an account to complete checkout.” Admin accounts are blocked from customer checkout.
- Login/register now preserve `next=/checkout` so users return to checkout after signing in or creating an account.

### Files changed
- `src/lib/products.ts` — switched real product image paths to local transparent cutouts.
- `src/components/product/product-image.tsx` — added the dark missing-image placeholder and cutout-friendly rendering.
- `src/components/product/product-detail.tsx` — replaced generated missing-image fallback with the required placeholder.
- `src/app/cart/page.tsx` — reused the shared product image renderer for cart thumbnails.
- `src/components/cart/mini-cart.tsx` — reused the shared product image renderer for mini-cart thumbnails.
- `src/app/account/page.tsx` — converted account/business dashboard sections to dark premium surfaces.
- `src/app/account/orders/page.tsx` — converted order history to the dark premium surface.
- `src/components/account/require-auth.tsx` — fixed Create account visibility.
- `src/components/account/order-card.tsx` — matched dark dashboard card treatment.
- `src/app/admin/page.tsx` — converted admin login/dashboard cards, chips, and code notes to dark premium surfaces.
- `src/components/layout/navbar.tsx` — added visible desktop/mobile Sign in/Create account/account actions.
- `src/app/b2b/page.tsx` — removed gray wrapper strip and restyled B2B opportunity cards/note.
- `src/app/checkout/page.tsx` — added auth/admin gate, checkout return flow support, and order image persistence.
- `src/app/login/page.tsx` — added safe `next` redirect handling.
- `src/app/register/page.tsx` — added safe `next` redirect handling.
- `PRODUCT_IMAGE_SOURCES.md` — documented rendered cutout images and missing-image placeholders.
- `AI_CHANGELOG.md` — added this entry.
- `public/images/products/cutouts/*.png` — generated local transparent product cutouts from client-provided JPG photos.

### Commands run
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run dev -- -H 127.0.0.1 -p 3001`
- `curl -I --max-time 10 http://127.0.0.1:3001/`
- Browser QA routes: `/`, `/shop`, `/shop/shake-strawberry-chia`, `/shop/shake-coffee`, `/cart`, `/checkout`, `/account`, `/b2b`, `/admin`.

### Checks passed/failed
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- First `npm run build`: failed before compile with transient `.next` cleanup error: `ENOTEMPTY: directory not empty, rmdir .../.next/server 2/chunks/ssr`.
- Second `npm run build`: passed; all 29 routes generated.
- Browser route checks: passed; no framework overlay and no console warnings/errors.
- Product image check: passed; rendered product images use `/images/products/cutouts/*.png` through Next image optimization and no product JPGs render directly.
- Checkout signed-out guard: passed; sign-in/create-account prompt appears and cart remains saved.
- Sign-in return flow: passed; customer demo login from `/login?next=/checkout` returns to checkout with cart intact.
- Checkout order flow: passed; placed a local mock order and saw order confirmation/code.
- Business dashboard and B2B inquiry flow: passed; dark dashboard rendered and local inquiry submission showed success.
- Admin dashboard: passed; dark dashboard rendered and admin checkout is blocked.
- Button checks passed: Sign in, Create account, Logout, Account, Cart, Checkout, Place order, Start shopping/Browse shop, B2B New inquiry, B2B Submit inquiry, Add to cart, View product, quantity controls, Remove item, and mobile nav.

### Missing assets
- Protein Shake — Coffee still needs a real product photo.
- Protein Pudding — Caramel still needs a real product photo.

---

## 2026-06-29 04:06 +03 — Codex

### Task summary
Continued the TICK website polish with a targeted product fallback fix.

### Issue fixed
- Caramel pudding has no real product photo yet and uses the branded SVG fallback.
- The fallback shape check was looking for `product.id === "pudding"`, but product ids are SKU slugs, so pudding fallbacks rendered as shake cans.

### Files changed
- `src/components/brand/product-visual.tsx` — changed fallback shape detection to use `product.category === "Puddings"` and corrected the photo path note.
- `AI_CHANGELOG.md` — added this entry.

### Commands run
- `date '+%Y-%m-%d %H:%M %Z'`
- `npm run typecheck`
- `npm run build`
- `npm run lint`

### Checks passed/failed
- Initial sandboxed `npm run typecheck` failed before checking source because the project folder is outside the writable sandbox roots and TypeScript could not write `tsconfig.tsbuildinfo`.
- Initial sandboxed `npm run build` failed before checking source because Next.js could not write `.next/trace-build`.
- Rerun with required filesystem access: `npm run typecheck` passed.
- Rerun with required filesystem access: `npm run build` passed; all 29 routes generated.
- Rerun with required filesystem access: `npm run lint` passed.

---

## 2026-06-29 03:39 +03 — Codex

### Task summary
Fixed the local dev compile hang caused by `next/font/google` trying to download Google Fonts while compiling locally.

### Issue fixed
- Removed live Google Fonts dependency for Bricolage Grotesque, Hanken Grotesk, and IBM Plex Mono.
- Replaced Next font-generated CSS variables with local/system font stacks so the website can run on restricted or offline local networks.

### Files changed
- `src/app/layout.tsx` — removed `next/font/google` imports and font variable classes from `<html>`.
- `src/app/globals.css` — replaced `--font-display`, `--font-sans`, and `--font-mono` with local/system font stacks.
- `AI_CHANGELOG.md` — added this entry.

### Commands run
- `date '+%Y-%m-%d %H:%M %Z'`
- `sed -n '1,80p' src/app/layout.tsx`
- `sed -n '24,42p' src/app/globals.css`
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run dev -- --webpack -H 127.0.0.1 -p 3001`
- `curl -I --max-time 20 http://127.0.0.1:3001/`
- `curl -I --max-time 20 http://127.0.0.1:3001/shop`

### Checks passed/failed
- Targeted file checks: passed; `src/app/layout.tsx` no longer imports `next/font/google`, and `src/app/globals.css` uses system font stacks.
- `npm run build`: passed; 29 routes generated and no Google Fonts timeout appeared.
- Local dev: passed; webpack dev server ready at `http://127.0.0.1:3001`.
- Route checks: `/` passed with `200 OK`; `/shop` passed with `200 OK`.
- Dev server output: no Google Fonts download timeout after loading `/` and `/shop`.
- `npm run typecheck`: started but hung without output after 60s and was stopped; build's TypeScript phase passed.
- `npm run lint`: started but hung without output after 60s and was stopped.

---

## 2026-06-29 — Claude Code

### Task summary
Continued the "editorial premium" polish pass — propagated the shared `SectionHeading`
system + spacing rhythm into the remaining home sections and page interiors, and added a
flavor-tinted accent to product cards so they echo the product-detail page.

### Changes
- **Home sections → `SectionHeading`** (replacing ad-hoc `eyebrow` + `<h2 text-4xl>` markup):
  - `src/components/home/delivery-explainer.tsx` (light tone, with description).
  - `src/components/home/reviews-preview.tsx` (light tone).
  - `src/components/home/locations-teaser.tsx` (dark tone, description templated from live counts).
- **Product card flavor accent** (`src/components/product/product-card.tsx`): the image
  panel background is now a flavor-tinted `radial-gradient(... ${flavorColor}1f ...)`
  (echoing the detail page's `${flavorColor}26` treatment), and a small flavor swatch dot
  now sits beside the product name — mirroring the detail page's flavor chip.
- **Page interiors:**
  - `src/app/about/page.tsx` — "Our values" section converted to `SectionHeading`.
  - `src/app/b2b/page.tsx` — added a dark-tone `SectionHeading` ("Ways to work together")
    above the previously header-less opportunities grid.
  - `src/app/reviews/page.tsx` — added a column header ("What people are saying") so the
    public-reviews column balances the moderated-submission form column.
  - `src/app/contact/page.tsx` — added parallel column headers ("Reach us directly" /
    "Send us a message") to the methods + form columns.

### Deliberately not changed
- **`/locations` interior** (`locations-client.tsx`): its `<h2>` labels are functional,
  data-driven category groupings (with live counts) and area labels inside the map/directory
  UI — not editorial sections. Forcing `SectionHeading` there would disrupt working UI and
  risk reverting functional structure, so the existing `PageHeader` remains the editorial top.
- Mascot/angle scroll logic and Codex's functional fixes were left untouched.

### Test/Build Status
- **Build**: `npm run build` — **passed** (exit 0). Compiled successfully in ~51s;
  all 29 routes generated (28 static + `/shop/[slug]` SSG). Next's in-build TypeScript
  pass reported "Finished TypeScript in 2.3s" with no errors → typecheck is clean.
- **Typecheck**: covered by the build's TypeScript pass above. (Standalone
  `npx tsc --noEmit` runs very slowly / hangs in this sandbox, so the build's
  integrated type-check is the authoritative result.)
- **Lint**: `npm run lint` currently fails to *start* with an ESLint internal error
  (`TypeError: LazyLoadingRuleMap is not a constructor`, ESLint 9.39.4 on Node v22.22.3) —
  a pre-existing toolchain/install issue, NOT triggered by these JSX/Tailwind edits.
- **Env note**: `next build` intermittently aborts before compiling with a transient
  `ERR_INVALID_PACKAGE_CONFIG` from Node's native package-config reader (the file is valid
  JSON; the failing file changes each run) — a sandbox filesystem race under Next's parallel
  reads, unrelated to source. Simply re-running the build clears it.

### Next Steps
- Replace the 2 SVG fallbacks (Coffee shake, Caramel pudding) with real photos when provided.
- Reinstall/repair ESLint so `npm run lint` runs again.

---

## 2026-06-27 18:00 +03 — Codex

### Task summary
Premium-minimal redesign pass focused on removing awkward scroll animation sections, strengthening the hero/shop experience, adding useful product-selection features, and preserving all ecommerce/B2B/account/admin/review/location behavior.

### Design issues found
- `/shop` still mounted the tall Strawberry & Chia scroll-rotation section, which felt gimmicky and created too much scroll distance before products.
- The mascot scroll-story section added another large animation block before the product grid and did not match the requested minimal, product-first direction.
- Hero CTA hierarchy had the B2B action as a tertiary text link instead of one of the requested hero buttons.
- Product cards/cart/checkout/B2B cards could use the newer premium card-sheen/hover language more consistently.

### Animations removed
- Removed visible `/shop` usage of `AngleShowcase` / Chia Seed scroll-down product rotation.
- Removed visible `/shop` usage of `MascotStory` scroll-frame animation.
- Product angle and mascot image files were not deleted.

### Animations added/refined
- Hero product stage now has subtle counter-rotating premium rings plus existing lightweight product float.
- Product cards use cleaner premium hover border/sheen treatment.
- Cart and checkout panels use the shared card-sheen styling for a more polished ecommerce feel.

### Premium features added
- Smart Product Finder on `/shop` with goal buttons: more protein, lower calories, dessert replacement, shake on the go, and bulk order.
- Macro Comparison Strip comparing Shake vs Pudding macros.
- Existing premium features preserved: mini-cart drawer, product trust section, ticker, locations preview, and B2B inquiry flow.

### Files changed
- `src/app/shop/page.tsx` — removed scroll animation sections; added Product Finder and Macro Comparison.
- `src/components/shop/product-finder.tsx` — new smart product selector.
- `src/components/shop/macro-comparison.tsx` — new shake vs pudding macro strip.
- `src/components/home/hero.tsx` — promoted B2B Bulk Orders into the hero CTA row; refined hero product ring animation.
- `src/components/product/product-card.tsx` — premium card-sheen/hover polish and cleaner macro pills.
- `src/app/cart/page.tsx` — polished cart item cards and summary CTA.
- `src/app/checkout/page.tsx` — polished fieldset/summary surfaces and checkout CTA.
- `src/app/b2b/page.tsx` — subtle hover polish for B2B opportunity cards.
- `PRODUCT_IMAGE_SOURCES.md` — marked angle/mascot frame packs as preserved but not currently rendered.
- `AI_CHANGELOG.md` — added this entry.

### Ecommerce verification
- Product/cart/checkout code paths were not rewritten.
- `/shop` card add-to-cart updates the navbar cart count and cart localStorage state.
- Product detail add-to-cart works for `shake-strawberry-chia`.
- Cart page shows selected item, quantity controls, remove control, subtotal, delivery, total, and free-delivery meter.
- Checkout validates delivery fields, creates a unique mock order code, shows confirmation, and clears the cart.
- B2B inquiry form saves/submits in mock mode and shows a success state.
- Locations search/filter and Google Maps directions links work.
- Review submit flow accepts star rating/title/body and queues the review flow without crashing.
- Admin, account, login, register, and mobile menu routes/actions load correctly; admin review moderation buttons (`Approve`, `Reject`, `Unpublish`) are visible in the Reviews tab.

### Commands run
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Browser route/action QA: `/`, `/shop`, `/shop/shake-strawberry-chia`, `/cart`, `/checkout`, `/b2b`, `/locations`, `/reviews`, `/admin`, `/account`, `/login`, `/register`.
- Browser cleanup: removed temporary QA cart items after testing.

### Checks passed/failed
- Lint: passed.
- Typecheck: passed.
- Build: passed.
- Browser QA: passed for the checked routes and key actions above.
- Known limitation: Coffee shake and Caramel pudding still use documented local generated/SVG fallback assets until real product photos are supplied.

### Next steps
- Add real Coffee shake and Caramel pudding photos when available.

---

## 2026-06-26 03:30 — Claude Code

### Task
Maximal / editorial **premium elevation** across the whole site (approved plan: `~/.claude/plans/make-the-website-a-foamy-adleman.md`). Design-quality only — no rebuild, no ecommerce-logic changes. Preserves Codex's functional fixes and the intentional `angle-showcase`/`mascot-story` edits.

### UI/UX improvements
- **Signature — TICK ticker**: a kinetic marquee of flavors · macros · the slogan separated by the red tick glyph (the brand name *is* a ticker). CSS marquee, pauses on hover, frozen for reduced motion. Placed after the hero. (`components/ui/ticker.tsx`)
- **Announcement bar** above the nav — rotating "Free delivery on 8+ / bulk from 11 / Made in Amman" + phone. (`components/layout/announcement-bar.tsx`)
- **Slide-in mini-cart drawer** — the nav cart button now opens a drawer (items, qty, remove, delivery meter, totals, checkout) instead of only linking to `/cart`. UI only; cart logic untouched. (`components/cart/mini-cart*.tsx`, wired in `app-providers`, `layout`, `navbar`)
- **Editorial type system** — shared fluid scale (`.display-1/.display-2/.h-section`) + a `SectionHeading` (eyebrow + red rule + balanced title). Applied to `PageHeader` (→ every inner page), Hero, Highlights, Featured.
- **Material** — subtle paper-grain overlay on the bone surfaces; oversized low-contrast **TICK watermark** behind dark sections + page headers; `card-sheen` hairline highlight; `--color-oxblood` depth token.
- **Flavor-tint product detail** — the image stage now washes to the product's own `flavorColor` (`radial-gradient`), larger glow.
- **Buttons** — refined `primary`/`dark` (inset highlight + hover lift + stronger red glow), new `xl` size; propagates to every Button.
- **Nav** — sliding `layoutId` active underline, spring cart-count badge.

### Animation
- Magnetic hero "Shop now" CTA (pointer-follow, reduced-motion/touch safe). Drawer slide-in, badge spring, ticker marquee, sheen — all honor `prefers-reduced-motion`.

### Files changed
- New: `components/ui/{ticker,section-heading,magnetic}.tsx`, `components/brand/watermark.tsx`, `components/layout/announcement-bar.tsx`, `components/cart/{mini-cart,mini-cart-context}.tsx`.
- Edited: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `components/ui/button.tsx`, `components/providers/app-providers.tsx`, `components/layout/{navbar,page-header}.tsx`, `components/home/{hero,highlights,featured}.tsx`, `components/product/product-detail.tsx`.

### Functionality tested
- All routes 200 (home, shop, product, cart, checkout, about, b2b, locations, reviews, account, admin, contact). Announcement/ticker/cart-trigger/flavor-tint confirmed in rendered HTML. Cart/checkout/pricing/B2B/reviews/admin/store logic untouched; mini-cart reads the same `useCart` state.

### Commands run
- `npx tsc --noEmit` · `npm run lint` · `npm run build` · `npx next start` + curl smoke tests.

### Test/Build status
- Typecheck ✓ · Lint ✓ (0/0) · Build ✓ (29 routes).

### Remaining recommendations
- Optionally extend `SectionHeading` to delivery-explainer / reviews-preview / locations-teaser and the B2B/Locations/Reviews bodies for full heading uniformity.
- Real Coffee + Caramel photos to retire the two SVG fallbacks.
- Consider a flavor-tinted accent on product cards to echo the detail page.

---

## 2026-06-26 02:40 — Claude Code

### Task
Premium UI/UX + animation polish pass (frontend-design / ui-ux-pro-max direction). Targeted improvements only — no rebuild, no data/ecommerce-logic changes.

### UI/UX improvements
- **Hero CTAs**: the three requested actions in a clear hierarchy — **Shop now** (primary red), **Find TICK near you** (secondary → /locations), tertiary **Bulk & wholesale orders** link (→ /b2b).
- **Product detail**: conversion trust strip below the buy box — *ON Gold Standard Whey · Free delivery over 8 · COD or Zain Cash*.
- **Cards**: consistent premium hover-lift (`.lift`) on location cards (directory + nearest), public review cards, and About value cards, with a subtle red hover border.
- **Showcase**: fixed a macro tile rendering its label twice ("32g Protein" under a "Protein" heading) → value only.
- **Site-wide type/spacing**: `text-wrap: balance` on headings, `pretty` on paragraphs; `scroll-padding-top` so in-page anchors clear the sticky navbar; added `--shadow-soft`.

### Animation
- Reused existing reveal/hover system; added `.lift` hover (respects `prefers-reduced-motion`). No new heavy motion; scroll showcase + mascot auto-play untouched.

### Files Changed
- `src/app/globals.css`, `src/components/home/hero.tsx`, `src/components/product/product-detail.tsx`, `src/components/shop/angle-showcase.tsx`, `src/components/locations/locations-client.tsx`, `src/app/reviews/page.tsx`, `src/app/about/page.tsx`.

### Functionality tested
- All routes 200 (home, shop, product, cart, checkout, b2b, locations, reviews, account, admin). Hero CTAs + product trust strip confirmed in rendered HTML. Cart/checkout/B2B/reviews/admin logic untouched.

### Commands Run
- `npx tsc --noEmit` · `npm run lint` · `npm run build` · curl smoke tests.

### Test/Build Status
- Typecheck ✓ · Lint ✓ (0/0) · Build ✓ (29 routes).

### Remaining recommendations
- Add real Coffee + Caramel product photos (currently SVG fallback).
- Optional: extend hover-lift to B2B cards + cart line items; thin brand trust strip between hero and featured.

---

## 2026-06-26 02:15 +03 — Codex

### Task summary
Full-site ecommerce polish/audit pass for TICK Protein: preserve the existing app, fix dead actions, harden localStorage-backed mock flows, keep B2C/B2B/account/admin/reviews/locations functional, and verify the premium `/shop` animation remains visible.

### Files changed
- `src/lib/site.ts` — removed dead `#` social URLs and added `emailHref`.
- `src/components/layout/footer.tsx` — social items without real URLs now render as non-clickable "coming soon" labels instead of dead links.
- `src/app/contact/page.tsx` — WhatsApp fallback now links to phone instead of being inert; added an email contact card; social placeholders no longer render as dead links.
- `src/app/b2b/page.tsx` — added working `Become a Partner`, `Request Bulk Supply`, and `Contact Sales` CTAs.
- `src/components/providers/store-provider.tsx` — switched order/review/inquiry mutations to functional persisted updates to avoid stale localStorage state during rapid actions.
- `src/lib/locations.ts` — rounded generated mock coordinates for deterministic SSR/client output.
- `src/components/locations/locations-client.tsx` — rounded map pin percentages for deterministic hydration.
- `src/app/layout.tsx` — added Next's `data-scroll-behavior="smooth"` marker for the global smooth-scroll setting.
- `PRODUCT_IMAGE_SOURCES.md` — added explicit product image paths and source status.
- `AI_CHANGELOG.md` — added this audit entry.

### Buttons/actions fixed
- Replaced dead social `href="#"` links with non-clickable coming-soon labels.
- Made WhatsApp fallback actionable by routing to the phone link until `NEXT_PUBLIC_WHATSAPP_NUMBER` exists.
- Added requested B2B CTAs that scroll to the inquiry form or call sales.

### B2C fixes
- Cart/order/review/inquiry persistence is now safer under repeated UI actions through functional localStorage updates.
- Product IDs, slugs, prices, macros, cart provider API, and checkout calculations were not changed.

### B2B fixes
- B2B page still hides public retail pricing.
- Inquiry form remains localStorage-backed and admin-visible.
- Added prominent partner/bulk/sales actions above the opportunity cards.

### Account/admin/review/location fixes
- Account, admin, reviews, and locations code paths were inspected and kept intact.
- Admin review/order/inquiry status controls continue to use the shared localStorage store.
- Locations directions remain real Google Maps direction URLs; geolocation has fallback messaging.
- Fixed deterministic rendering for locations map pins/direction URLs to avoid hydration mismatch noise.

### Animation/design changes
- No redesign from scratch.
- Existing `/shop` product angle and mascot animations remain mounted with scroll + automatic frame fallback.
- Contact and B2B pages now have clearer premium/actionable CTAs without adding new assets.

### Commands run
- `date '+%Y-%m-%d %H:%M %Z'`
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- Browser route checks on `http://localhost:3000`: `/`, `/shop`, `/shop/shake-strawberry-chia`, `/cart`, `/checkout`, `/account`, `/login`, `/register`, `/b2b`, `/locations`, `/reviews`, `/admin`, `/contact`

### Checks passed/failed
- Typecheck: passed.
- Lint: passed.
- Build: passed.
- Product detail add-to-cart: passed.
- Cart render after add-to-cart: passed.
- Checkout form/order confirmation: passed.
- B2B inquiry submit: passed.
- Review submit and admin approve: passed.
- Admin B2B inquiry visibility: passed.
- Shop search/filter: passed.
- Locations search and directions link: passed.
- Contact form submit: passed.
- Mobile menu: passed.
- One typecheck run failed while `next build` was running in parallel and rewriting `.next/types`; rerun by itself passed.

### Next steps
- Add real social profile URLs when available.
- Add real Coffee shake and Caramel pudding product photos.

---

## 2026-06-26 01:58 +03 — Codex

### Issue fixed
Made the intended `/shop` product showcase and mascot story plainly visible and reliably animated.

### Root cause
Claude's animation components existed, but the page composition and behavior still made the change easy to miss: the mascot story rendered after the product grid instead of immediately after the showcase, and the frame changes depended on Framer scroll progress through tall sections. On a normal page load the interaction could look static, especially before scrolling far enough.

### Files changed
- `src/app/shop/page.tsx` — reordered `/shop` to `PageHeader` → `AngleShowcase` → `MascotStory` → `ShopClient`.
- `src/components/shop/angle-showcase.tsx` — replaced Framer scroll-progress dependency with direct scroll/resize measurement, `IntersectionObserver`, RAF throttling, and in-view autoplay fallback.
- `src/components/shop/mascot-story.tsx` — same robust scroll + in-view autoplay pattern; changed the section to the requested red story panel and CTA copy.
- `AI_CHANGELOG.md` — added this entry.
- `PRODUCT_IMAGE_SOURCES.md` — documented exact frame paths used.

### Product animation changes
- `/shop` now shows a large **3D Product Showcase** section near the top.
- Uses the Strawberry & Chia angle PNGs from `/images/tick_product_angles/...`.
- Scroll progress maps to the 7 selected angle frames.
- While visible and idle, the can auto-rotates every ~1000ms so movement is obvious without perfect scroll detection.
- Macro badges show `32g Protein`, `300 Calories`, `28g Carbs`, `6g Fat`.
- Showcase `Add to cart` uses the existing cart provider and `View product` links to `/shop/shake-strawberry-chia`.

### Mascot animation changes
- Mascot story now appears before the product grid.
- Uses cropped PNG frames from `/images/tick_mascot_phone_frames_cropped/...`.
- Scroll progress maps through the 6 mascot frames.
- While visible and idle, mascot frames auto-cycle every ~1000ms.
- Copy and CTAs updated to `Order TICK from your phone`, `Choose your protein, add to cart, and checkout in seconds.`, `Shop Products`, and `Find TICK Near You`.

### Ecommerce verification
- Product IDs/slugs were not changed.
- Cart provider, product cards, cart page, checkout page, and delivery pricing logic were not rewritten.
- Showcase add-to-cart still calls `addItem(product, 1)` with `shake-strawberry-chia`.

### Commands run
- `date '+%Y-%m-%d %H:%M %Z'`
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- Browser checks on `http://localhost:3000`: `/`, `/shop`, `/cart`, `/checkout`, `/shop/shake-strawberry-chia`

### Checks passed/failed
- Typecheck: passed.
- Lint: passed.
- Build: passed.
- Browser route checks: passed.
- Product showcase add-to-cart: passed.
- Product card add-to-cart: passed.
- Cart quantity update: passed.
- Cart remove item: passed.
- Checkout route with cart item: passed.
- Delivery tiers: passed for 1 item, 8 items, and 11 items.
- Screenshot: first-viewport capture passed; scrolled screenshot capture returned a stale top-of-page frame in the browser runtime, so animation verification used DOM frame opacity/source changes.

---

## 2026-06-26 02:00 — Claude Code

### Issue fixed
"Nothing changed visually" on `/shop` — the scroll-driven product rotation and mascot animation weren't perceptible.

### Why the animation was not visible (root cause)
The components were correctly imported, rendered (confirmed in served HTML), used `"use client"`, and pointed at the correct local image paths — and a `next dev` server was already serving them. The real problem was that motion was **scroll-only**: frames advanced *only while actively scrolling* through a tall pinned section, which is easy to miss entirely. Combined with a likely **stale browser bundle** (no hard refresh), the page looked unchanged. There was **no overflow/sticky/z-index/opacity bug** and **no path mismatch** (paths verified against the filesystem: `/images/tick_product_angles/...`, `/images/tick_mascot_phone_frames_cropped/...`).

### Fix
- Added **auto-rotation**: both showcases now cycle frames on a timer (product every ~1.1s, mascot every ~1.0s) so motion is visible immediately without scrolling. Scroll still controls the angle while the user is actively scrolling (a 220ms "is-scrolling" guard hands control back to the timer when idle). Reduced-motion users get a static pose.
- Added visible **section labels**: red pills "3D Product Showcase" and "TICK Mascot Story", plus "Scroll product rotation" / "Auto-rotating — scroll to spin".
- Mascot section now shows the requested steps: "Order TICK from your phone → Choose your protein → Checkout in seconds".
- Set non-front frames to `loading="eager"` so the sequence is preloaded (no flicker on first cycle); added `min-h-[640px]` to the sticky stage.

### Files Changed
- `src/components/shop/angle-showcase.tsx` — auto-rotate + scroll, label, eager frames.
- `src/components/shop/mascot-story.tsx` — auto-play + scroll, label, step copy.

### Where it appears on /shop
`PageHeader` → **AngleShowcase** (3D rotation, immediately below the header) → `ShopClient` (product grid, `#shop-grid`) → **MascotStory** (red mascot section).

### How to test
Hard-refresh `/shop` (**Cmd/Ctrl+Shift+R** — important, to drop the stale bundle). The can visibly rotates on its own and while scrolling; the mascot panel cycles its 6 frames. Add to cart / cart / checkout unchanged.

### Commands Run
- `npx tsc --noEmit` · `npm run lint` · `npm run build` · curl checks against the running dev server (`/shop` now contains the new labels + auto-rotation copy).

### Test/Build Status
- Typecheck ✓ · Lint ✓ (0/0) · Build ✓ (29 routes). Ecommerce untouched.

---

## 2026-06-26 01:05 — Claude Code

### Task
Two combined pieces of work: (a) finish the interrupted catalog refactor — split products into per-flavor SKUs across Shakes / Puddings / World Cup Flavors and wire in the real product photos; (b) turn `/shop` into a premium animated product showcase (scroll-driven 3D-style rotation + mascot animation) inspired only by the *motion* of larevoltosa.es/productos (no design/text/asset copying), while keeping ecommerce fully working.

### Files Changed
- `src/lib/types.ts` — Product is now a single-flavor SKU (`category`, `shortName`, `flavor`, `flavorColor`, `image`, `imageAlt`, `worldCup`, `limited`); `CartItem` keyed by slug + `image`; `OrderLine.image`; added `Category` + `CATEGORIES`.
- `src/lib/products.ts` — rebuilt catalog: 3 shakes, 7 puddings, 2 World Cup editions, each with real image paths + helpers (`productsByCategory`, `relatedProducts`, `featuredProducts`, `heroProduct`).
- `src/lib/showcase.ts` — **new**; manifests for the angle-rotation frames (front→±45°) and mascot frames.
- `src/lib/orders.ts` — seed orders updated to the new slugs + images.
- `src/components/providers/cart-provider.tsx` — `addItem(product, qty)`; cart keyed by slug.
- `src/components/product/product-image.tsx` — **new**; real photo (blended) with branded SVG fallback.
- `src/components/product/product-card.tsx` — rebuilt: real image, add-to-cart microinteraction (“Added ✓”), View-details link, no per-card flavor selector.
- `src/components/product/product-detail.tsx` — real-image gallery (World Cup alt angle), single-flavor buy box.
- `src/components/shop/angle-showcase.tsx` — **new**; scroll-driven 3D-style can rotation + macro reveal + CTA.
- `src/components/shop/mascot-story.tsx` — **new**; scroll-driven mascot “order on your phone” story.
- `src/components/shop/shop-client.tsx` — animated category pills (All / Shakes / Puddings / World Cup Flavors), search, `#shop-grid` anchor, staggered grid.
- `src/app/shop/page.tsx` — composes PageHeader → AngleShowcase → ShopClient → MascotStory.
- `src/app/shop/[slug]/page.tsx` — related products by category, real images.
- `src/components/home/hero.tsx` — rebuilt as a full light hero using the real product photo (fixes empty-hero + the broken `flavors` reference).
- `src/components/home/featured.tsx` — uses `featuredProducts` (4), 4-up grid.
- `src/app/cart/page.tsx`, `src/components/account/order-card.tsx`, `src/app/admin/page.tsx`, `src/components/layout/footer.tsx` — updated for the new product/cart shape and slugs.
- Removed `src/components/product/flavor-selector.tsx` (no longer used).
- `next.config.ts` — Turbopack `root: process.cwd()` (fixes the earlier `__dirname` dev-server break).
- `PRODUCT_IMAGE_SOURCES.md` — **new**; documents every image and its assignment.

### Product Data Changes
- Puddings are now 7 separate products (Oreo, Mocha, Caramel, Lotus, Coconut, Chocolate, Strawberry), category **Puddings**, 25/40/22.4/475, 2.5 JOD.
- Shakes are 3 separate products (Strawberry & Chia, Hazelnut Chocolate, Coffee), category **Shakes**, 32/28/6/300, 2.5 JOD.
- World Cup Flavors category: 2 limited editions (Strawberry, Chocolate Hazelnut).

### Product Animation Changes
- Scroll-driven **2.5D rotation** of the Strawberry & Chia can on `/shop`: a tall section with a sticky stage; `useScroll` maps scroll progress → angle-frame index (front→±45°, 7 frames). Macro tiles animate in; reduced-motion shows the static front frame. The 60°/75° simulated frames are excluded as crude.
- Hero + other products use float/parallax (only one product has an angle pack — documented).

### Mascot Animation Changes
- Mascot “order on your phone” section: 6 frames advance as the section scrolls through view; sits on a brand-red panel so the artwork's native red background blends. Reduced-motion shows the rest pose. Does not overlap the CTA.

### Ecommerce Behavior Tested
- Build-generated all 12 product pages; `/shop` renders showcase + 12-product grid + mascot; cart/checkout/account/admin/b2b/locations/reviews all return 200. Cart keyed by slug, localStorage persistence and delivery pricing (1–7: 2.5+2 / 8–10: 2.5+free / 11+: 2.0+free) unchanged in `pricing.ts`. Add-to-cart wired from cards, detail, showcase, and re-order.

### Image Paths Used
- `public/images/products/*` (12 photos), `public/images/tick_product_angles/*` (7 of 11 frames), `public/images/tick_mascot_phone_frames_cropped/*` (6 frames). See `PRODUCT_IMAGE_SOURCES.md`.

### Assumptions / Missing Assets
- **Coffee shake** and **Caramel pudding** have no photo → branded SVG fallback (no broken images).
- Angle pack exists only for Strawberry & Chia → only that product rotates; others float.
- World Cup edition flavor names inferred from can color (pink = Strawberry, brown = Chocolate Hazelnut) — confirm final names.

### Commands Run
- `npx tsc --noEmit` · `npm run lint` · `npm run build` · `npx next start` + curl smoke tests (routes + image assets + image optimizer).

### Test/Build Status
- **Typecheck**: passed. **Lint**: passed (0 errors, 0 warnings). **Build**: passed — 29 routes, 12 product pages.
- Interactive scroll motion was validated structurally (assets resolve via the image optimizer, markup present); run `npm run dev` to view the live animation.

### Next Steps
- Add real Coffee and Caramel photos; replace the 60°/75° simulated angle frames with real side shots to widen the rotation.
- Optionally extend the rotation effect to a pudding once angle frames exist.
- Confirm World Cup edition flavor names.

---

## 2026-06-25 19:10 — Claude Code

### Task
Build the initial premium e-commerce website for TICK Protein from scratch: a full Next.js app with B2C shopping, B2B bulk inquiries, customer/admin accounts, private review moderation, Amman stockist locations, and a premium animated brand experience. Frontend-only mock data with a Supabase-ready architecture.

### Files Changed
**Tooling / config**
- `package.json` — added `framer-motion`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`; added `typecheck` script.
- `next.config.ts` — pinned Turbopack `root` to silence a stray-lockfile workspace-root warning.
- `src/app/globals.css` — replaced scaffold with the TICK design-token system (Tailwind v4 `@theme`).
- `src/app/layout.tsx` — fonts (Bricolage Grotesque / Hanken Grotesk / IBM Plex Mono), metadata, viewport, providers, navbar, footer, skip-link.
- `.env.example` — env placeholders (maps, WhatsApp, future Supabase).
- `.claude/launch.json` — local dev launch config (convenience).

**Data + logic (`src/lib/`)** — `types.ts`, `utils.ts`, `pricing.ts`, `site.ts`, `products.ts`, `locations.ts`, `reviews.ts`, `mock-users.ts`, `orders.ts`, `storage.ts`.

**State (`src/components/providers/`)** — `toast-provider`, `cart-provider`, `auth-provider`, `store-provider` (mock backend: orders/reviews/inquiries), `app-providers`.

**UI primitives (`src/components/ui/`)** — `button`, `card`, `badge`, `input`, `textarea`, `label`, `select`, `tabs`, `star-rating`, `reveal`.

**Brand + product (`src/components/brand`, `src/components/product`)** — `tick-logo`, `product-visual` (themed SVG can/cup), `macro-readout` (count-up), `product-card`, `product-detail`, `nutrition-facts`, `quantity-stepper`, `flavor-selector`, `delivery-meter`.

**Layout / sections** — `layout/navbar`, `layout/footer`, `layout/page-header`, `home/*` (hero, featured, highlights, delivery-explainer, reviews-preview, locations-teaser), `shop/shop-client`, `locations/locations-client`, `b2b/b2b-form`, `account/{status-badge,order-card,require-auth}`.

**Routes (`src/app/`)** — `/`, `/about`, `/shop`, `/shop/[slug]`, `/cart`, `/checkout`, `/login`, `/register`, `/account`, `/account/orders`, `/b2b`, `/locations`, `/reviews`, `/contact`, `/admin`, `not-found`.

**Docs** — `AI_CHANGELOG.md`, `BACKEND_PLAN.md`.

### Features Added/Changed
- **B2C store**: product grid with tabs + search, product detail pages, flavor + quantity selectors, add-to-cart with toasts.
- **Cart + checkout**: localStorage-persisted cart, live totals with the delivery-tier logic, checkout form, mock order creation with a unique `TICK-XXXXXX` code and confirmation state.
- **Accounts (mock auth)**: login/register (customer + business roles), customer dashboard (orders, total spent, most recent, re-order), full order history.
- **B2B**: dedicated wholesale page with partnership angles and an inquiry form. No public pricing. Business accounts see their inquiry statuses.
- **Locations**: filter (Gyms / Cafés & Markets / Supplement Stores) + search, map placeholder with pins, "Nearest to me" via geolocation (graceful fallback), per-store Google Maps directions.
- **Reviews**: public approved reviews + submission form with optional photo; submissions go to a private moderation queue.
- **Admin dashboard** (`/admin`): mock-admin gate, tabs for Overview, Orders (status updates), Customers, Inquiries (status updates), Reviews (approve/reject), Products, Locations.

### Design Notes
- Palette (6 tokens): carbon `#15120f`, graphite `#221e1b`, bone `#f5f2ec`, chalk `#fff`, **tick red `#e2231a`** (the one bold accent, from the logo), ember `#ff7a18` (used sparingly + in the red→ember gradient).
- Type: Bricolage Grotesque (display) / Hanken Grotesk (body) / IBM Plex Mono (macros & prices). Deliberately avoids the Inter/Poppins/Playfair defaults.
- Signature: the **TICK lozenge** + a "tick your goals" mechanic — macros count up, and a free-delivery progress meter fills as cans are added.
- Steered clear of the three common AI-design clichés (cream+serif+terracotta; black+acid-green; broadsheet hairlines).
- Accessibility floor: skip link, visible focus rings, `prefers-reduced-motion` honored, semantic labels, 44px touch targets, tabular figures for money.

### Backend / Data Changes
- No real backend. All dynamic data (cart, session, users, orders, reviews, inquiries) persists to `localStorage` via `src/lib/storage.ts`, seeded from `src/lib/*`. Architecture mirrors the planned Supabase schema (see `BACKEND_PLAN.md`).

### Assumptions (please confirm)
- **Delivery / unit pricing** — the brief's wording was interpreted as bands: **1–7 cans** = 2.50 JOD/can + 2 JOD delivery; **8–10 cans** = 2.50 JOD/can + free delivery; **11+ cans** = 2.00 JOD/can + free delivery. (So "more than 7" = 8+, and "more than 10" = 11+.) Note the intentional incentive: 11 cans (22.00) costs less than 10 (25.00). Logic lives in `src/lib/pricing.ts` — change the constants there if this is wrong.
- **Location coordinates are approximate placeholders** for Amman areas (`AREA_COORDS` in `src/lib/locations.ts`) and must be replaced with verified lat/lng. The map is a styled placeholder until `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is set.
- **Zink Market (Fuheis)** was listed under the "Gyms" heading in the brief and is categorized as a Gym accordingly.
- **Supplement Stores** has the filter/category wired but no data was provided, so it shows a "coming soon" empty state.
- **Product photography**: `ProductVisual` renders a branded SVG can/cup placeholder per flavor. Drop real photos into `/public/products` and swap the component when available.

### Commands Run
- `npx create-next-app@latest tick-protein --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack`
- `npm install framer-motion lucide-react class-variance-authority clsx tailwind-merge`
- `npm run lint` · `npx tsc --noEmit` · `npm run build`
- `npx next start` + curl smoke tests across all 17 routes.

### Test/Build Status
- **Lint**: passed (0 errors, 0 warnings).
- **Typecheck** (`tsc --noEmit`): passed.
- **Build** (`next build`): passed — 17 routes prerendered (15 static + `/shop/[slug]` SSG for both products).
- **SSR smoke test**: all routes return expected status codes (200; 404 for unknown); brand, product, macro, and pricing content present; B2B confirmed to expose no retail price; `/admin` correctly server-renders its pre-hydration gate.
- **Note**: automated browser screenshots could not be captured in this environment (the preview tool's managed server wouldn't bind); verification was done via build + server-side-render content checks. Run `npm run dev` and open http://localhost:3000 to view.

### Next Steps
- Confirm the delivery-pricing interpretation and the Zink Market categorization.
- Replace placeholder location coordinates with verified ones; add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` and swap the map placeholder for a real map.
- Add real product photography under `/public/products`.
- Implement the Supabase backend per `BACKEND_PLAN.md` (auth, orders, reviews moderation, inquiries, locations) and replace the localStorage mock layer.
- Wire a real payment flow (Zain Cash / COD confirmation) and transactional email/WhatsApp notifications.
