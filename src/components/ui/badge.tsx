import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full text-xs font-medium leading-none",
  {
    variants: {
      variant: {
        solid: "bg-black text-bone px-3 py-1.5",
        red: "bg-tick/15 text-tick px-3 py-1.5",
        outline: "border border-line-strong text-muted px-3 py-1.5",
        mono: "border border-line-strong text-bone px-2.5 py-1 font-mono tracking-wide uppercase text-[0.65rem]",
        ember: "bg-ember/15 text-ember px-3 py-1.5",
      },
    },
    defaultVariants: { variant: "outline" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
