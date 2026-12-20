import { Link } from "react-router-dom";
import { useSdkTab, type SdkTab } from "@/hooks/use-sdk-tab";
import { cn } from "@/lib/utils";
import { paths } from "@/routes/paths";

const TABS: { value: SdkTab; label: string }[] = [
  { value: "playground", label: "GLB playground" },
  { value: "metahuman", label: "Image → MetaHuman" },
];

export const SdkTabs = () => {
  const active = useSdkTab();

  return (
    <nav aria-label="SDK workspace" className="flex items-center gap-1 rounded-full border bg-background p-1">
      {TABS.map(({ value, label }) => (
        <Link
          key={value}
          to={{ pathname: paths.metahumanSdk, search: `?tab=${value}` }}
          replace
          aria-current={active === value ? "page" : undefined}
          className={cn(
            "rounded-full px-4 py-1 text-[0.8125rem] leading-4.5 font-medium tracking-[0.1px] whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
            active === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};
