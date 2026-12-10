import type { AssetGender } from "@alliumcloud/avatar-sso-internal";
import { useRef } from "react";
import { CloudOff } from "lucide-react";
import { toast } from "sonner";
import { EditorStage } from "@/components/metahuman/editor-stage";
import { SessionPanel } from "@/components/metahuman/session-panel";
import { StartPanel } from "@/components/metahuman/start-panel";
import { Skeleton } from "@/components/ui/skeleton";
import { useMetaHumanSession } from "@/hooks/use-metahuman-session";

const MetaHumanSdkPage = () => {
  const mh = useMetaHumanSession();
  const editorRef = useRef<HTMLDivElement>(null);
  const live = mh.session && mh.state && mh.state.phase !== "ended" && mh.state.phase !== "failed";
  const building = mh.state?.phase === "building";

  const save = async (opts: { name?: string; gender: AssetGender }) => {
    const saved = await mh.save(opts);
    if (saved) toast.success(`Saved “${saved.name}”`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Image → MetaHuman · SDK</h1>
        <p className="text-muted-foreground">Built on the SDK&apos;s MetaHuman APIs: photos to a head you can save and edit.</p>
      </div>

      {mh.available === null && <Skeleton className="h-72 w-full rounded-xl" />}

      {mh.available === false && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-12 text-center">
          <CloudOff className="size-8 text-muted-foreground" />
          <p className="font-medium">MetaHuman is not enabled</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Content Delivery is not turned on for this SDK key&apos;s project.
          </p>
        </div>
      )}

      {mh.available && mh.session && mh.state && (
        <SessionPanel
          sessionId={mh.session.id}
          state={mh.state}
          preview={mh.preview}
          editorOpen={!!mh.editor}
          pending={mh.pending}
          onSave={save}
          onEdit={() => editorRef.current && mh.edit(editorRef.current)}
          onCloseEditor={mh.closeEditor}
          onEnd={mh.end}
        />
      )}

      {mh.available && !live && (
        <StartPanel starting={mh.pending === "start"} onCreate={mh.create} onOpen={mh.open} />
      )}

      <EditorStage ref={editorRef} visible={!!mh.editor || building} building={building} />
    </div>
  );
};

export default MetaHumanSdkPage;
