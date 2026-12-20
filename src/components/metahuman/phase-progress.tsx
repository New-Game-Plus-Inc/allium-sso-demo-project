import type { MetaHumanPhase, MetaHumanState } from "@alliumcloud/avatar-sso-internal";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const STEPS: { phase: MetaHumanPhase; label: string }[] = [
  { phase: "queued", label: "Queued" },
  { phase: "generating", label: "Generating" },
  { phase: "ready", label: "Head ready" },
  { phase: "building", label: "Loading editor" },
  { phase: "editing", label: "Editing" },
];

const ORDER = STEPS.map((s) => s.phase);

export const PhaseProgress = ({ state }: { state: MetaHumanState }) => {
  const failed = state.phase === "failed";
  const ended = state.phase === "ended";
  const index = ORDER.indexOf(state.phase);
  const percent = index < 0 ? 100 : ((index + 1) / STEPS.length) * 100;
  const working = state.phase === "queued" || state.phase === "generating" || state.phase === "building";

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {failed ? (
          <AlertCircle className="size-5 text-destructive" />
        ) : working ? (
          <Loader2 className="size-5 animate-spin text-primary" />
        ) : (
          <CheckCircle2 className="size-5 text-primary" />
        )}
        <div className="min-w-0">
          <p className="font-medium">{state.label}</p>
          {state.error && (
            <p className="text-sm text-destructive">{state.error.message ?? state.error.reason}</p>
          )}
        </div>
      </div>

      <Progress value={percent} className={cn(failed && "[&>div]:bg-destructive")} />

      {!failed && !ended && (
        <ol className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {STEPS.map(({ phase, label }, i) => (
            <li
              key={phase}
              className={cn(
                i < index && "text-muted-foreground",
                i === index && "font-semibold text-foreground",
                i > index && "text-muted-foreground/50",
              )}
            >
              {label}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};
