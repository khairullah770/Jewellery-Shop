import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-gold/20 bg-gold-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep",
        className,
      )}
      {...props}
    />
  );
}
