import { isAvatarSsoError } from "@alliumcloud/avatar-sso-internal";
import { toast } from "sonner";

const FALLBACK = "Something went wrong. Please try again.";

/** A message that is safe to show the user, for any error the SDK (or anything else) throws. */
export const getErrorMessage = (error: unknown): string => {
  if (isAvatarSsoError(error)) return error.userMessage || error.message || FALLBACK;
  if (error instanceof Error && error.message) return error.message;
  return FALLBACK;
};

/** True when the error means the session is gone and the user has to sign in again. */
export const needsSignIn = (error: unknown): boolean =>
  isAvatarSsoError(error) && error.needsSignIn;

export const toastError = (error: unknown) => toast.error(getErrorMessage(error));
