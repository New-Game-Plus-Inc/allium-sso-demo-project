import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Rounded status label with the brand dot. */
export const Pill = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 rounded-full border bg-background px-4 py-1 text-xs font-medium tracking-[0.2px] whitespace-nowrap",
      className,
    )}
  >
    <span className="size-2 rounded-full bg-primary" />
    {children}
  </span>
);
