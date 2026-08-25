import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "success" | "warning" | "danger" | "outline" | "remediation";
  size?: "sm" | "md";
}

export function Badge({ className, variant = "primary", size = "md", children, ...props }: BadgeProps) {
  const sizeStyles = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs",
  };

  const variantStyles = {
    primary: "bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold",
    secondary: "bg-teal-50 text-teal-700 border border-teal-200 font-semibold",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-300 font-semibold",
    warning: "bg-amber-50 text-amber-700 border border-amber-200 font-semibold",
    danger: "bg-rose-50 text-rose-700 border border-rose-200 font-semibold",
    outline: "bg-white text-slate-700 border border-slate-200",
    remediation: "bg-amber-100 text-amber-800 border border-amber-300 animate-pulse font-semibold",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-md tracking-wide uppercase font-mono shadow-xs",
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
