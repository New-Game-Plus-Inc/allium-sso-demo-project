import { useRef, type ChangeEvent } from "react";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserAvatar } from "@/components/shared/user-avatar";
import { useAuth } from "@/context/auth/use-auth";
import { useLoader } from "@/context/loader/use-loader";
import { toastError } from "@/lib/errors";
import { getDisplayName } from "@/lib/user";

const MAX_SIZE_MB = 5;
const ACCEPTED = "image/png,image/jpeg,image/webp";

export const AvatarCard = () => {
  const { user, updateAvatar } = useAuth();
  const { run } = useLoader();
  const inputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      toast.error(`Pick an image under ${MAX_SIZE_MB} MB.`);
      return;
    }
    try {
      await run(updateAvatar(file), "Uploading photo");
      toast.success("Profile photo updated");
    } catch (error) {
      toastError(error);
    }
  };

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 text-center">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group relative rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Change profile photo"
        >
          <UserAvatar user={user} className="size-28 [&_[data-slot=avatar-fallback]]:text-3xl" />
          <span className="absolute inset-0 grid place-items-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100">
            <Camera className="size-6" />
          </span>
        </button>
        <div className="min-w-0">
          <p className="truncate font-semibold">{getDisplayName(user)}</p>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
          <Camera /> Change photo
        </Button>
        <p className="text-xs text-muted-foreground">PNG, JPG or WebP, up to {MAX_SIZE_MB} MB.</p>
        <input ref={inputRef} type="file" accept={ACCEPTED} hidden onChange={handleFile} />
      </CardContent>
    </Card>
  );
};
