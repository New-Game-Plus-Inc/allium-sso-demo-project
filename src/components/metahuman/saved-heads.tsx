import type { Skull } from "@alliumcloud/avatar-sso-internal";
import { PencilRuler } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface SavedHeadsProps {
  skulls: Skull[];
  loading: boolean;
  disabled: boolean;
  onOpen: (skullId: string) => void;
}

export const SavedHeads = ({ skulls, loading, disabled, onOpen }: SavedHeadsProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="aspect-square rounded-lg" />
        ))}
      </div>
    );
  }

  if (skulls.length === 0) {
    return <p className="text-sm text-muted-foreground">No saved heads yet. Save one from a session to edit it later.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {skulls.map((skull) => (
        <button
          key={skull.id}
          type="button"
          disabled={disabled}
          onClick={() => onOpen(skull.id)}
          className="group overflow-hidden rounded-lg border text-left transition hover:border-primary/50 disabled:opacity-60"
        >
          <div className="relative aspect-square bg-muted">
            <img src={skull.previewUrl} alt="" className="size-full object-cover" />
            <span className="absolute inset-0 grid place-items-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <PencilRuler className="size-5" />
            </span>
          </div>
          <p className="truncate px-2 py-1.5 text-sm font-medium">{skull.name}</p>
        </button>
      ))}
    </div>
  );
};
