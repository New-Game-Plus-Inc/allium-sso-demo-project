import { useEffect, useRef, useState } from "react";
import type { FlameMetaHumanStatus } from "@alliumcloud/avatar-sso-internal";
import sso from "@/config/sso.config";
import { getErrorMessage } from "@/lib/errors";

export type PickerStatus = "mounting" | "ready" | "error";

/**
 * Mounts the SDK's hosted avatar picker (iframe) into the returned ref,
 * already signed in, and removes it when the component unmounts.
 */
export const useAvatarPicker = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<PickerStatus>("mounting");
  const [error, setError] = useState<string | null>(null);
  const [jobStatus, setJobStatus] = useState<FlameMetaHumanStatus | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let destroy: (() => void) | null = null;
    let cancelled = false;

    sso
      .mountAvatarPicker(container)
      .then((picker) => {
        if (cancelled) return picker.destroy();
        destroy = picker.destroy;
        picker.iframe.className = "size-full border-0";
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(getErrorMessage(err));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [attempt]);

  // The iframe's MetaHuman session is reported through the SDK's events.
  useEffect(() => {
    const unsubscribe = sso.onEvents((action) => {
      if (action.type === "flame-metahuman.update") setJobStatus(action.payload?.status ?? null);
    });
    return () => void unsubscribe();
  }, []);

  const retry = () => {
    setError(null);
    setStatus("mounting");
    setAttempt((n) => n + 1);
  };

  return { containerRef, status, error, jobStatus, retry };
};
