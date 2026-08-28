"use client";

import React, { useState } from "react";
import { GoalRealityCheckResponse, RealityCheckOption } from "@/types/intelligence";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  Target,
  Clock,
  AlertTriangle,
  CheckCircle2,
  X,
  ArrowRight,
  TrendingUp,
  Sliders,
  Check
} from "lucide-react";

interface GoalRealityModalProps {
  isOpen: boolean;
  onClose: () => void;
  realityCheck: GoalRealityCheckResponse;
  onApplyOption?: (option: RealityCheckOption) => void;
}

export function GoalRealityModal({
  isOpen,
  onClose,
  realityCheck,
  onApplyOption,
}: GoalRealityModalProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  if (!isOpen) return null;

  const isChallenging = realityCheck.feasibility === "CHALLENGING";
  const isInfeasible = realityCheck.feasibility === "INFEASIBLE";
  const isOnTrack = realityCheck.feasibility === "ON_TRACK";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-background-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-border flex items-center justify-between bg-background-subtle">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Target className="h-4 w-4" />
              </div>
              <h3 className="text-base font-extrabold text-foreground">
                Goal Reality Check
              </h3>
            </div>
            <p className="text-xs text-foreground-muted">
              Capacity vs Effort feasibility analysis for <strong>{realityCheck.target_role}</strong>.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Capacity Comparison Card */}
          <div className="p-5 rounded-2xl bg-background-subtle border border-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-foreground-subtle font-bold">
                Capacity vs Workload
              </span>
              <Badge
                variant={isOnTrack ? "success" : isChallenging ? "warning" : "danger"}
                size="sm"
                className="font-mono uppercase font-bold"
              >
                {realityCheck.feasibility}
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-background-card border border-border">
                <span className="text-[10px] uppercase text-foreground-subtle">Available Capacity</span>
                <div className="text-base sm:text-lg font-extrabold text-foreground mt-0.5">
                  {Math.round(realityCheck.available_capacity_hours)} Hours
                </div>
                <span className="text-[10px] text-foreground-subtle">
                  ({realityCheck.weekly_study_hours}h/wk × {realityCheck.target_deadline_weeks} wks)
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-background-card border border-border">
                <span className="text-[10px] uppercase text-foreground-subtle">Estimated Effort</span>
                <div className="text-base sm:text-lg font-extrabold text-rose-500 mt-0.5">
                  {Math.round(realityCheck.estimated_required_hours)} Hours
                </div>
                <span className="text-[10px] text-foreground-subtle">
                  (Incomplete nodes + recovery)
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-background-card border border-border">
                <span className="text-[10px] uppercase text-foreground-subtle">Capacity Difference</span>
                <div className={`text-base sm:text-lg font-extrabold mt-0.5 ${
                  realityCheck.difference_hours >= 0 ? "text-emerald-500" : "text-rose-500"
                }`}>
                  {realityCheck.difference_hours > 0 ? `+${realityCheck.difference_hours}` : realityCheck.difference_hours} Hours
                </div>
                <span className="text-[10px] text-foreground-subtle">
                  {realityCheck.difference_hours >= 0 ? "Comfortable buffer" : "Pacing deficit"}
                </span>
              </div>
            </div>

            <p className="text-xs text-foreground-muted leading-relaxed">
              {realityCheck.explanation}
            </p>
          </div>

          {/* Realistic Adaptation Options */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle font-bold">
              Realistic Calibration Options
            </h4>

            <div className="space-y-3">
              {realityCheck.options.map((option, idx) => {
                const isSelected = selectedOption === option.option_type;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedOption(option.option_type)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                      isSelected
                        ? "bg-emerald-500/10 border-emerald-500 shadow-md shadow-emerald-500/10"
                        : "bg-background-subtle border-border hover:border-emerald-500/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`h-6 w-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                          isSelected ? "bg-emerald-600 text-white" : "bg-background-card border border-border text-foreground-subtle"
                        }`}>
                          {idx + 1}
                        </div>
                        <h5 className="text-xs font-bold text-foreground">{option.title}</h5>
                      </div>

                      <Badge variant="primary" size="sm" className="font-mono">
                        {option.recommended_value}
                      </Badge>
                    </div>

                    <p className="text-xs text-foreground-muted leading-relaxed pl-8">
                      {option.impact_summary}
                    </p>

                    <div className="pt-2 pl-8 flex items-center justify-between">
                      <Button
                        variant={isSelected ? "primary" : "outline"}
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onApplyOption?.(option);
                          onClose();
                        }}
                        className="text-xs gap-1.5"
                      >
                        {isSelected ? <Check className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                        <span>{option.action_label}</span>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-border bg-background-subtle flex items-center justify-between">
          <span className="text-[11px] text-foreground-subtle font-mono">
            Calibrated against active learner telemetry
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="text-xs"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
