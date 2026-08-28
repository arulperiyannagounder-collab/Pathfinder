"use client";

import React from "react";
import { ShieldCheck, AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";
import { CareerReadinessScore } from "@/types";

interface ReadinessGaugeProps {
  readiness: CareerReadinessScore;
}

export function ReadinessGauge({ readiness }: ReadinessGaugeProps) {
  const score = Math.round(readiness.overall_readiness || 0);

  // SVG Circular Meter math
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let strokeColor = "#059669";
  let statusText = "Building Readiness";

  if (score >= 80) {
    strokeColor = "#059669";
    statusText = "Career Ready";
  } else if (score >= 50) {
    strokeColor = "#0D9488";
    statusText = "Substantial Progress";
  } else {
    strokeColor = "#D97706";
    statusText = "Foundational Phase";
  }

  return (
    <div className="flex flex-col items-center justify-center p-2 w-full">
      {/* Circular Gauge */}
      <div className="relative w-44 h-44 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          {/* Background Track */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="currentColor"
            className="text-slate-200 dark:text-zinc-800"
            strokeWidth="12"
            fill="transparent"
          />
          {/* Progress Arc */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke={strokeColor}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Readout */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-black font-mono tracking-tight text-emerald-600 dark:text-white">
            {score}%
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-foreground-subtle font-bold mt-0.5">
            Readiness
          </span>
        </div>
      </div>

      <div className="mt-2 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-700 dark:text-white shadow-xs">
          <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-white" />
          <span>{statusText}</span>
        </div>
      </div>

      {/* Gap Metrics Summary */}
      <div className="grid grid-cols-3 gap-2.5 w-full mt-5 pt-4 border-t border-border text-center">
        <div className="bg-rose-500/10 p-2.5 rounded-2xl border border-rose-500/30">
          <div className="text-lg font-black font-mono text-rose-600 dark:text-rose-400">
            {readiness.critical_gaps_count}
          </div>
          <div className="text-[10px] text-rose-700 dark:text-rose-300 uppercase font-mono font-bold">Critical</div>
        </div>
        <div className="bg-amber-500/10 p-2.5 rounded-2xl border border-amber-500/30">
          <div className="text-lg font-black font-mono text-amber-600 dark:text-amber-400">
            {readiness.moderate_gaps_count}
          </div>
          <div className="text-[10px] text-amber-700 dark:text-amber-300 uppercase font-mono font-bold">Moderate</div>
        </div>
        <div className="bg-emerald-500/10 p-2.5 rounded-2xl border border-emerald-500/30">
          <div className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">
            {readiness.satisfied_skills_count}
          </div>
          <div className="text-[10px] text-emerald-700 dark:text-emerald-300 uppercase font-mono font-bold">Satisfied</div>
        </div>
      </div>
    </div>
  );
}

