import { cn } from "@/lib/utils";

/** Material Symbols Outlined, one file per icon used. */
const files = import.meta.glob<string>("../../assets/icons/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

export type IconName =
  | "add_a_photo"
  | "arrow_back"
  | "arrow_forward"
  | "auto_awesome"
  | "check"
  | "code"
  | "face"
  | "key"
  | "link"
  | "photo_camera"
  | "refresh"
  | "upload_file"
  | "verified_user"
  | "view_in_ar"
  | "web_asset";

interface IconProps {
  name: IconName;
  className?: string;
}

/** Decorative icon in the current text colour; 16px unless `className` sets a size. */
export const Icon = ({ name, className }: IconProps) => (
  <span
    aria-hidden
    className={cn("inline-block size-4 shrink-0 bg-current", className)}
    style={{ mask: `url("${files[`../../assets/icons/${name}.svg`]}") center / contain no-repeat` }}
  />
);
