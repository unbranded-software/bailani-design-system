import { forwardRef, useId, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  size?: "sm" | "md" | "lg";
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, hint, error, options, size = "md", id, required, ...props }, ref) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const messageId = `${selectId}-message`;
    return (
      <div className="flex w-full flex-col gap-2">
        {label && <label htmlFor={selectId} className="text-sm font-semibold text-foreground">{label}{required && <span className="ml-1 text-destructive" aria-hidden="true">*</span>}</label>}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            required={required}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={(hint || error) ? messageId : undefined}
            className={cn(
              "w-full appearance-none rounded-md border bg-card pr-10 text-foreground shadow-sm outline-none transition-colors hover:border-steel focus:border-steel focus:ring-2 focus:ring-ring/25 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
              size === "sm" && "h-9 px-3 text-xs",
              size === "md" && "h-11 px-3.5 text-sm",
              size === "lg" && "h-12 px-4 text-base",
              error ? "border-destructive focus:border-destructive focus:ring-destructive/25" : "border-input",
              className,
            )}
            {...props}
          >
            {options.map((option) => <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
        {(error || hint) && <p id={messageId} className={cn("text-xs leading-5", error ? "text-destructive" : "text-muted-foreground")}>{error || hint}</p>}
      </div>
    );
  },
);
Select.displayName = "Select";
