import type { UserPhoto } from "@alliumcloud/avatar-sso-internal";
import { Check, Scissors, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface PhotoPickerProps {
  photos: UserPhoto[];
  loading: boolean;
  selected: string[];
  hairId: string | null;
  onToggle: (id: string) => void;
  onHair: (id: string) => void;
  onDelete: (id: string) => void;
}

/** The photos already uploaded: pick which ones to use, and which one the hair comes from. */
export const PhotoPicker = ({
  photos,
  loading,
  selected,
  hairId,
  onToggle,
  onHair,
  onDelete,
}: PhotoPickerProps) => {
  if (!loading && photos.length === 0) return null;

  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
      {loading &&
        Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="aspect-square rounded-lg" />)}

      {photos.map((photo) => {
        const isSelected = selected.includes(photo.id);
        const isHair = hairId === photo.id;
        return (
          <div
            key={photo.id}
            className={cn(
              "group relative aspect-square overflow-hidden rounded-lg ring-offset-2 ring-offset-background transition",
              isSelected && "ring-2 ring-primary",
            )}
          >
            <button
              type="button"
              onClick={() => onToggle(photo.id)}
              aria-pressed={isSelected}
              aria-label={isSelected ? "Deselect photo" : "Select photo"}
              className="block size-full"
            >
              <img src={photo.url} alt="" className="size-full object-cover" />
            </button>

            {isSelected && (
              <span className="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-3.5" />
              </span>
            )}

            <Button
              size="icon"
              variant="secondary"
              className="absolute top-1.5 right-1.5 size-7 opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Delete photo"
              onClick={() => onDelete(photo.id)}
            >
              <Trash2 className="size-3.5" />
            </Button>

            {isSelected && (
              <button
                type="button"
                onClick={() => onHair(photo.id)}
                className={cn(
                  "absolute inset-x-1.5 bottom-1.5 flex items-center justify-center gap-1 rounded-md py-1 text-xs font-medium backdrop-blur transition-colors",
                  isHair ? "bg-primary text-primary-foreground" : "bg-black/50 text-white hover:bg-black/70",
                )}
              >
                <Scissors className="size-3" /> {isHair ? "Hair from here" : "Use hair"}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
