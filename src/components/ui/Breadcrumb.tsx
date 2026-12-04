import { forwardRef, type HTMLAttributes } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem { label: string; href?: string }
export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  label?: string;
}

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, label = "Breadcrumb", ...props }, ref) => (
    <nav ref={ref} aria-label={label} className={cn("text-sm", className)} {...props}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />}
              {item.href && !current ? <a href={item.href} className="rounded-sm text-muted-foreground underline-offset-4 outline-none hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring">{item.label}</a> : <span aria-current={current ? "page" : undefined} className={current ? "font-medium text-foreground" : "text-muted-foreground"}>{item.label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  ),
);
Breadcrumb.displayName = "Breadcrumb";
