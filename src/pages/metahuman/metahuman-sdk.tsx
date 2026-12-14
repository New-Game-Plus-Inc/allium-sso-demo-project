import { useRef } from "react";
import { Box, CloudOff, Orbit, ScanFace, Sparkles } from "lucide-react";
import { EditorStage } from "@/components/metahuman/editor-stage";
import { GlbPlayground } from "@/components/metahuman/glb-playground";
import { SessionPanel } from "@/components/metahuman/session-panel";
import { StartPanel } from "@/components/metahuman/start-panel";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMetaHumanSession } from "@/hooks/use-metahuman-session";

const MetaHumanSdkPage = () => {
  return (
    <div className="avatar-lab space-y-6">
      <section className="avatar-lab__hero overflow-hidden rounded-2xl border px-5 py-6 sm:px-8 sm:py-8">
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground"><Sparkles className="size-3.5" /></span>
              Avatar Lab
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your face, in a 3D workspace.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">Render a saved GLB or create a new MetaHuman using the SDK.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border bg-background/70 px-3 py-2 text-xs font-medium shadow-sm backdrop-blur"><Orbit className="size-4 text-primary" /> SDK-rendered WebGL preview</div>
        </div>
        <div className="avatar-lab__orb avatar-lab__orb--one" />
        <div className="avatar-lab__orb avatar-lab__orb--two" />
      </section>

      <Tabs defaultValue="playground">
        <TabsList className="h-11 rounded-xl p-1">
          <TabsTrigger value="playground" className="rounded-lg px-4"><Box /> GLB playground</TabsTrigger>
          <TabsTrigger value="metahuman" className="rounded-lg px-4"><ScanFace /> Image → MetaHuman</TabsTrigger>
        </TabsList>
        <TabsContent value="playground" className="mt-5"><GlbPlayground /></TabsContent>
        <TabsContent value="metahuman" className="mt-5"><MetaHumanCreator /></TabsContent>
      </Tabs>
    </div>
  );
};

const MetaHumanCreator = () => {
  const mh = useMetaHumanSession();
  const editorRef = useRef<HTMLDivElement>(null);
  const live = mh.session && mh.state && mh.state.phase !== "ended" && mh.state.phase !== "failed";
  const building = mh.state?.phase === "building";

  return (
    <div className="space-y-6">
      {mh.available === null && <Skeleton className="h-[32rem] w-full rounded-2xl" />}

      {mh.available === false && (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed p-12 text-center">
          <CloudOff className="size-8 text-muted-foreground" />
          <p className="font-medium">MetaHuman is not enabled</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Content Delivery is not turned on for this SDK key&apos;s project.
          </p>
        </div>
      )}

      {mh.available && mh.session && mh.state && (
        <section className="avatar-lab__workspace rounded-2xl border p-3 shadow-sm sm:p-4">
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
        </section>
      )}

      {mh.available && !live && (
        <StartPanel starting={mh.pending === "start"} onCreate={mh.create} onOpen={mh.open} />
      )}

      <EditorStage ref={editorRef} visible={!!mh.editor || building} building={building} />
    </div>
  );
};

export default MetaHumanSdkPage;
