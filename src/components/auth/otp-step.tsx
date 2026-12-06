import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { ResendButton } from "./resend-button";

const OTP_LENGTH = 6;

interface OtpStepProps {
  email: string;
  pending: boolean;
  onVerify: (code: string) => void;
  onResend: () => Promise<boolean>;
}

export const OtpStep = ({ email, pending, onVerify, onResend }: OtpStepProps) => {
  const [code, setCode] = useState("");

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        We sent a {OTP_LENGTH}-digit code to <span className="font-medium text-foreground">{email}</span>.
      </p>

      <InputOTP
        maxLength={OTP_LENGTH}
        value={code}
        onChange={setCode}
        onComplete={onVerify}
        disabled={pending}
        autoFocus
        containerClassName="justify-center"
      >
        <InputOTPGroup>
          {Array.from({ length: OTP_LENGTH }, (_, i) => (
            <InputOTPSlot key={i} index={i} className="size-11 text-lg" />
          ))}
        </InputOTPGroup>
      </InputOTP>

      <Button
        className="w-full"
        size="lg"
        disabled={pending || code.length < OTP_LENGTH}
        onClick={() => onVerify(code)}
      >
        {pending && <Loader2 className="animate-spin" />}
        Verify
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Didn&apos;t get it? <ResendButton pending={pending} onResend={onResend} />
      </p>
    </div>
  );
};
