import { cn } from "@/lib/utils";

interface FullPageLoaderProps {
  label?: string;
  /** Sit over the page (with a blurred backdrop) instead of replacing it. */
  overlay?: boolean;
}

export const FullPageLoader = ({ label = "Loading", overlay = false }: FullPageLoaderProps) => (
  <div
    role="status"
    aria-live="polite"
    className={cn(
      "fixed inset-0 z-50 grid place-items-center animate-in fade-in duration-300",
      overlay ? "bg-background/70 backdrop-blur-sm" : "bg-background",
    )}
  >
    <div className="flex flex-col items-center gap-5">
      <div className="relative size-14">
        <span className="absolute inset-0 rounded-full border-4 border-primary/15" />
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary" />
        <span className="absolute inset-3 animate-pulse rounded-full bg-primary/20" />
      </div>
      <p className="text-sm font-medium tracking-wide text-muted-foreground">{label}…</p>
    </div>
  </div>
);
