import { createContext } from "react";

export interface LoaderContextValue {
  /** Shows the full-page loader until the task settles, then returns its result. */
  run: <T>(task: Promise<T>, label?: string) => Promise<T>;
}

export const LoaderContext = createContext<LoaderContextValue | null>(null);
