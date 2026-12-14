import { useState } from "react";
import type { AssetGender } from "@alliumcloud/avatar-sso-internal";
import { Camera, Check, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMetaHumanLibrary } from "@/hooks/use-metahuman-library";
import { GenderSelect } from "./gender-select";
import { PhotoPicker } from "./photo-picker";
import { SavedHeads } from "./saved-heads";

const MAX_PHOTOS = 5;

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

  const remove = (id: string) => {
    setSelected((prev) => prev.filter((x) => x !== id));
    if (hairId === id) setHairId(null);
    void library.deletePhoto(id);
  };

  const create = () =>
    gender && onCreate({ photos: selected, hair: hairId ?? undefined, name: name.trim() || undefined, gender });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>New head from photos</CardTitle>
          <CardDescription>Capture or upload these three photos before creating your head.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-xl border bg-muted/35 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium">
              <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary"><Camera className="size-4" /></span>
              Photo checklist
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {[
                ["1", "Face forward", "Look straight into the camera"],
                ["2", "Turn slightly left", "Keep your face fully visible"],
                ["3", "Turn slightly right", "Keep your face fully visible"],
              ].map(([number, title, hint]) => (
                <div key={number} className="flex gap-3 rounded-lg bg-background/70 p-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{number}</span>
                  <span>
                    <span className="block text-sm font-medium">{title}</span>
                    <span className="block text-xs text-muted-foreground">{hint}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><Check className="size-3.5 text-primary" /> Use even lighting, remove sunglasses, and keep the same expression.</p>
          </div>
          <PhotoPicker
            photos={library.photos}
            loading={library.loading}
            uploading={library.uploading}
            selected={selected}
            hairId={hairId}
            onToggle={toggle}
            onHair={setHairId}
            onUpload={library.uploadPhotos}
            onDelete={remove}
          />
          <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row">
            <Input
              placeholder="Name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="sm:max-w-xs"
            />
            <GenderSelect
              aria-label="Gender"
              className="sm:w-36"
              placeholder="Gender *"
              required
              value={gender}
              onChange={setGender}
            />
            <Button disabled={starting || selected.length === 0 || !gender} onClick={create} className="sm:ml-auto">
              {starting ? <Loader2 className="animate-spin" /> : <Sparkles />}
              Create from {selected.length || "no"} photo{selected.length === 1 ? "" : "s"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Or edit a saved head</CardTitle>
          <CardDescription>Open one of your saved MetaHuman heads in a new session.</CardDescription>
        </CardHeader>
        <CardContent>
          <SavedHeads skulls={library.skulls} loading={library.loading} disabled={starting} onOpen={onOpen}
            onGenderChange={library.updateSkullGender}
          />
        </CardContent>
      </Card>
    </div>
  );
};
