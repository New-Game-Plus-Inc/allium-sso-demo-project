import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { SignInMethod } from "@/context/auth/auth-context";
import { MethodToggle } from "./method-toggle";
import type { AuthMode, AuthRequest } from "./types";

const LABEL = "leading-4.5 tracking-[0.1px]";
const INPUT = "bg-background md:text-xs";

interface CredentialsFormProps {
  mode: AuthMode;
  pending: boolean;
  onSubmit: (request: AuthRequest) => void;
}

export const CredentialsForm = ({ mode, pending, onSubmit }: CredentialsFormProps) => {
  const [method, setMethod] = useState<SignInMethod>("otp");
  const isSignUp = mode === "sign-up";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    onSubmit({
      mode,
      method,
      details: { email: value("email"), firstName: value("firstName"), lastName: value("lastName") },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isSignUp && (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className={LABEL} htmlFor={`${mode}-firstName`}>First name</Label>
            <Input className={INPUT} id={`${mode}-firstName`} name="firstName" autoComplete="given-name" required />
          </div>
          <div className="space-y-1">
            <Label className={LABEL} htmlFor={`${mode}-lastName`}>Last name</Label>
            <Input className={INPUT} id={`${mode}-lastName`} name="lastName" autoComplete="family-name" required />
          </div>
        </div>
      )}

      <div className="space-y-1">
        <Label className={LABEL} htmlFor={`${mode}-email`}>Email</Label>
        <Input
          id={`${mode}-email`}
          className={INPUT}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          required
        />
      </div>

      <div className="space-y-1">
        <Label className={LABEL}>Verify with</Label>
        <MethodToggle value={method} onChange={setMethod} />
      </div>

      <Button type="submit" className="mt-1 w-full" size="lg" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" /> : null}
        {isSignUp ? "Create account" : "Continue"}
        {!pending && <Icon name="arrow_forward" />}
      </Button>
    </form>
  );
};
