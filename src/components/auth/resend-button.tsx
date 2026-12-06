import { Button } from "@/components/ui/button";
import { useCountdown } from "@/hooks/use-countdown";

const RESEND_AFTER_SECONDS = 30;

interface ResendButtonProps {
  pending: boolean;
  onResend: () => Promise<boolean>;
}

export const ResendButton = ({ pending, onResend }: ResendButtonProps) => {
  const { left, done, restart } = useCountdown(RESEND_AFTER_SECONDS);

  const handleClick = async () => {
    if (await onResend()) restart();
  };

  return (
    <Button variant="link" size="sm" disabled={!done || pending} onClick={handleClick}>
      {done ? "Resend" : `Resend in ${left}s`}
    </Button>
  );
};
