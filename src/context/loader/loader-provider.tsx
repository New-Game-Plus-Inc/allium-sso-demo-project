import { useState, type ReactNode } from "react";
import { FullPageLoader } from "@/components/shared/full-page-loader";
import { LoaderContext, type LoaderContextValue } from "./loader-context";

interface Task {
  id: number;
  label?: string;
}

let nextId = 0;

export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const run: LoaderContextValue["run"] = async (task, label) => {
    const id = nextId++;
    setTasks((prev) => [...prev, { id, label }]);
    try {
      return await task;
    } finally {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const current = tasks.at(-1);

  return (
    <LoaderContext value={{ run }}>
      {children}
      {current && <FullPageLoader overlay label={current.label} />}
    </LoaderContext>
  );
};
