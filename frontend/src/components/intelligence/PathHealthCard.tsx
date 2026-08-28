"use client";

import React, { useState } from "react";
import { PathHealthResponse } from "@/types/intelligence";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  Layers,
  TrendingDown,
  TrendingUp,
  X,
  ShieldAlert,
  HelpCircle
} from "lucide-react";

interface PathHealthCardProps {
  health: PathHealthResponse;
  onOpenAnalysis?: () => void;
  onOpenRealityCheck?: () => void;
}

export function PathHealthCard({
  health,
  onOpenAnalysis,
  onOpenRealityCheck,
}: PathHealthCardProps) {
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);

  const isHealthy = health.status === "ON_TRACK";
  const isAtRisk = health.status === "AT_RISK";
  const isOffTrack = health.status === "OFF_TRACK";

  return (
    <>
      <div className="p-6 rounded-3xl bg-background-card border border-border shadow-card space-y-4 hover:border-emerald-500/40 transition-all">
        
        {/* Header: Title & Status Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${
              isHealthy ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : isAtRisk ? "bg-amber-500/15 text-amber-500" : "bg-rose-500/15 text-rose-500"
            }`}>
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-xs font-mono uppercase tracking-wider font-extrabold text-foreground">
                  Path Health
                </h4>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-background-subtle border border-border text-foreground-subtle">
                  PROTOTYPE
                </span>
              </div>
              <p className="text-[11px] text-foreground-subtle">
                Real-time bottleneck & timeline trajectory evaluator
              </p>
            </div>
          </div>

          <Badge
            variant={isHealthy ? "success" : isAtRisk ? "warning" : "danger"}
            size="sm"
            className="font-mono uppercase font-bold"
          >
            {health.status.replace("_", " ")}
          </Badge>
        </div>

        {/* Headline & Primary Issue */}
        <div className="p-4 rounded-2xl bg-background-subtle border border-border space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
            {health.headline}
          </p>

          {health.primary_issue && (
            <div className="flex items-start gap-2 pt-1 text-xs text-foreground-muted">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
              <span>{health.primary_issue}</span>
            </div>
          )}
        </div>

        {/* Capacity vs Workload Stats */}
        <div className="grid grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-background-card border border-border">
            <span className="text-[10px] uppercase text-foreground-subtle">Available Capacity</span>
            <div className="text-base font-extrabold text-foreground mt-0.5">
              {Math.round(health.available_hours)} Hours
            </div>
          </div>

          <div className="p-3 rounded-xl bg-background-card border border-border">
            <span className="text-[10px] uppercase text-foreground-subtle">Estimated Effort</span>
            <div className={`text-base font-extrabold mt-0.5 ${
              health.capacity_gap_hours < 0 ? "text-rose-500" : "text-emerald-500"
            }`}>
              {Math.round(health.required_hours)} Hours
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
          <button
            onClick={() => setIsAnalysisModalOpen(true)}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Info className="h-3.5 w-3.5" />
            <span>View Calculation Analysis</span>
          </button>

          {onOpenRealityCheck && (
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenRealityCheck}
              className="text-xs"
            >
              Goal Reality Check
            </Button>
          )}
        </div>
      </div>

      {/* 🔍 Path Health Calculation Factors Modal */}
      {isAnalysisModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-background-card border border-border rounded-3xl shadow-2xl p-6 space-y-5">
            
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-emerald-500" />
                <h3 className="text-base font-extrabold text-foreground">
                  Prototype Path Health Analysis
                </h3>
              </div>
              <button
                onClick={() => setIsAnalysisModalOpen(false)}
                className="p-1.5 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background-subtle cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs flex items-start gap-2">
              <HelpCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <p>
                <strong>Prototype Notice:</strong> Path Health is calculated using transparent heuristics (capacity vs required workload, prerequisite bottleneck degrees, and logged study hours). It does not claim scientific prediction accuracy.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle font-bold">
                Weighted Calculation Factors
              </h4>

              {health.factors.map((factor, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-background-subtle border border-border space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">{factor.factor_name}</span>
                    <Badge
                      variant={factor.status === "HEALTHY" ? "success" : factor.status === "WARNING" ? "warning" : "danger"}
                      size="sm"
                    >
                      {factor.metric_value}
                    </Badge>
                  </div>
                  <p className="text-foreground-muted text-[11px] leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-border flex justify-end">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsAnalysisModalOpen(false)}
                className="text-xs"
              >
                Close Analysis
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
