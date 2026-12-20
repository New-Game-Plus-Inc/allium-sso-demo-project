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
      <div className="grid max-h-96 grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="aspect-square rounded-lg" />
        ))}
      </div>
    );
  }

  if (skulls.length === 0) return null;

  return (
    <div className="grid max-h-96 grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3">
      {skulls.map((skull) => (
        <div key={skull.id} className="overflow-hidden rounded-lg border transition hover:border-primary-border">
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
              className="h-7 w-full pr-7 pl-2 text-xs"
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
