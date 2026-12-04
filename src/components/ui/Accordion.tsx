import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem { value: string; title: string; content: ReactNode; disabled?: boolean }
export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  items: AccordionItem[];
  defaultValue?: string;
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  ({ className, items, defaultValue, ...props }, ref) => {
    const [openValue, setOpenValue] = useState(defaultValue ?? "");
    const baseId = useId();
    return (
      <div ref={ref} className={cn("divide-y divide-border rounded-md border border-border bg-card", className)} {...props}>
        {items.map((item) => {
          const open = item.value === openValue;
          return (
            <div key={item.value}>
              <h3>
                <button
                  id={`${baseId}-trigger-${item.value}`}
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${baseId}-content-${item.value}`}
                  disabled={item.disabled}
                  onClick={() => setOpenValue(open ? "" : item.value)}
                  className="flex min-h-12 w-full items-center justify-between gap-4 px-4 text-left text-sm font-semibold outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:opacity-45"
                >
                  {item.title}
                  <ChevronDown aria-hidden="true" className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
                </button>
              </h3>
              {open && <div id={`${baseId}-content-${item.value}`} role="region" aria-labelledby={`${baseId}-trigger-${item.value}`} className="px-4 pb-4 text-sm leading-6 text-muted-foreground">{item.content}</div>}
            </div>
          );
        })}
      </div>
    );
  },
);
Accordion.displayName = "Accordion";
