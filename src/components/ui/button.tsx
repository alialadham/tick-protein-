import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-extrabold tracking-wide transition-[transform,background-color,color,border-color,box-shadow,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-tick text-white ring-1 ring-inset ring-white/15 hover:bg-tick-dark hover:-translate-y-0.5 shadow-[0_14px_32px_-14px_rgba(226,35,26,0.8)]",
        dark: "bg-black text-bone ring-1 ring-inset ring-white/10 hover:bg-graphite hover:-translate-y-0.5",
        outline:
          "border border-white/20 text-bone hover:border-tick hover:bg-tick hover:text-white",
        ghost: "text-bone hover:bg-white/[0.06]",
        ember: "bg-ember text-carbon hover:brightness-95",
        light: "bg-bone text-carbon hover:bg-white",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-9 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type, ...props }, ref) => (
    <button
      ref={ref}
      type={type ?? "button"}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";
