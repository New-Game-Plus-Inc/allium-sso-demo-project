import type { Ref } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorStageProps {
  ref: Ref<HTMLDivElement>;
  visible: boolean;
  building: boolean;
}

/** Always mounted: session.edit() streams the editor into this element. */
export const EditorStage = ({ ref, visible, building }: EditorStageProps) => (
  <div
    className={cn(
      "relative overflow-hidden rounded-xl bg-black transition-all",
      visible ? "aspect-video w-full border" : "h-0",
    )}
  >
    <div ref={ref} className="absolute inset-0" />
    {building && (
      <div className="absolute inset-0 grid place-items-center text-center text-sm text-white/80">
        <div className="space-y-3">
          <Loader2 className="mx-auto size-8 animate-spin" />
          <p>Starting the MetaHuman editor. This takes about 3–4 minutes.</p>
        </div>
      </div>
    )}
  </div>
);
