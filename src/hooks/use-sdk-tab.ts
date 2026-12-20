import { useSearchParams } from "react-router-dom";

export type SdkTab = "playground" | "metahuman";

/** The SDK page's open tab. It lives in the URL because the header switches it. */
export const useSdkTab = (): SdkTab => {
  const [params] = useSearchParams();
  return params.get("tab") === "metahuman" ? "metahuman" : "playground";
};
