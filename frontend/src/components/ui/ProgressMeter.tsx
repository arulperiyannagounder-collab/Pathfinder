import React from "react";
import { cn } from "@/lib/utils";

interface ProgressMeterProps {
  value: number; // 0 to 100
  label?: string;
  sublabel?: string;
  size?: "sm" | "md" | "lg";
  variant?: "emerald" | "teal" | "amber" | "rose" | "indigo";
  showValue?: boolean;
  className?: string;
}

export function ProgressMeter({
  value,
  label,
  sublabel,
  size = "md",
  variant = "emerald",
  showValue = true,
  className,
}: ProgressMeterProps) {
  const clamped = Math.max(0, Math.min(100, value));

  const heightStyles = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  const gradientStyles = {
    emerald: "bg-emerald-500 shadow-sm",
    teal: "bg-teal-500 shadow-sm",
    amber: "bg-amber-500 shadow-sm",
    rose: "bg-rose-500 shadow-sm",
    indigo: "bg-indigo-500 shadow-sm",
  };

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-slate-700">{label}</span>}
          {showValue && (
            <span className="font-mono font-semibold text-slate-900">
              {Math.round(clamped)}%
            </span>
          )}
        </div>
      )}
      <div className={cn("w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-[1px]", heightStyles[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-500 ease-out", gradientStyles[variant])}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {sublabel && <p className="text-[11px] text-slate-500">{sublabel}</p>}
    </div>
  );
}
