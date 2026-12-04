import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import colourLogo from "@/assets/logos/bailani-colour.png";
import blackLogo from "@/assets/logos/bailani-black.png";
import whiteLogo from "@/assets/logos/bailani-white.png";

const logoVariants = cva("inline-flex items-center", {
  variants: {
    variant: { colour: "text-navy dark:text-foreground", black: "text-black", white: "text-white" },
    size: {
      sm: "gap-2 [&_img]:h-9",
      md: "gap-3 [&_img]:h-14",
      lg: "gap-3 sm:gap-4 [&_img]:h-14 sm:[&_img]:h-20",
    },
  },
  defaultVariants: { variant: "colour", size: "md" },
});

export interface BrandLogoProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof logoVariants> {
  showTagline?: boolean;
}

const logos = { colour: colourLogo, black: blackLogo, white: whiteLogo };

export const BrandLogo = forwardRef<HTMLDivElement, BrandLogoProps>(
  ({ className, variant = "colour", size = "md", showTagline = false, ...props }, ref) => (
    <div ref={ref} className={cn("max-w-full", logoVariants({ variant, size }), className)} {...props}>
      <img src={logos[variant ?? "colour"]} alt="" className={cn("w-auto shrink-0 object-contain", variant === "colour" && "dark:hidden")} />
      {variant === "colour" && <img src={whiteLogo} alt="" className="hidden w-auto shrink-0 object-contain dark:block" />}
      <div className="min-w-0 border-l border-silver pl-3">
        <div className={cn("whitespace-nowrap font-display font-normal uppercase leading-none tracking-brand", size === "sm" ? "text-base" : size === "md" ? "text-2xl" : "text-2xl sm:text-4xl")}>Bailani</div>
        <div className={cn("mt-1.5 whitespace-nowrap font-medium uppercase tracking-brand", variant === "white" ? "text-white/70" : variant === "black" ? "text-black" : "text-steel", size === "lg" ? "text-xs" : "text-brand-small")}>Medical Technology</div>
        {showTagline && <div className="mt-2 text-brand-small font-semibold uppercase tracking-tagline">Precision • Quality • Wellbeing</div>}
      </div>
    </div>
  ),
);
BrandLogo.displayName = "BrandLogo";
