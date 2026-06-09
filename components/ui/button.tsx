import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white shadow-glow hover:bg-primary-dark",
        secondary:
          "border border-white/10 bg-white/10 text-white hover:bg-white/15",
        outline:
          "border border-white/15 bg-transparent text-white hover:bg-white/10",
        ghost:
          "text-slate-200 hover:bg-white/10 hover:text-white",
        whatsapp:
          "bg-whatsapp text-slate-950 shadow-[0_0_32px_rgba(34,197,94,0.24)] hover:bg-emerald-400",
        danger:
          "bg-rose/15 text-rose-100 hover:bg-rose/25"
      },
      size: {
        default: "h-10",
        sm: "h-9 px-3",
        lg: "h-12 px-5 text-base",
        icon: "h-10 w-10 p-0"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);

Button.displayName = "Button";
