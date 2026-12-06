import { ScanFace } from "lucide-react";
import { Link } from "react-router-dom";
import { paths } from "@/routes/paths";
import { UserMenu } from "./user-menu";

export const AppHeader = () => (
  <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
    <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
      <Link to={paths.home} className="flex items-center gap-2 font-semibold">
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
          <ScanFace className="size-4" />
        </span>
        SSO Demo
      </Link>
      <UserMenu />
    </div>
  </header>
);
