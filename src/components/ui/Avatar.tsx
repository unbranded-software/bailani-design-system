import { forwardRef, useState, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const avatarVariants = cva("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary font-semibold text-secondary-foreground", {
  variants: {
    size: {
      sm: "size-10 text-sm",
      md: "size-14 text-base",
      lg: "size-18 text-lg",
    },
  },
  defaultVariants: { size: "md" },
});

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof avatarVariants> {
  src?: string;
  alt: string;
  fallback?: string;
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, src, alt, fallback, ...props }, ref) => {
    const [failed, setFailed] = useState(false);
    const initials = fallback ?? alt.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
    return (
      <span ref={ref} className={cn(avatarVariants({ size }), className)} {...props}>
        {src && !failed ? <img src={src} alt={alt} onError={() => setFailed(true)} className="size-full object-cover" /> : <span role="img" aria-label={alt}>{initials}</span>}
      </span>
    );
  },
);
Avatar.displayName = "Avatar";
