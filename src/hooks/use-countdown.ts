import { useEffect, useState } from "react";

/** Seconds left until zero; restart() starts it again from `seconds`. */
export const useCountdown = (seconds: number) => {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);

  return { left, done: left <= 0, restart: () => setLeft(seconds) };
};
