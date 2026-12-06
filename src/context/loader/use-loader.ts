import { use } from "react";
import { LoaderContext } from "./loader-context";

export const useLoader = () => {
  const ctx = use(LoaderContext);
  if (!ctx) throw new Error("useLoader must be used inside <LoaderProvider>");
  return ctx;
};
