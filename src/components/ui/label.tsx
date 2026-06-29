import * as React from "react";
import { cn } from "@/lib/utils";

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({ className, children, required, ...props }: LabelProps) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-medium text-bone", className)}
      {...props}
    >
      {children}
      {required && <span className="ml-0.5 text-tick" aria-hidden>*</span>}
    </label>
  );
}
