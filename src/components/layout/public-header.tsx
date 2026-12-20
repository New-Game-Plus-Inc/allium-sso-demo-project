import { Pill } from "@/components/shared/pill";
import { Brand } from "./brand";

/** Header of the pages outside the signed-in app. */
export const PublicHeader = () => (
  <header className="flex flex-wrap items-center justify-between gap-2 border-b bg-card px-4 py-4 sm:px-8">
    <Brand />
    <Pill className="text-muted-foreground">Powered by the Allium SSO SDK</Pill>
  </header>
);
