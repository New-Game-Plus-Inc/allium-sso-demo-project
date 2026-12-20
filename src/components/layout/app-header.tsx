import { Link, useLocation } from "react-router-dom";
import { paths } from "@/routes/paths";
import { Brand } from "./brand";
import { SdkTabs } from "./sdk-tabs";
import { UserMenu } from "./user-menu";

export const AppHeader = () => {
  const onSdkPage = useLocation().pathname === paths.metahumanSdk;

  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-y-3 border-b bg-card px-4 py-4 sm:px-8">
      <Link to={paths.home} className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Brand />
      </Link>
      {onSdkPage && (
        <div className="order-last flex w-full justify-center md:order-none md:w-auto">
          <SdkTabs />
        </div>
      )}
      <UserMenu />
    </header>
  );
};
