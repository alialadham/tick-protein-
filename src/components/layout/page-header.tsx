import type { ReactNode } from "react";
import { Watermark } from "@/components/brand/watermark";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-carbon">
      <Watermark className="pointer-events-none absolute -right-6 -top-8 text-[10rem] text-white/[0.035] sm:text-[15rem]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(226,35,26,0.16),transparent_28rem)]" />
      <div className="shell relative py-16 sm:py-24">
        {eyebrow && (
          <p className="eyebrow inline-flex items-center gap-2.5 text-tick">
            <span className="h-px w-7 bg-current opacity-70" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h1 className="display-1 mt-4 max-w-3xl text-bone">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>}
        {children}
      </div>
    </section>
  );
}
