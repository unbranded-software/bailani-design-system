import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const inputVariants = cva(
  "w-full rounded-md border bg-card text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/80 hover:border-steel focus:border-steel focus:ring-2 focus:ring-ring/25 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
  {
    variants: {
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-11 px-3.5 text-sm",
        lg: "h-12 px-4 text-base",
      },
      invalid: { true: "border-destructive focus:border-destructive focus:ring-destructive/25", false: "border-input" },
    },
    defaultVariants: { size: "md", invalid: false },
  },
);

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">, VariantProps<typeof inputVariants> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, invalid, label, hint, error, id, required, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    const isInvalid = invalid || Boolean(error);
    return (
      <div className="flex w-full flex-col gap-2">
        {label && <label htmlFor={inputId} className="text-sm font-semibold text-foreground">{label}{required && <span className="ml-1 text-destructive" aria-hidden="true">*</span>}</label>}
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={isInvalid || undefined}
          aria-describedby={(hint || error) ? messageId : undefined}
          className={cn(inputVariants({ size, invalid: isInvalid }), className)}
          {...props}
        />
        {(error || hint) && <p id={messageId} className={cn("text-xs leading-5", error ? "text-destructive" : "text-muted-foreground")}>{error || hint}</p>}
      </div>
    );
  },
);
Input.displayName = "Input";
