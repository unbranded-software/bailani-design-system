import { forwardRef, useId, useState, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  label: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, label, description, checked, defaultChecked = false, onCheckedChange, id, disabled, ...props }, ref) => {
    const generatedId = useId();
    const switchId = id ?? generatedId;
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isChecked = checked ?? internalChecked;
    const toggle = () => {
      if (disabled) return;
      const next = !isChecked;
      if (checked === undefined) setInternalChecked(next);
      onCheckedChange?.(next);
    };
    return (
      <div className="flex items-center justify-between gap-6">
        <label htmlFor={switchId} className={cn("text-sm font-medium", disabled ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer text-foreground")}>
          {label}
          {description && <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">{description}</span>}
        </label>
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          disabled={disabled}
          onClick={toggle}
          className={cn("relative h-6 w-11 shrink-0 cursor-pointer rounded-full border-0 p-0 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-45", isChecked ? "bg-primary" : "bg-input", className)}
          {...props}
        >
          <span aria-hidden="true" className={cn("absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none", isChecked ? "translate-x-5" : "translate-x-0")} />
        </button>
      </div>
    );
  },
);
Switch.displayName = "Switch";
