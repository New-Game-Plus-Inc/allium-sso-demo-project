import { useEffect, useState, type ReactNode } from "react";
import type { Actions, Profile } from "@/config/sso.config";
import sso from "@/config/sso.config";
import { needsSignIn, toastError } from "@/lib/errors";
import { basename, paths } from "@/routes/paths";
import {
  AuthContext,
  type AuthContextValue,
  type AuthStatus,
  type SignInMethod,
} from "./auth-context";

/** Where a magic link brings the user back to; exchange() finishes the sign-in there. */
const MAGIC_LINK_REDIRECT = `${window.location.origin}${basename}${paths.auth}`;

const verification = (method: SignInMethod) =>
  method === "otp"
    ? ({ type: "otp" } as const)
    : ({ redirectUri: MAGIC_LINK_REDIRECT } as const);

/** Restores the session: a magic-link return first, then a stored session. */
const restoreSession = async (): Promise<Profile | null> => {
  const exchanged = await sso.exchange();
  if (exchanged) return exchanged;
  try {
    return await sso.fetchProfile();
  } catch (error) {
    if (!needsSignIn(error)) toastError(error);
    return null;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const applyUser = (profile: Profile | null) => {
    setUser(profile);
    setStatus(profile ? "authenticated" : "unauthenticated");
  };

  useEffect(() => {
    let active = true;

    restoreSession()
      .catch((error: unknown) => {
        toastError(error);
        return null;
      })
      .then((profile) => {
        if (active) applyUser(profile);
      });

    const unsubscribe = sso.onEvents((action: Actions) => {
      switch (action.type) {
        case "sso-exchange":
        case "local-exchange":
        case "profile.fetch":
        case "profile.update":
          applyUser(action.payload);
          break;
        case "profile-photo.update":
          setUser((prev) => prev && { ...prev, photoURL: action.payload.photoURL });
          break;
        case "logout":
        case "local-logout":
        case "session-cleared":
          applyUser(null);
          break;
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const value: AuthContextValue = {
    user,
    status,
    signIn: async (email, method) => {
      await sso.login({ email, ...verification(method) });
    },
    signUp: async (details, method) => {
      await sso.register({ ...details, ...verification(method) });
    },
    verifyOtp: async (email, otpCode) => {
      applyUser(await sso.verifyOtp({ email, otpCode }));
    },
    signOut: async () => {
      await sso.logout();
      applyUser(null);
    },
    updateProfile: async (payload) => {
      setUser(await sso.profileUpdate(payload));
    },
    updateAvatar: async (file) => {
      const { photoURL } = await sso.avatarUpdate(file);
      setUser((prev) => prev && { ...prev, photoURL });
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
};
