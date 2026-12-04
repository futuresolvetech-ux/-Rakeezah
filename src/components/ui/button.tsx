import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#09090B] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[#10B981] text-[#052E16] font-semibold hover:bg-[#059669] hover:text-white shadow-[0_1px_0_0_rgba(255,255,255,0.2)_inset]",
        secondary:
          "bg-white/90 text-[#09090B] border border-zinc-950/12 hover:border-[#059669]/40 hover:bg-zinc-50 dark:bg-[#141418]/85 dark:text-[#F8FAFC] dark:border-white/[0.1] dark:hover:border-[#10B981]/35 dark:hover:bg-[#1C1C22] backdrop-blur-md",
        ghost:
          "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-950/[0.05] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-white/[0.05]",
        outlineLight:
          "bg-white text-[#09090B] border border-zinc-950/12 hover:border-zinc-950/25 hover:bg-zinc-50",
        darkSolid:
          "bg-[#09090B] text-[#F8FAFC] hover:bg-zinc-800 border border-zinc-900",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-6 text-[15px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
