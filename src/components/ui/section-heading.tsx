import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared editorial section header — eyebrow + red rule + balanced title. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
}) {
  const onDark = tone === "dark";
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow inline-flex items-center gap-2.5", onDark ? "text-ember" : "text-tick")}>
          <span className="h-px w-7 bg-current opacity-70" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 className={cn("h-section mt-4", onDark ? "text-bone" : "text-carbon")}>{title}</h2>
      {description && (
        <p className={cn("mt-4 text-lg leading-relaxed", align === "center" && "mx-auto", onDark ? "text-muted-dark" : "text-muted")}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
