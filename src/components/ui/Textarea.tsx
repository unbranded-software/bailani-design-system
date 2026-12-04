import { forwardRef, useId, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, hint, error, id, required, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    return (
      <div className="flex w-full flex-col gap-2">
        {label && <label htmlFor={inputId} className="text-sm font-semibold text-foreground">{label}{required && <span className="ml-1 text-destructive" aria-hidden="true">*</span>}</label>}
        <textarea
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={(hint || error) ? messageId : undefined}
          className={cn(
            "min-h-28 w-full resize-y rounded-md border bg-card px-3.5 py-3 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/80 hover:border-steel focus:border-steel focus:ring-2 focus:ring-ring/25 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
            error ? "border-destructive focus:border-destructive focus:ring-destructive/25" : "border-input",
            className,
          )}
          {...props}
        />
        {(error || hint) && <p id={messageId} className={cn("text-xs leading-5", error ? "text-destructive" : "text-muted-foreground")}>{error || hint}</p>}
      </div>
    );
  },
);
Textarea.displayName = "Textarea";
