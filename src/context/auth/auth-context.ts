import { createContext } from "react";
import type {
  LocalRegisterPayload,
  Profile,
  UpdateProfilePayload,
} from "@alliumcloud/avatar-sso-internal";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export type SignInMethod = "otp" | "magic-link";

export type SignUpDetails = Pick<LocalRegisterPayload, "firstName" | "lastName" | "email">;

export interface AuthContextValue {
  user: Profile | null;
  status: AuthStatus;
  /** Sends a one-time code, or a magic link back to this app. */
  signIn: (email: string, method: SignInMethod) => Promise<void>;
  /** Creates the account and sends a one-time code, or a magic link back to this app. */
  signUp: (details: SignUpDetails, method: SignInMethod) => Promise<void>;
  verifyOtp: (email: string, otpCode: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
  updateAvatar: (file: File) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
