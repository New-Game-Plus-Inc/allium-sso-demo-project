import { LogOut, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/components/shared/user-avatar";
import { useAuth } from "@/context/auth/use-auth";
import { useLoader } from "@/context/loader/use-loader";
import { toastError } from "@/lib/errors";
import { getDisplayName } from "@/lib/user";
import { paths } from "@/routes/paths";
import { NAV_ITEMS } from "./nav-items";

export const UserMenu = () => {
  const { user, signOut } = useAuth();
  const { run } = useLoader();

  if (!user) return null;

  const handleSignOut = () => run(signOut(), "Signing out").catch(toastError);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="rounded-full ring-offset-background transition-shadow outline-none hover:ring-2 hover:ring-primary/30 focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Open account menu"
      >
        <UserAvatar user={user} />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="flex items-center gap-3 py-2 font-normal">
          <UserAvatar user={user} className="size-10" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{getDisplayName(user)}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {NAV_ITEMS.map(({ to, label, Icon }) => (
          <DropdownMenuItem key={to} asChild className="md:hidden">
            <Link to={to}>
              <Icon /> {label}
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="md:hidden" />

        <DropdownMenuItem asChild>
          <Link to={paths.profile}>
            <UserRound /> Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" onSelect={handleSignOut}>
          <LogOut /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
