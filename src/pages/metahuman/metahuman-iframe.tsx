import type { FlameMetaHumanStatus } from "@alliumcloud/avatar-sso-internal";
import { AlertCircle, Loader2, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAvatarPicker } from "@/hooks/use-avatar-picker";
import { cn } from "@/lib/utils";

const JOB_LABEL: Record<FlameMetaHumanStatus, string> = {
  queued: "Waiting for a GPU",
  running: "Session running",
  ready: "Head ready",
  ended: "Session ended",
  failed: "Session failed",
};

const MetaHumanIframePage = () => {
  const { containerRef, status, error, jobStatus, retry } = useAvatarPicker();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl tracking-[-0.25px]">Image → MetaHuman · Iframe</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            The hosted experience, mounted with one SDK call and signed in as you.
          </p>
        </div>
        {jobStatus && (
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium",
              jobStatus === "failed" ? "bg-destructive/10 text-destructive" : "bg-accent text-accent-foreground",
            )}
          >
            {JOB_LABEL[jobStatus]}
          </span>
        )}
      </div>

      <div className="relative h-[calc(100svh-20.375rem)] min-h-140 overflow-hidden bg-[#e0e3e7]">
        <div ref={containerRef} className="size-full" />

        {status === "mounting" && (
          <div className="absolute inset-0 grid place-items-center bg-[#e0e3e7] text-sm text-muted-foreground">
            <div className="space-y-3 text-center">
              <Loader2 className="mx-auto size-8 animate-spin text-primary" />
              <p>Loading the MetaHuman studio…</p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="absolute inset-0 grid place-items-center bg-[#e0e3e7] p-6">
            <div className="max-w-sm space-y-4 text-center">
              <AlertCircle className="mx-auto size-8 text-destructive" />
              <p className="font-medium">The studio could not be loaded</p>
              <p className="text-sm text-muted-foreground">{error}</p>
              <Button onClick={retry}>
                <RotateCw /> Try again
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetaHumanIframePage;
