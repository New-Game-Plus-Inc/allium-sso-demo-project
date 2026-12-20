import { useState } from "react";
import type { AssetGender } from "@alliumcloud/avatar-sso-internal";
import { Loader2 } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { Pill } from "@/components/shared/pill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMetaHumanLibrary } from "@/hooks/use-metahuman-library";
import { AngleSlots } from "./angle-slots";
import { GenderSelect } from "./gender-select";
import { PhotoDropzone } from "./photo-dropzone";
import { PhotoPicker } from "./photo-picker";
import { SavedHeads } from "./saved-heads";

const MAX_PHOTOS = 5;
const SUGGESTED_PHOTOS = 3;

const CHECKLIST = [
  { title: "Face forward", hint: "Look straight into the camera" },
  { title: "Turn slightly left", hint: "Keep your face fully visible" },
  { title: "Turn slightly right", hint: "Keep your face fully visible" },
];

interface StartPanelProps {
  starting: boolean;
  onCreate: (options: { photos: string[]; hair?: string; name?: string; gender: AssetGender }) => void;
  onOpen: (skullId: string) => void;
}

/** Pick 1-5 photos for a new head, or reopen a saved one. */
export const StartPanel = ({ starting, onCreate, onOpen }: StartPanelProps) => {
  const library = useMetaHumanLibrary();
  const [selected, setSelected] = useState<string[]>([]);
  const [hairId, setHairId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [gender, setGender] = useState<AssetGender | null>(null);

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((x) => x !== id));
      if (hairId === id) setHairId(null);
    } else if (selected.length < MAX_PHOTOS) {
      setSelected([...selected, id]);
    }
  };

  /** New photos are picked right away, so they land in the angle slots. */
  const upload = async (files: File[]) => {
    const ids = await library.uploadPhotos(files);
    setSelected((prev) => [...prev, ...ids].slice(0, MAX_PHOTOS));
  };

  const remove = (id: string) => {
    setSelected((prev) => prev.filter((x) => x !== id));
    if (hairId === id) setHairId(null);
    void library.deletePhoto(id);
  };

  const create = () =>
    gender && onCreate({ photos: selected, hair: hairId ?? undefined, name: name.trim() || undefined, gender });

  const selectedPhotos = selected.flatMap((id) => library.photos.find((photo) => photo.id === id) ?? []);
  const noSavedHeads = !library.loading && library.skulls.length === 0;

  return (
    <div className="grid gap-6 lg:min-h-workspace lg:grid-cols-12">
      <section className="flex flex-col justify-between gap-8 rounded-xl border bg-card p-4 shadow-xs sm:p-8 lg:col-span-5">
        <div className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.6px] text-muted-foreground uppercase">
              Avatar Lab · MetaHuman
            </p>
            <h1 className="font-serif text-[2.5rem] leading-12 font-bold tracking-[-0.5px]">
              New head
              <br />
              from photos.
            </h1>
            <p className="max-w-90 text-sm text-muted-foreground">
              Capture or upload these three photos before creating your head.
            </p>
          </div>

          <div className="space-y-4 rounded-xl border bg-background p-4">
            <p className="flex items-center gap-2 text-xs leading-4.5 font-medium tracking-[0.1px]">
              <Icon name="photo_camera" className="text-muted-foreground" /> Photo checklist
            </p>
            <ol className="space-y-2">
              {CHECKLIST.map(({ title, hint }, i) => (
                <li key={title} className="flex items-center gap-4 rounded-lg border bg-card p-4">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{title}</span>
                    <span className="block text-xs text-muted-foreground">{hint}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="flex gap-1 text-xs text-muted-foreground">
              <Icon name="check" /> Use even lighting, remove sunglasses, and keep the same expression.
            </p>
          </div>
        </div>

        <div className="space-y-4 border-t pt-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold tracking-[-0.1px]">Or edit a saved head</h2>
            <p className="text-xs text-muted-foreground">
              Open one of your saved MetaHuman heads in a new session.
              {noSavedHeads && " No saved heads yet. Save one from a session to edit it later."}
            </p>
          </div>
          <SavedHeads
            skulls={library.skulls}
            loading={library.loading}
            disabled={starting}
            onOpen={onOpen}
            onGenderChange={library.updateSkullGender}
          />
        </div>
      </section>

      <section className="flex flex-col justify-between gap-6 rounded-xl border bg-card p-4 shadow-xs sm:p-8 lg:col-span-7">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Pill>SDK-rendered WebGL preview</Pill>
            <p className="text-xs font-medium tracking-[0.2px] text-muted-foreground">
              {selected.length > SUGGESTED_PHOTOS
                ? `${selected.length} photos added`
                : `${selected.length} of ${SUGGESTED_PHOTOS} photos added`}
            </p>
          </div>
          <PhotoDropzone uploading={library.uploading} onUpload={upload} />
          <AngleSlots photos={selectedPhotos} />
          <PhotoPicker
            photos={library.photos}
            loading={library.loading}
            selected={selected}
            hairId={hairId}
            onToggle={toggle}
            onHair={setHairId}
            onDelete={remove}
          />
        </div>

        <div className="flex flex-col gap-4 border-t pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row">
            <Input
              aria-label="Name (optional)"
              placeholder="Name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-9.5 sm:w-52"
            />
            <GenderSelect
              aria-label="Gender"
              className="h-9.5 sm:w-40"
              placeholder="Gender *"
              required
              value={gender}
              onChange={setGender}
            />
          </div>
          <Button
            size="lg"
            className="rounded-md shadow-none"
            disabled={starting || selected.length === 0 || !gender}
            onClick={create}
          >
            {starting ? <Loader2 className="animate-spin" /> : <Icon name="auto_awesome" />}
            Create from {selected.length || "no"} photo{selected.length === 1 ? "" : "s"}
          </Button>
        </div>
      </section>
    </div>
  );
};
