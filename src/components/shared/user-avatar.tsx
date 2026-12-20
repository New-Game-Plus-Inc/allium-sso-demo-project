import type { Profile } from "@alliumcloud/avatar-sso-internal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getDisplayName, getInitials } from "@/lib/user";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  user: Profile;
  className?: string;
}

export const UserAvatar = ({ user, className }: UserAvatarProps) => (
  <Avatar className={cn("size-9", className)}>
    {user.photoURL && <AvatarImage src={user.photoURL} alt={getDisplayName(user)} className="object-cover" />}
    <AvatarFallback className="bg-foreground text-xs font-medium tracking-[0.2px] text-background">{getInitials(user)}</AvatarFallback>
  </Avatar>
);
