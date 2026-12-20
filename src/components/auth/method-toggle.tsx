import { Icon, type IconName } from "@/components/shared/icon";
import type { SignInMethod } from "@/context/auth/auth-context";
import { cn } from "@/lib/utils";

const OPTIONS: { value: SignInMethod; label: string; icon: IconName }[] = [
  { value: "otp", label: "One-time code", icon: "key" },
  { value: "magic-link", label: "Magic link", icon: "link" },
];

interface MethodToggleProps {
  value: SignInMethod;
  onChange: (value: SignInMethod) => void;
}

export const MethodToggle = ({ value, onChange }: MethodToggleProps) => (
  <div role="radiogroup" aria-label="Verification method" className="grid grid-cols-2 gap-2">
    {OPTIONS.map(({ value: option, label, icon }) => (
      <button
        key={option}
        type="button"
        role="radio"
        aria-checked={value === option}
        onClick={() => onChange(option)}
        className={cn(
          "flex items-center justify-center h-9 gap-1 rounded-lg border px-3 text-xs font-medium tracking-[0.1px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
          value === option
            ? "border-primary-border bg-accent text-accent-foreground"
            : "bg-background text-muted-foreground hover:text-foreground",
        )}
      >
        <Icon name={icon} />
        {label}
      </button>
    ))}
  </div>
);
