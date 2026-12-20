import type { UserPhoto } from "@alliumcloud/avatar-sso-internal";
import { Icon, type IconName } from "@/components/shared/icon";

const ANGLES: { label: string; icon: IconName }[] = [
  { label: "Front angle", icon: "face" },
  { label: "Left angle", icon: "arrow_back" },
  { label: "Right angle", icon: "arrow_forward" },
];

/** Fills in the order the photos were picked; the API does not know which angle a photo is. */
export const AngleSlots = ({ photos }: { photos: UserPhoto[] }) => (
  <ul className="grid gap-4 sm:grid-cols-3">
    {ANGLES.map(({ label, icon }, i) => (
      <li key={label} className="flex min-w-0 items-center gap-4 rounded-lg border bg-background p-4">
        <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg border bg-card text-muted-foreground">
          {photos[i] ? <img src={photos[i].url} alt="" className="size-full object-cover" /> : <Icon name={icon} />}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm leading-4.5 font-medium tracking-[0.1px]">{label}</span>
          <span className="block text-xs text-muted-foreground">{photos[i] ? "Added" : "Waiting"}</span>
        </span>
      </li>
    ))}
  </ul>
);
