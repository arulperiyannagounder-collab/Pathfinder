import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";

export interface EnhancedCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "watermelon" | "hallmark" | "elegant";
  animated?: boolean;
  interactive?: boolean;
  glow?: boolean;
  children: React.ReactNode;
  asChild?: boolean;
}

/**
 * Enhanced Card component with watermelon and hallmark themes
 * Demonstrates advanced UI skills with animations and theming
 */
export function EnhancedCard({
  className,
  variant = "default",
  animated = false,
  interactive = false,
  glow = false,
  children,
  asChild = false,
  ...props
}: EnhancedCardProps) {
  const Component = asChild ? React.Fragment : "div";

  // Base styles for all variants
  const baseStyles = "rounded-2xl border transition-all duration-300 overflow-hidden";

  // Variant-specific styles
  const variantStyles = {
    default: "border-border bg-background-card",
    watermelon: "border-watermelon-rind/40 bg-watermelon-light/50",
    hallmark: "border-slate-200/50 bg-white/90 dark:bg-slate-900/50",
    elegant: "border-slate-300/30 bg-white/95 dark:bg-slate-800/80",
  };

  // Animation styles
  const animationStyles = animated ?
    "animate-[pulse-watermelon_3s_ease-in-out_infinite]" :
    variant === "watermelon" && animated ?
      "animate-[pulse-watermelon_3s_ease-in-out_infinite]" :
    variant === "hallmark" && animated ?
      "animate-[ornamental-bounce_2s_ease-in-out_infinite]" :
    "";

  // Glow effect
  const glowStyles = glow ?
    variant === "watermelon" ? "shadow-[0_0_20px_-4px_rgba(252,76,2,0.3)]" :
    variant === "hallmark" ? "shadow-[0_0_15px_-3px_rgba(100,116,139,0.2)]" :
    "shadow-glow" :
    "";

  // Interactive styles
  const interactiveStyles = interactive ?
    "hover:border-slate-500 hover:bg-background-cardHover cursor-pointer" :
    "";

  // Seed watermelon effect (subtle dot pattern)
  const seedEffect = variant === "watermelon" ?
    "after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:background-[radial-gradient(circle_at_20%_30%,rgba(0,0,0,0.05)_0px,transparent_20%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.05)_0px,transparent_20%),radial-gradient(circle_at_40%_80%,rgba(0,0,0,0.05)_0px,transparent_20%),radial-gradient(circle_at_60%_20%,rgba(0,0,0,0.05)_0px,transparent_20%)] after:animate-[seed-float_4s_ease-in-out_infinite]" :
    "";

  const cardProps = {
    className: cn(
      baseStyles,
      variantStyles[variant],
      animationStyles,
      glowStyles,
      interactiveStyles,
      seedEffect,
      className
    ),
    whileHover: { rotateX: 5, rotateY: 5, scale: 1.01 },
    whileTap: { scale: 0.99 },
    transition: { duration: 0.2, type: 'spring', stiffness: 200, damping: 20 },
    ...props
  };

  return (
    <>
      {asChild ? (
        <motion.div {...cardProps}>
          {children}
        </motion.div>
      ) : (
        <div style={{ perspective: 1000 }}>
          <motion.div {...cardProps}>
            {children}
          </motion.div>
        </div>
      )}
    </>
  );
}

/**
 * Header component for EnhancedCard
 */
export function EnhancedCardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-6 py-4 border-b border-border/50", className)} {...props}>
      {children}
    </div>
  );
}

/**
 * Title component for EnhancedCard
 */
export function EnhancedCardTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn("text-base font-semibold text-foreground tracking-tight", className)} {...props}>
      {children}
    </h3>
  );
}

/**
 * Description component for EnhancedCard
 */
export function EnhancedCardDescription({ className, children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-xs text-foreground-muted mt-1 leading-relaxed", className)} {...props}>
      {children}
    </p>
  );
}

/**
 * Content component for EnhancedCard
 */
export function EnhancedCardContent({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-6", className)} {...props}>
      {children}
    </div>
  );
}

/**
 * Footer component for EnhancedCard
 */
export function EnhancedCardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-6 py-4 border-t border-border/50 bg-background-subtle/50 rounded-b-2xl", className)} {...props}>
      {children}
    </div>
  );
}