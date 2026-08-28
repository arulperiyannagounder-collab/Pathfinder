import React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number; // 0 to 100
  label?: string;
  sublabel?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "emerald" | "amber" | "rose" | "zinc";
  showValue?: boolean;
  className?: string;
}

export function Progress({
  value,
  label,
  sublabel,
  size = "md",
  variant = "primary",
  showValue = true,
  className,
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  const heightStyles = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3",
  };

  const fillStyles = {
    primary: "bg-emerald-500 dark:bg-white",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    zinc: "bg-zinc-400 dark:bg-zinc-200",
  };

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-foreground-muted">{label}</span>}
          {showValue && (
            <span className="font-mono font-semibold text-foreground">
              {Math.round(clamped)}%
            </span>
          )}
        </div>
      )}
      <div className={cn("w-full bg-background-subtle rounded-full overflow-hidden border border-border/80 p-[1px]", heightStyles[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-300 ease-out", fillStyles[variant])}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {sublabel && <p className="text-[11px] text-foreground-subtle">{sublabel}</p>}
    </div>
  );
}
