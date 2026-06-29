import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-md border border-line-strong bg-chalk px-4 text-[15px] text-bone shadow-sm outline-none transition-colors placeholder:text-muted/70 focus-visible:border-tick focus-visible:ring-2 focus-visible:ring-tick/25 disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
