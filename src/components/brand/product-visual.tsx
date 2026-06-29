import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Branded product visual — a themed SVG can (shake) or cup (pudding) tinted to
 * the selected flavor. This is an intentional placeholder for real product
 * photography; drop photos into public/images/products and wire them in
 * src/lib/products.ts when available.
 */
export function ProductVisual({
  product,
  flavorColor,
  flavorName,
  className,
}: {
  product: Product;
  flavorColor: string;
  flavorName: string;
  className?: string;
}) {
  const uid = `${product.id}-${flavorColor.replace("#", "")}`;
  const isCup = product.category === "Puddings";

  return (
    <svg
      viewBox="0 0 300 440"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label={`${product.name}, ${flavorName} flavor`}
    >
      <defs>
        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={flavorColor} />
          <stop offset="100%" stopColor="#15120f" />
        </linearGradient>
        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="22%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="32%" r="60%">
          <stop offset="0%" stopColor={flavorColor} stopOpacity="0.55" />
          <stop offset="100%" stopColor={flavorColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ambient glow */}
      <ellipse cx="150" cy="150" rx="150" ry="160" fill={`url(#glow-${uid})`} />

      {isCup ? (
        // Pudding cup — tapered tub + lid
        <>
          <path
            d="M86 150 L214 150 L198 396 Q196 410 182 410 L118 410 Q104 410 102 396 Z"
            fill={`url(#body-${uid})`}
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="1.5"
          />
          <rect x="78" y="132" width="144" height="26" rx="13" fill="#efe9dd" />
          <rect x="78" y="132" width="144" height="26" rx="13" fill="rgba(0,0,0,0.05)" />
          <path d="M92 150 L214 150 L210 210 L96 210 Z" fill="rgba(255,255,255,0.06)" />
        </>
      ) : (
        // Shake can — tall rounded cylinder + lid
        <>
          <rect x="84" y="44" width="132" height="362" rx="30" fill={`url(#body-${uid})`} stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
          <ellipse cx="150" cy="48" rx="66" ry="14" fill="#d9d2c4" />
          <ellipse cx="150" cy="44" rx="66" ry="12" fill="#efe9dd" />
        </>
      )}

      {/* sheen */}
      <rect
        x={isCup ? 96 : 92}
        y={isCup ? 156 : 56}
        width="46"
        height={isCup ? 240 : 338}
        rx="20"
        fill={`url(#sheen-${uid})`}
      />

      {/* TICK lozenge */}
      <g transform={`translate(150 ${isCup ? 196 : 120})`}>
        <g transform="skewX(-8)">
          <rect x="-46" y="-17" width="92" height="34" rx="9" fill="#e2231a" />
          <text x="0" y="6" textAnchor="middle" fontFamily="var(--ff-display), sans-serif" fontWeight="800" fontSize="23" fill="#ffffff" letterSpacing="-0.5">
            TICK
          </text>
        </g>
      </g>

      {/* protein headline */}
      <text x="150" y={isCup ? 268 : 210} textAnchor="middle" fontFamily="var(--ff-display), sans-serif" fontWeight="800" fontSize="52" fill="#ffffff">
        {product.macros.protein}g
      </text>
      <text x="150" y={isCup ? 292 : 234} textAnchor="middle" fontFamily="var(--ff-mono), monospace" fontSize="13" letterSpacing="4" fill="rgba(255,255,255,0.82)">
        PROTEIN
      </text>

      {/* flavor name */}
      <text x="150" y={isCup ? 340 : 320} textAnchor="middle" fontFamily="var(--ff-sans), sans-serif" fontWeight="600" fontSize="14" fill="rgba(255,255,255,0.92)">
        {flavorName.length > 22 ? flavorName.slice(0, 21) + "…" : flavorName}
      </text>
      <text x="150" y={isCup ? 360 : 348} textAnchor="middle" fontFamily="var(--ff-mono), monospace" fontSize="8.5" letterSpacing="2" fill="rgba(255,255,255,0.5)">
        ON GOLD STANDARD WHEY
      </text>
    </svg>
  );
}
