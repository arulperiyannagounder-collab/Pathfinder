import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "success" | "warning" | "danger" | "outline" | "remediation" | "muted";
  size?: "sm" | "md";
}

export function Badge({ className, variant = "primary", size = "md", children, ...props }: BadgeProps) {
  const sizeStyles = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-xs",
  };

  const variantStyles = {
    primary: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-medium",
    secondary: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border border-zinc-500/30 font-medium",
    success: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-medium",
    warning: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 font-medium",
    danger: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 font-medium",
    outline: "bg-background-card text-foreground-muted border border-border",
    remediation: "bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/50 animate-pulse font-medium",
    muted: "bg-background-subtle text-foreground-subtle border border-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg font-mono tracking-tight",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
