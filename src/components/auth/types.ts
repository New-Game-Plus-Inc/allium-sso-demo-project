import type { SignInMethod, SignUpDetails } from "@/context/auth/auth-context";

export const OTP_LENGTH = 6;

export type AuthMode = "sign-in" | "sign-up";

export interface AuthRequest {
  mode: AuthMode;
  method: SignInMethod;
  details: SignUpDetails;
}
