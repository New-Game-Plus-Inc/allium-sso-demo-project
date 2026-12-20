import { useRef } from "react";
import { CloudOff } from "lucide-react";
import { EditorStage } from "@/components/metahuman/editor-stage";
import { GlbPlayground } from "@/components/metahuman/glb-playground";
import { SessionPanel } from "@/components/metahuman/session-panel";
import { StartPanel } from "@/components/metahuman/start-panel";
import { Icon } from "@/components/shared/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { useMetaHumanSession } from "@/hooks/use-metahuman-session";
import { useSdkTab } from "@/hooks/use-sdk-tab";

/** The header's tabs pick what is shown. */
const MetaHumanSdkPage = () => (useSdkTab() === "metahuman" ? <MetaHumanCreator /> : <Playground />);

const Playground = () => (
  <div className="space-y-6">
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-foreground px-6 py-6 text-white shadow-xs sm:px-8">
      <div className="space-y-1">
        <p className="flex items-center gap-1 text-xs font-medium tracking-[0.6px] text-primary uppercase">
          <Icon name="auto_awesome" /> Avatar Lab
        </p>
        <h1 className="font-serif text-2xl tracking-[-0.25px]">Your face, in a 3D workspace.</h1>
        <p className="text-sm text-white/85">Render a saved GLB or create a new MetaHuman using the SDK.</p>
      </div>
      <span className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-medium tracking-[0.2px]">
        <Icon name="view_in_ar" className="text-primary" /> SDK-rendered WebGL preview
      </span>
    </section>

    <GlbPlayground />
  </div>
);

const MetaHumanCreator = () => {
  const mh = useMetaHumanSession();
  const editorRef = useRef<HTMLDivElement>(null);
  const live = mh.session && mh.state && mh.state.phase !== "ended" && mh.state.phase !== "failed";
  const building = mh.state?.phase === "building";

  return (
    <div className="space-y-6">
      {mh.available === null && <Skeleton className="h-[32rem] w-full rounded-xl" />}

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
