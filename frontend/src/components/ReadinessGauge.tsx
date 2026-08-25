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

  let scoreColor = "text-emerald-700";
  let strokeColor = "#059669";
  let statusText = "Building Readiness";

  if (score >= 80) {
    scoreColor = "text-emerald-700";
    strokeColor = "#059669";
    statusText = "Career Ready";
  } else if (score >= 50) {
    scoreColor = "text-teal-700";
    strokeColor = "#0D9488";
    statusText = "Substantial Progress";
  } else {
    scoreColor = "text-amber-700";
    strokeColor = "#D97706";
    statusText = "Foundational Phase";
  }

  return (
    <div className="flex flex-col items-center justify-center p-2">
      {/* Circular Gauge */}
      <div className="relative w-44 h-44 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          {/* Background Track */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#E2E8F0"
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
          <span className={`text-4xl font-bold font-mono tracking-tight ${scoreColor}`}>
            {score}%
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 mt-0.5">
            Readiness
          </span>
        </div>
      </div>

      <div className="mt-2 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
          <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
          <span>{statusText}</span>
        </div>
      </div>

      {/* Gap Metrics Summary */}
      <div className="grid grid-cols-3 gap-2 w-full mt-5 pt-4 border-t border-slate-100 text-center">
        <div className="bg-rose-50/60 p-2.5 rounded-xl border border-rose-200">
          <div className="text-base font-bold font-mono text-rose-700">
            {readiness.critical_gaps_count}
          </div>
          <div className="text-[10px] text-rose-600 uppercase font-mono font-medium">Critical</div>
        </div>
        <div className="bg-amber-50/60 p-2.5 rounded-xl border border-amber-200">
          <div className="text-base font-bold font-mono text-amber-700">
            {readiness.moderate_gaps_count}
          </div>
          <div className="text-[10px] text-amber-600 uppercase font-mono font-medium">Moderate</div>
        </div>
        <div className="bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-200">
          <div className="text-base font-bold font-mono text-emerald-700">
            {readiness.satisfied_skills_count}
          </div>
          <div className="text-[10px] text-emerald-600 uppercase font-mono font-medium">Satisfied</div>
        </div>
      </div>
    </div>
  );
}
