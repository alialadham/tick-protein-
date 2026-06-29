import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-28 w-full rounded-md border border-line-strong bg-chalk px-4 py-3 text-[15px] leading-relaxed text-bone shadow-sm outline-none transition-colors placeholder:text-muted/70 focus-visible:border-tick focus-visible:ring-2 focus-visible:ring-tick/25 disabled:cursor-not-allowed disabled:opacity-60",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
