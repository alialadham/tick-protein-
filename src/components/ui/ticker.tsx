import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// The brand name IS a ticker — a kinetic marquee of flavors, macros and the
// slogan, separated by the red tick glyph. Pure CSS marquee (see globals),
// paused on hover, frozen for reduced motion. Decorative → aria-hidden.
const ITEMS = [
  "TICK YOUR FITNESS GOALS",
  "32g PROTEIN",
  "STRAWBERRY & CHIA",
  "HAZELNUT CHOCOLATE",
  "FREE DELIVERY OVER 8",
  "LOTUS PUDDING",
  "OREO",
  "MOCHA",
  "MADE IN AMMAN",
  "25g PROTEIN PUDDING",
  "CARAMEL",
  "WORLD CUP 2026",
];

function Row({ glyphClass }: { glyphClass: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 font-display text-sm font-extrabold uppercase tracking-[0.04em]">{t}</span>
          <Check className={cn("size-4", glyphClass)} strokeWidth={3} aria-hidden />
        </span>
      ))}
    </div>
  );
}

export function Ticker({ tone = "dark" }: { tone?: "dark" | "red" }) {
  const onRed = tone === "red";
  return (
    <div
      className={cn(
        "ticker-track overflow-hidden border-y",
        onRed ? "border-white/15 bg-tick text-white" : "border-graphite-2 bg-carbon text-bone"
      )}
      aria-hidden
    >
      <div className="animate-ticker flex w-max py-3.5">
        <Row glyphClass={onRed ? "text-white" : "text-tick"} />
        <Row glyphClass={onRed ? "text-white" : "text-tick"} />
      </div>
    </div>
  );
}
