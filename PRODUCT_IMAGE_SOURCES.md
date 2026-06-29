# Product Image Sources

All images are local under `public/images` — uploaded by the client. No internet images are used.

## Product photos — `public/images/products/`
Original JPGs remain untouched. The website renders local transparent PNG cutouts from `public/images/products/cutouts/` so product photos sit on dark premium stages without white boxes.

| Product / flavor | Rendered image path | Original source image | Source | Used for |
| --- | --- | --- | --- | --- |
| Protein Shake — Strawberry & Chia Seeds | `/images/products/cutouts/shake-strawberry-chia.png` | `/images/products/shake-strawberry-chia.jpg` | Local/client-provided | Card + detail |
| Protein Shake — Hazelnut Chocolate | `/images/products/cutouts/shake-hazelnut-chocolate.png` | `/images/products/shake-hazelnut-chocolate.jpg` | Local/client-provided | Card + detail |
| Protein Pudding — Oreo | `/images/products/cutouts/pudding-oreo.png` | `/images/products/pudding-oreo.jpg` | Local/client-provided | Card + detail |
| Protein Pudding — Mocha | `/images/products/cutouts/pudding-mocha.png` | `/images/products/pudding-mocha.jpg` | Local/client-provided | Card + detail |
| Protein Pudding — Lotus | `/images/products/cutouts/pudding-lotus.png` | `/images/products/pudding-lotus.jpg` | Local/client-provided | Card + detail |
| Protein Pudding — Coconut | `/images/products/cutouts/pudding-coconut.png` | `/images/products/pudding-coconut.jpg` | Local/client-provided | Card + detail |
| Protein Pudding — Chocolate | `/images/products/cutouts/pudding-chocolate.png` | `/images/products/pudding-chocolate.jpg` | Local/client-provided | Card + detail |
| Protein Pudding — Strawberry | `/images/products/cutouts/pudding-strawberry.png` | `/images/products/pudding-strawberry.jpg` | Local/client-provided | Card + detail |
| World Cup 2026 — Strawberry Edition | `/images/products/cutouts/worldcup-strawberry.png` | `/images/products/worldcup-strawberry.jpg` | Local/client-provided | Card + detail (main) |
| World Cup 2026 — Strawberry Edition | `/images/products/cutouts/worldcup-strawberry-front.png` | `/images/products/worldcup-strawberry-front.jpg` | Local/client-provided | Detail gallery (alt angle) |
| World Cup 2026 — Chocolate Hazelnut Edition | `/images/products/cutouts/worldcup-chocolate.png` | `/images/products/worldcup-chocolate.jpg` | Local/client-provided | Card + detail (main) |
| World Cup 2026 — Chocolate Hazelnut Edition | `/images/products/cutouts/worldcup-chocolate-front.png` | `/images/products/worldcup-chocolate-front.jpg` | Local/client-provided | Detail gallery (alt angle) |

Product photos are displayed as transparent local cutouts on dark product stages (see `src/components/product/product-image.tsx` and `src/lib/products.ts`).

## 3D rotation pack — `public/images/tick_product_angles/`
Generated from the **Strawberry & Chia** front photo (2.5D simulation — see the pack's own README). These assets remain in the project but are **not currently rendered on the visible site**; the scroll-driven `/shop` rotation section was removed in the 2026-06-27 Codex premium-minimal redesign pass.

Angle pack product: **Protein Shake — Strawberry with Chia Seeds** (`shake-strawberry-chia`).

Preserved frame URLs:
- `/images/tick_product_angles/08_front_left_45/08_front_left_45.png`
- `/images/tick_product_angles/07_front_left_30/07_front_left_30.png`
- `/images/tick_product_angles/06_front_left_15/06_front_left_15.png`
- `/images/tick_product_angles/00_front/00_front.png`
- `/images/tick_product_angles/01_front_right_15/01_front_right_15.png`
- `/images/tick_product_angles/02_front_right_30/02_front_right_30.png`
- `/images/tick_product_angles/03_front_right_45/03_front_right_45.png`

| Frame | Current status |
| --- | --- |
| `00_front` | Available; not currently rendered |
| `01_front_right_15`, `02_front_right_30`, `03_front_right_45` | Available; not currently rendered |
| `06_front_left_15`, `07_front_left_30`, `08_front_left_45` | Available; not currently rendered |
| `04_front_right_60_simulated`, `05_side_right_75_simulated` | ❌ excluded — crude horizontal squish of the front, unconvincing |
| `09_front_left_60_simulated`, `10_side_left_75_simulated` | ❌ excluded — same reason |
| `*_preview.jpg` | ❌ unused (the transparent PNGs are used instead) |

> Note: the angle pack is preserved for future use, but the awkward scroll-down rotation showcase is disabled/removed from `/shop`.

## Mascot frames — `public/images/tick_mascot_phone_frames_cropped/`
A 6-frame "order on your phone" sequence (white line-art mascot on brand-red). These assets remain available, but the mascot scroll story is **not currently rendered** after the 2026-06-27 Codex premium-minimal redesign pass.

Preserved frame URLs:
- `/images/tick_mascot_phone_frames_cropped/frame_01_hands_over_head/frame_01_hands_over_head.png`
- `/images/tick_mascot_phone_frames_cropped/frame_02_phone_appears/frame_02_phone_appears.png`
- `/images/tick_mascot_phone_frames_cropped/frame_03_phone_up/frame_03_phone_up.png`
- `/images/tick_mascot_phone_frames_cropped/frame_04_phone_near_body/frame_04_phone_near_body.png`
- `/images/tick_mascot_phone_frames_cropped/frame_05_showing_phone/frame_05_showing_phone.png`
- `/images/tick_mascot_phone_frames_cropped/frame_06_phone_to_customer/frame_06_phone_to_customer.png`

| Frame | Current status |
| --- | --- |
| `frame_01_hands_over_head` … `frame_06_phone_to_customer` (PNG) | Available; not currently rendered |
| `frame_05_showing_phone` | Available; not currently rendered |
| `*_preview.jpg` | ❌ unused (PNGs used) |

## Brand assets — `public/images/brand/`
| File | Notes |
| --- | --- |
| `tick-logo.jpg` | Available; nav/footer currently use the crisp CSS lozenge logo. |
| `menu-en.jpg`, `menu-ar.jpg` | Official menu sheets — available for marketing sections, not yet placed. |

## Missing product images — temporary placeholder

Products without a real image render a dark placeholder with this exact text:

`Product image needed from the TICK owner`

| Product | Status |
| --- | --- |
| Protein Shake — Coffee | **No photo provided** → renders the temporary dark placeholder. Add `public/images/products/shake-coffee.jpg`, generate a cutout in `public/images/products/cutouts/`, and set `image` in `src/lib/products.ts`. |
| Protein Pudding — Caramel | **No photo provided** (only a small menu icon) → renders the temporary dark placeholder. Add `public/images/products/pudding-caramel.jpg`, generate a cutout in `public/images/products/cutouts/`, and set `image` in `src/lib/products.ts`. |
