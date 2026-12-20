import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";
import { OTP_LENGTH } from "./types";

interface OtpStepProps {
  pending: boolean;
  onVerify: (code: string) => void;
}

export const OtpStep = ({ pending, onVerify }: OtpStepProps) => {
  const [code, setCode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // autoFocus is not enough: the input is still disabled while the send finishes.
  useEffect(() => {
    if (!pending) inputRef.current?.focus();
  }, [pending]);

  return (
    <div className="space-y-6">
      <InputOTP
        ref={inputRef}
        aria-label={`${OTP_LENGTH}-digit code`}
        maxLength={OTP_LENGTH}
        value={code}
        onChange={setCode}
        onComplete={onVerify}
        disabled={pending}
        containerClassName="mx-auto max-w-80"
      >
        <InputOTPGroup className="h-12.5 w-full rounded-lg border border-input bg-background">
          {Array.from({ length: OTP_LENGTH }, (_, i) => (
            <InputOTPSlot
              key={i}
              index={i}
              className="h-full flex-1 border-y-0 border-r-0 border-l border-border text-lg font-medium shadow-none first:rounded-l-lg first:border-l-0 last:rounded-r-lg"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>

      <Button
        className={cn("w-full", !pending && "disabled:opacity-100")}
        size="lg"
        disabled={pending || code.length < OTP_LENGTH}
        onClick={() => onVerify(code)}
      >
        {pending && <Loader2 className="animate-spin" />}
        Verify
        {!pending && <Icon name="arrow_forward" />}
      </Button>
    </div>
  );
};
