import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const alertVariants = cva("flex w-full items-start gap-3 rounded-md border p-4", {
  variants: {
    variant: {
      info: "border-steel/30 bg-secondary text-secondary-foreground",
      success: "border-success/25 bg-success-soft text-success",
      warning: "border-warning/25 bg-warning-soft text-warning",
      destructive: "border-destructive/25 bg-destructive-soft text-destructive",
    },
  },
  defaultVariants: { variant: "info" },
});

const icons = { info: Info, success: CheckCircle2, warning: AlertTriangle, destructive: XCircle };
export interface AlertProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {
  title: string;
  action?: ReactNode;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = "info", title, action, children, ...props }, ref) => {
    const Icon = icons[variant ?? "info"];
    return (
      <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
        <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold">{title}</h4>
          {children && <div className="mt-1 text-sm leading-6 opacity-90">{children}</div>}
        </div>
        {action}
      </div>
    );
  },
);
Alert.displayName = "Alert";
