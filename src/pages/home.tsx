import { useState } from "react";
import { Link } from "react-router-dom";
import metahumanPreview from "@/assets/metahuman-preview.jpg";
import { Icon, type IconName } from "@/components/shared/icon";
import { Pill } from "@/components/shared/pill";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth/use-auth";
import { cn } from "@/lib/utils";
import { paths } from "@/routes/paths";

interface Option {
  to: string;
  title: string;
  description: string;
  summary: string;
  tag: string;
  icon: IconName;
}

const OPTIONS: Option[] = [
  {
    to: paths.metahumanSdk,
    title: "Image → MetaHuman · SDK",
    description:
      "Build the flow yourself with the SDK's MetaHuman APIs: upload photos, follow generation, preview, save and open the editor.",
    summary: "Upload photos, follow generation, preview, save and open the editor with full API control.",
    tag: "Full control",
    icon: "code",
  },
  {
    to: paths.metahumanIframe,
    title: "Image → MetaHuman · Iframe",
    description:
      "Drop in the hosted experience with one call. The SDK mounts the iframe and signs the user in for you.",
    summary: "Drop in the hosted experience with one call and automatic SSO sign-in.",
    tag: "Fastest to ship",
    icon: "web_asset",
  },
];

const HomePage = () => {
  const { user } = useAuth();
  const [selected, setSelected] = useState(OPTIONS[0]);

  return (
    <div className="grid gap-6 lg:min-h-workspace lg:grid-cols-12">
      <section className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs lg:col-span-7">
        <div className="relative min-h-105 flex-1 bg-muted">
          <img src={metahumanPreview} alt="" className="absolute inset-0 size-full object-cover" />
          <Pill className="absolute top-4 left-4 bg-card/95 shadow-xs">{selected.tag}</Pill>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 border-t p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl tracking-[-0.25px]">{selected.title}</h2>
            <p className="text-sm text-muted-foreground">{selected.description}</p>
          </div>
          <Button asChild size="lg" className="gap-1">
            <Link to={selected.to}>
              Open <Icon name="arrow_forward" />
            </Link>
          </Button>
        </div>
      </section>

      <aside className="flex flex-col justify-between gap-8 rounded-xl border bg-card p-6 shadow-xs lg:col-span-5">
        <div className="space-y-6">
          <div className="space-y-1 border-b pb-4">
            <h1 className="font-serif text-[2.5rem] leading-12 font-bold tracking-[-0.5px] wrap-break-word">
              Hi, {user?.firstName || "there"}
            </h1>
            <p className="text-sm text-muted-foreground">Pick how you want to turn a photo into a MetaHuman.</p>
          </div>

          <div className="space-y-4">
            {OPTIONS.map((option) => {
              const active = option === selected;
              return (
                <button
                  key={option.to}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(option)}
                  className={cn(
                    "block w-full space-y-2 rounded-xl border p-4 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "border-primary-border bg-accent" : "bg-background hover:border-input",
                  )}
                >
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-lg border bg-card",
                          active && "border-primary-border",
                        )}
                      >
                        <Icon name={option.icon} />
                      </span>
                      <span className="font-serif text-base font-bold tracking-[-0.1px]">{option.title}</span>
                    </span>
                    <span className="rounded-full border bg-card px-2 py-1 text-xs font-medium tracking-[0.2px] whitespace-nowrap text-muted-foreground">
                      {option.tag}
                    </span>
                  </span>
                  <span className="block text-xs text-muted-foreground">{option.summary}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t pt-4 text-xs text-muted-foreground">
          <span>Powered by the Allium SSO SDK</span>
          <span>{OPTIONS.length} integration modes</span>
        </div>
      </aside>
    </div>
  );
};

export default HomePage;
