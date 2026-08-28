import React, { useEffect, useState } from "react";
import { motion, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedProgressProps {
  value: number; // 0-100
  label?: string;
  variant?: "default" | "watermelon" | "hallmark" | "elegant";
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  animated?: boolean;
}

export function AnimatedProgress({
  value,
  label,
  variant = "default",
  size = "md",
  showValue = true,
  animated = true,
}: AnimatedProgressProps) {
  const [progress, setProgress] = useState(0);

  // Animate progress value change
  useEffect(() => {
    setProgress(value);
  }, [value]);

  // Spring animation for smooth progress
  const springProgress = useSpring(progress, { damping: 20, stiffness: 150 });

  // Size configurations
  const sizeConfigs = {
    sm: { height: "h-1.5", text: "text-xs" },
    md: { height: "h-2", text: "text-sm" },
    lg: { height: "h-2.5", text: "text-base" },
  };

  const { height, text } = sizeConfigs[size];

  // Variant colors
  const variantColors: Record<string, { bg: string; fill: string }> = {
    default: { bg: "bg-background-subtle", fill: "bg-primary" },
    watermelon: { bg: "bg-watermelon-light", fill: "bg-watermelon-flesh" },
    hallmark: { bg: "bg-background-subtle", fill: "bg-slate-600" },
    elegant: { bg: "bg-background-subtle/50", fill: "bg-slate-700" },
  };

  const { bg, fill } = variantColors[variant] || variantColors.default;

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between mb-1">
          <span className={cn(text, "font-medium text-foreground")}>{label}</span>
          {showValue && (
            <span className={cn(text, "font-mono text-foreground-subtle")}>
              {Math.round(progress)}%
            </span>
          )}
        </div>
      )}

      <div className="relative overflow-hidden rounded-full">
        {/* Background track */}
        <div className={cn(bg, height, "w-full")} />

        {/* Animated progress bar */}
        <motion.div
          className={cn(fill, height, "transition-all duration-1000 ease-out", animated && "animate-progress")}
          style={{ width: `${springProgress}%` }}
        >
          {/* Animated seed effect for watermelon theme */}
          {variant === "watermelon" && animated && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  radial-gradient(circle_at_20%_30%,rgba(0,0,0,0.1) 0px,transparent 20%),
                  radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.1) 0px,transparent 20%),
                  radial-gradient(circle_at_40%_80%,rgba(0,0,0,0.1) 0px,transparent 20%),
                  radial-gradient(circle_at_60%_20%,rgba(0,0,0,0.1) 0px,transparent 20%)
                `,
                backgroundSize: "200% 200%",
                animation: "watermelon-wave 6s ease-in-out infinite"
              }}
            />
          )}

          {/* Elegant decorative elements for hallmark theme */}
          {variant === "hallmark" && animated && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 2px,
                    rgba(255,255,255,0.1) 2px,
                    rgba(255,255,255,0.1) 4px
                  )
                `,
                backgroundSize: "10px 10px",
                animation: "ornamental-bounce 2s ease-in-out infinite"
              }}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}