import { Loader2 } from "lucide-react";

/** Inline loader for a page's code chunk, inside the app shell. */
export const PageLoader = () => (
  <div role="status" className="grid min-h-[50svh] place-items-center">
    <Loader2 className="size-7 animate-spin text-primary" aria-label="Loading page" />
  </div>
);
