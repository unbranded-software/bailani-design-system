import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max = 100, label, showValue = false, ...props }, ref) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        {(label || showValue) && <div className="mb-2 flex items-center justify-between gap-4 text-xs font-medium"><span>{label}</span>{showValue && <span className="text-muted-foreground">{Math.round(percentage)}%</span>}</div>}
        <div role="progressbar" aria-label={label ?? "Progress"} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    );
  },
);
Progress.displayName = "Progress";
