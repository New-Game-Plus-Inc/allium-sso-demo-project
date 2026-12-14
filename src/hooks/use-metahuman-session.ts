import { useEffect, useRef, useState } from "react";
import type {
  MetaHumanCreateOptions,
  MetaHumanEditorHandle,
  MetaHumanPreview,
  MetaHumanSession,
  MetaHumanState,
} from "@alliumcloud/avatar-sso-internal";
import { toast } from "sonner";
import sso from "@/config/sso.config";
import { toastError } from "@/lib/errors";

export type MetaHumanAction = "start" | "edit" | "close" | "end";

const headVersion = (state: MetaHumanState) =>
  state.job.files.find((f) => f.name === "head.glb")?.modified;

/**
 * One MetaHuman session through sso.metahuman: resumes a running one on mount,
 * follows its state and keeps the preview in step with the head.
 */
export const useMetaHumanSession = () => {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [session, setSession] = useState<MetaHumanSession | null>(null);
  const [state, setState] = useState<MetaHumanState | null>(null);
  const [preview, setPreview] = useState<MetaHumanPreview | null>(null);
  const [editor, setEditor] = useState<MetaHumanEditorHandle | null>(null);
  const [pending, setPending] = useState<MetaHumanAction | null>(null);
  const unfollow = useRef<(() => void) | null>(null);
  const followed = useRef<MetaHumanSession | null>(null);

  const follow = (next: MetaHumanSession) => {
    unfollow.current?.();
    followed.current = next;
    setSession(next);
    setState(next.state);
    setPreview(null);

    let shownVersion: number | undefined;
    unfollow.current = next.onChange((nextState) => {
      setState(nextState);
      const version = headVersion(nextState);
      if (nextState.job.glbReady && version !== shownVersion) {
        shownVersion = version;
        next.preview().then(setPreview, toastError);
      }
    });
  };

  useEffect(() => {
    sso.metahuman
      .available()
      .then(async (isAvailable) => {
        setAvailable(isAvailable);
        if (!isAvailable) return;
        const resumed = await sso.metahuman.resume();
        if (resumed) follow(resumed);
      })
      .catch(toastError);

    // Leaving the page stops following; the session keeps running and resumes on return.
    return () => {
      unfollow.current?.();
      followed.current?.detach();
    };
  }, []);

  const attempt = async <T>(action: MetaHumanAction, task: () => Promise<T>) => {
    setPending(action);
    try {
      return await task();
    } catch (error) {
      toastError(error);
      return null;
    } finally {
      setPending(null);
    }
  };

  const create = (options: MetaHumanCreateOptions) =>
    attempt("start", async () => {
      const session = await sso.metahuman.create(options);
      follow(session);
      // the session ends once the head is made, and the head is saved on its own
      session
        .stored()
        .then((saved) => saved && toast.success(`“${saved.name}” is saved. Open it from your saved heads to edit.`))
        .catch(toastError);
    });

  const open = (skullId: string) =>
    attempt("start", async () => follow(await sso.metahuman.open(skullId)));

  const edit = (container: HTMLElement) =>
    attempt("edit", async () => setEditor(await session!.edit(container)));

  const closeEditor = () =>
    attempt("close", async () => {
      await editor?.close();
      setEditor(null);
    });

  const end = () =>
    attempt("end", async () => {
      await editor?.close();
      const ended = session;
      await ended?.end();
      // content delivery saves the editor's changes as the session ends
      ended
        ?.stored()
        .then((saved) => saved && toast.success(`Your changes to “${saved.name}” are saved.`))
        .catch(toastError);
      unfollow.current?.();
      followed.current = null;
      setEditor(null);
      setSession(null);
      setState(null);
      setPreview(null);
    });

  return { available, session, state, preview, editor, pending, create, open, edit, closeEditor, end };
};
