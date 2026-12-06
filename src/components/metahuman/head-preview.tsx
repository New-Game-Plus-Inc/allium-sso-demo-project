import "@google/model-viewer";
import type { MetaHumanPreview } from "@alliumcloud/avatar-sso-internal";
import { Box } from "lucide-react";

export const HeadPreview = ({ preview }: { preview: MetaHumanPreview | null }) => (
  <div className="relative aspect-square overflow-hidden rounded-xl border bg-gradient-to-b from-muted to-background">
    {preview ? (
      <model-viewer
        src={preview.model}
        poster={preview.image ?? undefined}
        camera-controls
        auto-rotate
        shadow-intensity="1"
        className="size-full"
      />
    ) : (
      <div className="grid size-full place-items-center text-center text-sm text-muted-foreground">
        <div className="space-y-2">
          <Box className="mx-auto size-8 opacity-50" />
          <p>The 3D head shows here once it is ready.</p>
        </div>
      </div>
    )}
  </div>
);
