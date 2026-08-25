import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatHours(hours: number): string {
  if (hours < 1) {
    return `${Math.round(hours * 60)} mins`;
  }
  return `${hours.toFixed(1)} hrs`;
}

export function formatPercent(val: number): string {
  return `${Math.round(val)}%`;
}

export function getSeverityColor(severity: string) {
  switch (severity) {
    case "CRITICAL":
      return {
        bg: "bg-rose-500/10",
        text: "text-rose-400",
        border: "border-rose-500/30",
        solid: "bg-rose-500",
      };
    case "MODERATE":
      return {
        bg: "bg-amber-500/10",
        text: "text-amber-400",
        border: "border-amber-500/30",
        solid: "bg-amber-500",
      };
    case "SATISFIED":
      return {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
        border: "border-emerald-500/30",
        solid: "bg-emerald-500",
      };
    default:
      return {
        bg: "bg-slate-500/10",
        text: "text-slate-400",
        border: "border-slate-500/30",
        solid: "bg-slate-500",
      };
  }
}
