import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-lg border border-zinc-950/12 bg-white px-3.5 py-3 text-base sm:text-sm text-[#09090B] placeholder:text-zinc-400 dark:border-white/[0.1] dark:bg-[#0B0B0E]/90 dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] transition-colors focus-visible:outline-none focus-visible:border-[#10B981]/70 focus-visible:ring-2 focus-visible:ring-[#10B981]/15 disabled:cursor-not-allowed disabled:opacity-50 resize-y",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
