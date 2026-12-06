import { ScanFace, ShieldCheck, Sparkles } from "lucide-react";

const FEATURES = [
  { Icon: ShieldCheck, text: "One account for every app, with passwordless sign-in" },
  { Icon: ScanFace, text: "Turn a photo into a MetaHuman head" },
  { Icon: Sparkles, text: "Edit it live in the streamed MetaHuman editor" },
];

export const BrandPanel = () => (
  <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
    <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-white/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-black/20 blur-3xl" />

    <div className="relative flex items-center gap-2 text-lg font-semibold">
      <span className="grid size-9 place-items-center rounded-lg bg-white/15">
        <ScanFace className="size-5" />
      </span>
      SSO Demo
    </div>

    <div className="relative space-y-8">
      <h2 className="max-w-md text-4xl leading-tight font-semibold tracking-tight">
        Your identity and your avatar, everywhere.
      </h2>
      <ul className="space-y-4">
        {FEATURES.map(({ Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-primary-foreground/85">
            <Icon className="size-5 shrink-0" />
            {text}
          </li>
        ))}
      </ul>
    </div>

    <p className="relative text-sm text-primary-foreground/60">Powered by the Allium SSO SDK</p>
  </aside>
);
