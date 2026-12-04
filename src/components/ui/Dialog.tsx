import { forwardRef, useEffect, useId, useRef, type DialogHTMLAttributes, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "open"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  footer?: ReactNode;
}

export const Dialog = forwardRef<HTMLDialogElement, DialogProps>(
  ({ className, open, onOpenChange, title, description, footer, children, ...props }, forwardedRef) => {
    const innerRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const descriptionId = useId();
    useEffect(() => {
      const dialog = innerRef.current;
      if (!dialog) return;
      if (open && !dialog.open) dialog.showModal();
      if (!open && dialog.open) dialog.close();
    }, [open]);
    return (
      <dialog
        ref={(node) => {
          innerRef.current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) forwardedRef.current = node;
        }}
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        onClose={() => onOpenChange(false)}
        onClick={(event) => { if (event.target === event.currentTarget) onOpenChange(false); }}
        className={cn("m-auto w-full max-w-lg rounded-lg border border-border bg-card p-0 text-card-foreground shadow-lg outline-none", className)}
        {...props}
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id={titleId} className="type-h3">{title}</h2>
              {description && <p id={descriptionId} className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>}
            </div>
            <button type="button" aria-label="Close dialog" onClick={() => onOpenChange(false)} className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div>}
        </div>
      </dialog>
    );
  },
);
Dialog.displayName = "Dialog";
