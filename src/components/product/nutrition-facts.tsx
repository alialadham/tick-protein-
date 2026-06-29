import type { Macros } from "@/lib/types";

const ROWS: { key: keyof Macros; label: string; unit: string }[] = [
  { key: "protein", label: "Protein", unit: "g" },
  { key: "carbs", label: "Carbohydrates", unit: "g" },
  { key: "fat", label: "Fat", unit: "g" },
];

/** Spec-sheet nutrition panel — honest, data-first, mono numerals. */
export function NutritionFacts({ macros }: { macros: Macros }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-chalk">
      <div className="flex items-baseline justify-between border-b border-line bg-black px-5 py-4">
        <span className="eyebrow text-muted">Per serving</span>
        <span className="tnum text-2xl font-bold">
          {macros.calories} <span className="text-sm font-medium text-muted">kcal</span>
        </span>
      </div>
      <dl className="divide-y divide-line">
        {ROWS.map((row) => (
          <div key={row.key} className="flex items-center justify-between px-5 py-3.5">
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="tnum text-base font-semibold text-bone">
              {macros[row.key]}
              {row.unit}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
