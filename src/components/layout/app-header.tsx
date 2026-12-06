import { ScanFace } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { paths } from "@/routes/paths";
import { NAV_ITEMS } from "./nav-items";
import { UserMenu } from "./user-menu";

export const AppHeader = () => (
  <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
    <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-8 px-4 sm:px-6">
      <Link to={paths.home} className="flex items-center gap-2 font-semibold">
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
          <ScanFace className="size-4" />
        </span>
        SSO Demo
      </Link>

      <nav className="hidden flex-1 items-center gap-1 md:flex">
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto">
        <UserMenu />
      </div>
    </div>
  </header>
);
