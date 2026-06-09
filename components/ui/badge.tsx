import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold",
  {
    variants: {
      variant: {
        default: "border-primary/30 bg-primary/15 text-blue-100",
        green: "border-whatsapp/30 bg-whatsapp/15 text-emerald-100",
        violet: "border-violet/30 bg-violet/15 text-violet-100",
        amber: "border-amber/30 bg-amber/15 text-amber-100",
        rose: "border-rose/30 bg-rose/15 text-rose-100",
        slate: "border-white/10 bg-white/10 text-slate-200"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export type BadgeProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant, className }))} {...props} />;
}
