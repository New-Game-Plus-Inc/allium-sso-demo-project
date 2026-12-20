import type { ReactNode } from "react";
import alliumMark from "@/assets/allium-mark.svg";
import { PublicHeader } from "@/components/layout/public-header";

interface StatusPageProps {
  label: string;
  title: string;
  description: string;
  /** Extra information between the text and the actions. */
  detail?: ReactNode;
  /** Buttons, stacked. */
  actions: ReactNode;
}

/** Full-screen message card, in the style of the sign-in page. */
export const StatusPage = ({ label, title, description, detail, actions }: StatusPageProps) => (
  <div className="flex min-h-svh flex-col">
    <PublicHeader />
    <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8">
      <section className="w-full max-w-md space-y-6 rounded-xl border bg-card p-6 shadow-xs sm:p-12">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="mb-2 grid size-9.5 place-items-center rounded-sm bg-foreground">
            <img src={alliumMark} alt="" className="w-[1.457rem]" />
          </span>
          <p className="text-xs font-medium tracking-[0.6px] text-muted-foreground uppercase">{label}</p>
          <h1 className="font-serif text-[2.5rem] leading-12 font-bold tracking-[-0.5px] text-balance">{title}</h1>
          <p className="text-sm text-balance text-muted-foreground">{description}</p>
        </div>
        {detail}
        <div className="grid gap-2">{actions}</div>
      </section>
    </main>
  </div>
);
