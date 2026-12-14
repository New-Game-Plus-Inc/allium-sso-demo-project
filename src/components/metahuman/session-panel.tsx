import type { MetaHumanPreview, MetaHumanState } from "@alliumcloud/avatar-sso-internal";
import { Loader2, PencilRuler, Power, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MetaHumanAction } from "@/hooks/use-metahuman-session";
import { HeadPreview } from "./head-preview";
import { PhaseProgress } from "./phase-progress";

interface SessionPanelProps {
  sessionId: string;
  state: MetaHumanState;
  preview: MetaHumanPreview | null;
  editorOpen: boolean;
  pending: MetaHumanAction | null;
  onEdit: () => void;
  onCloseEditor: () => void;
  onEnd: () => void;
}

const ActionIcon = ({ busy, Icon }: { busy: boolean; Icon: typeof Power }) =>
  busy ? <Loader2 className="animate-spin" /> : <Icon />;

export const SessionPanel = ({
  sessionId,
  state,
  preview,
  editorOpen,
  pending,
  onEdit,
  onCloseEditor,
  onEnd,
}: SessionPanelProps) => {
  const { phase } = state;
  const headReady = phase === "ready" || phase === "building" || phase === "editing";
  const over = phase === "ended" || phase === "failed";
  const busy = pending !== null;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Session</CardTitle>
          <CardDescription className="font-mono text-xs">{sessionId}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <PhaseProgress state={state} />

          <div className="space-y-3 border-t pt-6">
            <div className="flex flex-wrap gap-2">
              {editorOpen ? (
                <Button variant="outline" disabled={busy} onClick={onCloseEditor}>
                  <ActionIcon busy={pending === "close"} Icon={Unplug} /> Close editor
                </Button>
              ) : (
                <Button disabled={busy || !headReady} onClick={onEdit}>
                  <ActionIcon busy={pending === "edit"} Icon={PencilRuler} />
                  {state.error ? "Retry editor" : "Open MetaHuman editor"}
                </Button>
              )}
              <Button variant="destructive" className="ml-auto" disabled={busy || over} onClick={onEnd}>
                <ActionIcon busy={pending === "end"} Icon={Power} /> End session
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Saves are automatic: the editor's Save &amp; Publish, and whatever is left when the session ends. Ending frees the GPU.
            </p>
          </div>
        </CardContent>
      </Card>

      <HeadPreview preview={preview} />
    </div>
  );
};
