"use client";

import React, { useState } from "react";
import { MissedTimeRecoveryResponse, RecoveryStrategy } from "@/types/intelligence";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  RotateCcw,
  Clock,
  AlertTriangle,
  CheckCircle2,
  X,
  ArrowRight,
  TrendingUp,
  Sliders,
  Check,
  ShieldCheck,
  Zap
} from "lucide-react";

interface RecoveryPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  recoveryData: MissedTimeRecoveryResponse;
  onApplyStrategy: (strategy: RecoveryStrategy) => void;
}

export function RecoveryPlannerModal({
  isOpen,
  onClose,
  recoveryData,
  onApplyStrategy,
}: RecoveryPlannerModalProps) {
  const [selectedStrategyId, setSelectedStrategyId] = useState<string>(
    recoveryData.recommended_strategy_id || "strat_balanced"
  );
  const [isApplying, setIsApplying] = useState(false);

  if (!isOpen) return null;

  const activeStrategy = recoveryData.strategies.find((s) => s.strategy_id === selectedStrategyId) || recoveryData.strategies[0];

  const handleApply = async () => {
    if (!activeStrategy) return;
    setIsApplying(true);
    try {
      await onApplyStrategy(activeStrategy);
      onClose();
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-background-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-border flex items-center justify-between bg-background-subtle">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                <RotateCcw className="h-4 w-4" />
              </div>
              <h3 className="text-base font-extrabold text-foreground">
                Adaptive Missed Time Recovery Planner
              </h3>
            </div>
            <p className="text-xs text-foreground-muted">
              Choose an adaptive strategy to resolve learning pace deficits without losing milestone momentum.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Missed Time Summary Banner */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-amber-600 dark:text-amber-400">
                  Weekly Deficit Detected
                </span>
                <div className="text-sm font-extrabold text-foreground">
                  {recoveryData.completed_hours_this_week}h Completed / {recoveryData.weekly_target_hours}h Target
                </div>
              </div>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-background-card border border-border font-mono text-xs">
              <span className="text-foreground-subtle text-[10px] uppercase block">Missed Deficit</span>
              <span className="text-rose-500 font-extrabold text-sm">-{recoveryData.missed_hours} Hours</span>
            </div>
          </div>

          {/* Strategy Comparison Grid / Table */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle font-bold">
              Available Recovery Strategies
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recoveryData.strategies.map((strat) => {
                const isSelected = selectedStrategyId === strat.strategy_id;
                const isRecommended = strat.strategy_id === recoveryData.recommended_strategy_id;

                return (
                  <div
                    key={strat.strategy_id}
                    onClick={() => setSelectedStrategyId(strat.strategy_id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? "bg-emerald-500/10 border-emerald-500 shadow-md shadow-emerald-500/10"
                        : "bg-background-subtle border-border hover:border-emerald-500/40"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h5 className="text-xs sm:text-sm font-extrabold text-foreground">{strat.title}</h5>
                            {isRecommended && (
                              <Badge variant="primary" size="sm" className="text-[9px] font-mono">
                                RECOMMENDED
                              </Badge>
                            )}
                          </div>
                          <span className="text-[11px] text-foreground-subtle">{strat.tagline}</span>
                        </div>

                        <div className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-emerald-600 border-emerald-600 text-white" : "border-border bg-background-card"
                        }`}>
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                      </div>

                      <p className="text-xs text-foreground-muted leading-relaxed">
                        {strat.explanation}
                      </p>

                      {strat.scope_change && (
                        <div className="p-2 rounded-lg bg-background-card border border-border text-[11px] font-mono text-amber-600 dark:text-amber-400">
                          {strat.scope_change}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 border-t border-border/80 flex items-center justify-between text-xs font-mono">
                      <span className="text-foreground-subtle">Commitment:</span>
                      <span className="font-extrabold text-foreground">{strat.new_weekly_commitment} hrs/wk</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strategy Impact Summary */}
          {activeStrategy && (
            <div className="p-4 rounded-2xl bg-background-subtle border border-border space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Selected Strategy Impact: {activeStrategy.title}</span>
              </div>
              <p className="text-foreground-muted leading-relaxed">
                Applying this strategy will calibrate your weekly target to <strong>{activeStrategy.new_weekly_commitment} hrs/week</strong> and maintain your projected timeline at <strong>{activeStrategy.new_projected_completion_weeks} weeks</strong>.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-border bg-background-subtle flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="text-xs"
          >
            Cancel
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleApply}
            disabled={isApplying}
            className="text-xs gap-1.5"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Apply {activeStrategy.title}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
