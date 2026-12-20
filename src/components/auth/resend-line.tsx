import { Button } from "@/components/ui/button";
import { useCountdown } from "@/hooks/use-countdown";

const RESEND_AFTER_SECONDS = 30;

interface ResendLineProps {
  pending: boolean;
  onResend: () => Promise<boolean>;
}

export const ResendLine = ({ pending, onResend }: ResendLineProps) => {
  const { left, done, restart } = useCountdown(RESEND_AFTER_SECONDS);

  const handleClick = async () => {
    if (await onResend()) restart();
  };

  return (
    <p className="flex h-5 items-center justify-center gap-2 text-xs text-muted-foreground">
      Didn&apos;t get it?
      <Button
        variant="link"
        className="h-auto p-0 text-xs tracking-[0.1px] tabular-nums disabled:text-muted-foreground disabled:opacity-100"
        disabled={!done || pending}
        onClick={handleClick}
      >
        {done ? "Resend" : `Resend in ${left}s`}
      </Button>
    </p>
  );
};
