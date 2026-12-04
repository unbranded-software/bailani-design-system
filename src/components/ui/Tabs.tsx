import { forwardRef, useId, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TabItem { value: string; label: string; content: ReactNode; disabled?: boolean }
export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ className, items, value, defaultValue, onValueChange, ...props }, ref) => {
    const [internalValue, setInternalValue] = useState(defaultValue ?? items.find((item) => !item.disabled)?.value ?? "");
    const activeValue = value ?? internalValue;
    const baseId = useId();
    const select = (next: string) => {
      if (value === undefined) setInternalValue(next);
      onValueChange?.(next);
    };
    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const enabled = items.map((item, itemIndex) => ({ item, itemIndex })).filter(({ item }) => !item.disabled);
      const current = enabled.findIndex(({ itemIndex }) => itemIndex === index);
      let next = current;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = enabled.length - 1;
      if (event.key === "ArrowRight") next = (current + 1) % enabled.length;
      if (event.key === "ArrowLeft") next = (current - 1 + enabled.length) % enabled.length;
      const target = enabled[next];
      if (!target) return;
      select(target.item.value);
      document.getElementById(`${baseId}-tab-${target.item.value}`)?.focus();
    };
    const active = items.find((item) => item.value === activeValue) ?? items[0];
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div role="tablist" aria-label="Content sections" className="flex gap-1 overflow-x-auto border-b border-border">
          {items.map((item, index) => {
            const selected = item.value === active?.value;
            return (
              <button
                key={item.value}
                id={`${baseId}-tab-${item.value}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${item.value}`}
                tabIndex={selected ? 0 : -1}
                disabled={item.disabled}
                onClick={() => select(item.value)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn("relative min-h-11 whitespace-nowrap px-4 text-sm font-semibold outline-none transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:opacity-45", selected ? "text-primary after:bg-primary" : "text-muted-foreground after:bg-transparent hover:text-foreground")}
              >{item.label}</button>
            );
          })}
        </div>
        {active && <div id={`${baseId}-panel-${active.value}`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active.value}`} className="py-5 text-sm leading-6">{active.content}</div>}
      </div>
    );
  },
);
Tabs.displayName = "Tabs";
