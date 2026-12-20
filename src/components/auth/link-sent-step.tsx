import { MailCheck } from "lucide-react";
import { ResendButton } from "./resend-button";

interface LinkSentStepProps {
  email: string;
  pending: boolean;
  onResend: () => Promise<boolean>;
}

export const LinkSentStep = ({ email, pending, onResend }: LinkSentStepProps) => (
  <div className="space-y-6 text-center">
    <div className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-accent-foreground">
      <MailCheck className="size-7" />
    </div>
    <p className="text-sm text-muted-foreground">
      We sent a sign-in link to <span className="font-medium text-foreground">{email}</span>. Open it
      on this device to continue.
    </p>
    <p className="text-sm text-muted-foreground">
      Didn&apos;t get it? <ResendButton pending={pending} onResend={onResend} />
    </p>
  </div>
);
