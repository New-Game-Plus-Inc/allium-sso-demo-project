import type { AssetGender, Skull } from "@alliumcloud/avatar-sso-internal";
import { PencilRuler } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { GenderSelect } from "./gender-select";

interface SavedHeadsProps {
  skulls: Skull[];
  loading: boolean;
  disabled: boolean;
  onOpen: (skullId: string) => void;
  onGenderChange: (skullId: string, gender: AssetGender) => void;
}

export const SavedHeads = ({ skulls, loading, disabled, onOpen, onGenderChange }: SavedHeadsProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-8">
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
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-8">
      {skulls.map((skull) => (
        <div key={skull.id} className="overflow-hidden rounded-lg border transition hover:border-primary/50">
          <button
            type="button"
            disabled={disabled}
            onClick={() => onOpen(skull.id)}
            className="group block w-full text-left disabled:opacity-60"
          >
            <div className="relative aspect-square bg-muted">
              <img src={skull.previewUrl} alt="" className="size-full object-cover" />
              <span className="absolute inset-0 grid place-items-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <PencilRuler className="size-5" />
              </span>
            </div>
            <p className="truncate px-2 py-1.5 text-sm font-medium">{skull.name}</p>
          </button>
          <div className="px-2 pb-2">
            <GenderSelect
              aria-label={`Gender of ${skull.name}`}
              className="h-7 w-full px-2 text-xs"
              value={skull.gender}
              onChange={(g) => g !== skull.gender && onGenderChange(skull.id, g)}
              disabled={disabled}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
