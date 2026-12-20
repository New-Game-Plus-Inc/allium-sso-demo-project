import { useState, type DragEvent } from "react";
import { Loader2 } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

interface PhotoDropzoneProps {
  uploading: boolean;
  onUpload: (files: File[]) => void;
}

/** Drop photos on it, or click anywhere to browse. */
export const PhotoDropzone = ({ uploading, onUpload }: PhotoDropzoneProps) => {
  const [dragging, setDragging] = useState(false);

  const upload = (files: FileList | null) => {
    const photos = Array.from(files ?? []).filter((file) => ACCEPTED.includes(file.type));
    if (photos.length && !uploading) onUpload(photos);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    upload(e.dataTransfer.files);
  };

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "relative flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-input bg-background p-8 text-center transition-colors has-focus-visible:border-ring",
        dragging && "border-primary-border bg-accent",
        uploading ? "cursor-progress" : "cursor-pointer hover:border-primary-border",
      )}
    >
      <input
        type="file"
        accept={ACCEPTED.join(",")}
        multiple
        disabled={uploading}
        className="sr-only"
        onChange={(e) => {
          upload(e.target.files);
          e.target.value = "";
        }}
      />
      <span className="grid size-12 place-items-center rounded-full border bg-card shadow-xs">
        {uploading ? <Loader2 className="size-6 animate-spin" /> : <Icon name="add_a_photo" className="size-6" />}
      </span>
      <span className="space-y-1">
        <span className="block text-base font-semibold tracking-[-0.1px]">
          {uploading ? "Uploading your photos…" : "Drop three face photos here, or browse"}
        </span>
        <span className="block text-xs text-muted-foreground">
          PNG or JPG · Front, slight left, and slight right angles
        </span>
      </span>
      <span className="flex h-7 items-center gap-1 rounded-lg border border-input bg-card px-4 text-sm font-medium tracking-[0.1px] shadow-xs">
        <Icon name="upload_file" /> Select photos
      </span>
    </label>
  );
};
