import { KeyRound, Link2 } from "lucide-react";
import type { SignInMethod } from "@/context/auth/auth-context";
import { cn } from "@/lib/utils";

const OPTIONS: { value: SignInMethod; label: string; Icon: typeof KeyRound }[] = [
  { value: "otp", label: "One-time code", Icon: KeyRound },
  { value: "magic-link", label: "Magic link", Icon: Link2 },
];

interface MethodToggleProps {
  value: SignInMethod;
  onChange: (value: SignInMethod) => void;
}

export const MethodToggle = ({ value, onChange }: MethodToggleProps) => (
  <div role="radiogroup" aria-label="Verification method" className="grid grid-cols-2 gap-2">
    {OPTIONS.map(({ value: option, label, Icon }) => (
      <button
        key={option}
        type="button"
        role="radio"
        aria-checked={value === option}
        onClick={() => onChange(option)}
        className={cn(
          "flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
          value === option
            ? "border-primary bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-muted",
        )}
      >
        <Icon className="size-4" />
        {label}
      </button>
    ))}
  </div>
);
