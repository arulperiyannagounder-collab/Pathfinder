import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface WatermelonBadgeProps {
  variant?: "flesh" | "rind" | "seeds" | "accent";
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function WatermelonBadge({
  variant = "flesh",
  size = "md",
  animated = false,
  children,
  className = "",
}: WatermelonBadgeProps) {
  // Size configurations
  const sizeConfigs = {
    sm: { px: "px-1.5", py: "py-0.5", text: "text-[10px]" },
    md: { px: "px-2", py: "py-0.5", text: "text-xs" },
    lg: { px: "px-2.5", py: "py-1", text: "text-sm" },
  };

  const { px, py, text } = sizeConfigs[size];

  // Variant colors
  const variantColors: Record<string, { bg: string; text: string; border: string }> = {
    flesh: { bg: "bg-watermelon-flesh/20", text: "text-watermelon-flesh", border: "border-watermelon-flesh/30" },
    rind: { bg: "bg-watermelon-rind/20", text: "text-watermelon-rind", border: "border-watermelon-rind/30" },
    seeds: { bg: "bg-black/10", text: "text-black", border: "border-black/20" },
    accent: { bg: "bg-watermelon-accent/20", text: "text-watermelon-accent", border: "border-watermelon-accent/30" },
  };

  const { bg, text: textColor, border } = variantColors[variant] || variantColors.flesh;

  // Animation styles
  const animationStyles = animated ?
    "animate-[pulse-watermelon_3s_ease-in-out_infinite]" :
    "";

  // Seed effect for seeds variant
  const seedEffect = variant === "seeds" ?
    "after:content-['•••'] after:absolute after:inset-0 after:pointer-events-none after:text-black/20 after:animate-[seed-float_4s_ease-in-out_infinite]" :
    "";

  return (
    <motion.span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium",
        px, py, text,
        bg, textColor, border,
        animationStyles,
        seedEffect,
        className
      )}
    >
      {children}
    </motion.span>
  );
}