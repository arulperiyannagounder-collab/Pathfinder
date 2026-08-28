import React, { useState, useEffect } from "react";
import { WhatIfSimulateResponse } from "@/types";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import {
  X,
  Sliders,
  TrendingDown,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  Calendar
} from "lucide-react";

interface WhatIfSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentWeeklyHours: number;
  currentEstimatedWeeks: number;
  onSimulate: (hours: number, months: number) => Promise<WhatIfSimulateResponse | null>;
}

export function WhatIfSimulatorModal({
  isOpen,
  onClose,
  currentWeeklyHours,
  currentEstimatedWeeks,
  onSimulate,
}: WhatIfSimulatorModalProps) {
  const [weeklyHours, setWeeklyHours] = useState<number>(currentWeeklyHours || 10);
  const [targetMonths, setTargetMonths] = useState<number>(6);
  const [simulationResult, setSimulationResult] = useState<WhatIfSimulateResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Debounced real-time simulation whenever sliders move
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await onSimulate(weeklyHours, targetMonths);
        setSimulationResult(res);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [isOpen, weeklyHours, targetMonths, onSimulate]);

  if (!isOpen) return null;

  const handleRunSimulation = async () => {
    setLoading(true);
    try {
      const res = await onSimulate(weeklyHours, targetMonths);
      setSimulationResult(res);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-xs">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                What-If Scenario Simulator
              </h3>
              <p className="text-xs text-slate-500">
                Observe how schedule & constraint changes dynamically reshape your roadmap.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sliders & Controls */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Weekly Study Hours */}
            <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase text-slate-500 font-medium">
                  Weekly Study Hours
                </label>
                <span className="text-base font-bold font-mono text-emerald-700">
                  {weeklyHours} hrs/week
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={40}
                step={1}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>3h (Casual)</span>
                <span>15h (Focused)</span>
                <span>40h (Bootcamp)</span>
              </div>
            </div>

            {/* Target Deadline Months */}
            <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase text-slate-500 font-medium">
                  Target Deadline
                </label>
                <span className="text-base font-bold font-mono text-teal-700">
                  {targetMonths} Months
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={18}
                step={1}
                value={targetMonths}
                onChange={(e) => setTargetMonths(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>2 Months</span>
                <span>6 Months</span>
                <span>18 Months</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              variant="primary"
              size="md"
              onClick={handleRunSimulation}
              loading={loading}
              className="text-xs"
            >
              <Sliders className="h-4 w-4" />
              <span>Simulate Timeline Impact</span>
            </Button>
          </div>

          {/* Simulation Output Card */}
          {simulationResult && (
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-emerald-800 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Simulation Result
                </span>
                <Badge
                  variant={
                    simulationResult.feasibility_status === "ON_TRACK" ||
                    simulationResult.feasibility_status === "ACCELERATED"
                      ? "success"
                      : simulationResult.feasibility_status === "AT_RISK"
                      ? "warning"
                      : "danger"
                  }
                  size="sm"
                >
                  {simulationResult.feasibility_status}
                </Badge>
              </div>

              {/* Weeks Comparison */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">Original Timeline</div>
                  <div className="text-xl font-bold font-mono text-slate-700">
                    {simulationResult.original_estimated_weeks} Weeks
                  </div>
                  <div className="text-[11px] text-slate-500">
                    at {simulationResult.original_weekly_hours} hrs/wk
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-300 shadow-sm">
                  <div className="text-[10px] text-emerald-700 uppercase font-mono font-semibold">Simulated Timeline</div>
                  <div className="text-xl font-bold font-mono text-emerald-700 flex items-center gap-2">
                    {simulationResult.new_estimated_weeks} Weeks
                    {simulationResult.delta_weeks < 0 ? (
                      <TrendingDown className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <TrendingUp className="h-4 w-4 text-amber-600" />
                    )}
                  </div>
                  <div className="text-[11px] text-emerald-800">
                    {Math.abs(simulationResult.delta_weeks)} weeks {simulationResult.delta_weeks < 0 ? "faster" : "longer"}
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                {simulationResult.explanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
