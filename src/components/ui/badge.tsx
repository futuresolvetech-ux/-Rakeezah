import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-zinc-950/10 bg-zinc-100 text-zinc-700 dark:border-white/[0.1] dark:bg-[#18181B] dark:text-[#94A3B8]",
        accent:
          "border-[#059669]/25 bg-[#10B981]/12 text-[#047857] dark:border-[#10B981]/30 dark:bg-[#10B981]/10 dark:text-[#10B981]",
        mono:
          "border-zinc-950/10 bg-zinc-100/80 font-mono text-[11px] tracking-tight text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#94A3B8]",
        light:
          "border-zinc-950/10 bg-zinc-100 text-zinc-700",
        lightAccent:
          "border-[#10B981]/30 bg-[#10B981]/10 text-[#047857]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
