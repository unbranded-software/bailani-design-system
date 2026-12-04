import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const checkboxVariants = cva("peer shrink-0 cursor-pointer appearance-none rounded-full border-2 border-input bg-card outline-none transition-colors checked:border-primary checked:bg-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-45", {
  variants: { size: { sm: "size-6", md: "size-8", lg: "size-10" } },
  defaultVariants: { size: "md" },
});

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">, VariantProps<typeof checkboxVariants> {
  label: string;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, size = "md", disabled, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    return (
      <div className="flex items-start gap-3">
        <span className="relative inline-flex shrink-0">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          className={cn(checkboxVariants({ size }), className)}
          {...props}
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center text-primary-foreground opacity-0 peer-checked:opacity-100 peer-disabled:peer-checked:opacity-45">
          <Check className={cn(size === "sm" ? "size-4" : size === "lg" ? "size-8" : "size-6")} />
        </span>
        </span>
        <label htmlFor={inputId} className={cn("pt-1.5 text-sm font-medium leading-5", disabled ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer text-foreground")}>
          {label}
          {description && <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">{description}</span>}
        </label>
      </div>
    );
  },
);
Checkbox.displayName = "Checkbox";
