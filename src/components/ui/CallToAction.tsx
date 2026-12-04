import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const callToActionVariants = cva("w-full border-y border-border", {
  variants: {
    variant: {
      secondary: "bg-secondary text-secondary-foreground",
      outline: "bg-background text-foreground",
    },
    size: {
      compact: "px-6 py-8",
      comfortable: "px-6 py-10 sm:px-8 sm:py-12",
    },
  },
  defaultVariants: { variant: "secondary", size: "comfortable" },
});

export interface CallToActionProps extends Omit<HTMLAttributes<HTMLElement>, "title">, VariantProps<typeof callToActionVariants> {
  title: ReactNode;
  eyebrow?: ReactNode;
  actions: ReactNode;
}

/** A full-width invitation with one clear next step and optional secondary action. */
export const CallToAction = forwardRef<HTMLElement, CallToActionProps>(
  ({ className, variant, size, title, eyebrow, actions, children, ...props }, ref) => (
    <section ref={ref} className={cn(callToActionVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 flex-col items-start gap-6">
        <div className="min-w-0 max-w-2xl">
          {eyebrow && <p className="eyebrow mb-3 text-steel">{eyebrow}</p>}
          <h3 className="type-h3">{title}</h3>
          {children && <div className="type-body mt-3 text-muted-foreground">{children}</div>}
        </div>
        <div className="flex max-w-full flex-wrap items-center gap-3 [&_a]:h-auto [&_a]:min-h-11 [&_a]:whitespace-normal [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal">{actions}</div>
      </div>
    </section>
  ),
);
CallToAction.displayName = "CallToAction";