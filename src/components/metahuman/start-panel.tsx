import { useState } from "react";
import type { AssetGender } from "@alliumcloud/avatar-sso-internal";
import { Loader2, Sparkles } from "lucide-react";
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
          <CardDescription>
            Select 1 to {MAX_PHOTOS} clear photos of the same face. Optionally pick the photo to take the hair from.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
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
