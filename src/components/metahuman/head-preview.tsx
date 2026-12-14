import "@google/model-viewer";
import type { MetaHumanPreview } from "@alliumcloud/avatar-sso-internal";
import { Box, MousePointer2, Orbit } from "lucide-react";

export const HeadPreview = ({ preview }: { preview: MetaHumanPreview | null }) => (
  <div className="avatar-viewport relative aspect-square overflow-hidden rounded-xl border bg-[#0c1020] shadow-inner">
    <div className="avatar-viewport__grid" />
    <div className="absolute top-3 left-3 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/65 px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-white/80 backdrop-blur">
      <span className={preview ? "size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" : "size-1.5 rounded-full bg-white/35"} />
      {preview ? "GLB preview ready" : "3D preview standby"}
    </div>
    {preview ? (
      <model-viewer
        src={preview.model}
        poster={preview.image ?? undefined}
        camera-controls
        auto-rotate
        auto-rotate-delay="750"
        rotation-per-second="18deg"
        camera-orbit="0deg 75deg 105%"
        field-of-view="28deg"
        interaction-prompt="none"
        tone-mapping="commerce"
        shadow-intensity="1"
        className="relative z-[1] size-full"
      />
    ) : (
      <div className="relative z-[1] grid size-full place-items-center px-8 text-center text-sm text-white/60">
        <div className="space-y-3">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
            <Box className="size-5 text-white/70" />
          </span>
          <p>The generated head will appear in this WebGL viewport.</p>
        </div>
      </div>
    )}
    <div className="absolute right-3 bottom-3 z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/65 px-2.5 py-1.5 text-[11px] text-white/70 backdrop-blur">
      {preview ? <MousePointer2 className="size-3.5" /> : <Orbit className="size-3.5" />}
      {preview ? "Drag to inspect" : "Awaiting model"}
    </div>
  </div>
);
