import type { AssetGender } from "@alliumcloud/avatar-sso-internal";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface GenderSelectProps extends Omit<ComponentProps<"select">, "value" | "onChange"> {
  value: AssetGender | null;
  onChange: (gender: AssetGender) => void;
  placeholder?: string;
}

/** a head's gender (MALE | FEMALE); shows the placeholder until one is picked */
export const GenderSelect = ({ value, onChange, placeholder, className, ...props }: GenderSelectProps) => (
  <select
    value={value ?? ""}
    onChange={(e) => onChange(e.target.value as AssetGender)}
    className={cn(
      "h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
      !value && "text-muted-foreground",
      className,
    )}
    {...props}
  >
    {placeholder && (
      <option value="" disabled>
        {placeholder}
      </option>
    )}
    <option value="MALE">Male</option>
    <option value="FEMALE">Female</option>
  </select>
);
