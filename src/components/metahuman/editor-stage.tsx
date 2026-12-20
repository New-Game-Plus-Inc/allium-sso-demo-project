import type { Ref } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorStageProps {
  ref: Ref<HTMLDivElement>;
  visible: boolean;
  building: boolean;
}

/** Always mounted: session.edit() streams the editor into this element. Hidden, it also cancels the page's 24px gap. */
export const EditorStage = ({ ref, visible, building }: EditorStageProps) => (
  <div
    className={cn(
      "relative overflow-hidden rounded-2xl bg-[#090b12] transition-all",
      visible ? "aspect-video w-full border border-slate-800 shadow-2xl" : "-mt-6 h-0",
    )}
  >
    <div className="absolute top-0 right-0 left-0 z-10 flex h-10 items-center justify-between border-b border-white/10 bg-slate-950/80 px-4 text-[11px] font-medium tracking-wide text-white/65 backdrop-blur">
      <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-emerald-400" /> LIVE EDITOR</span>
      <span>MetaHuman Stream</span>
    </div>
    <div ref={ref} className="absolute inset-0" />
    {building && (
      <div className="absolute inset-0 z-20 grid place-items-center bg-[#090b12] text-center text-sm text-white/80">
        <div className="space-y-3">
          <Loader2 className="mx-auto size-8 animate-spin" />
          <p>Preparing your streamed MetaHuman editor. This usually takes around 2–3 minutes.</p>
        </div>
      </div>
    )}
  </div>
);
