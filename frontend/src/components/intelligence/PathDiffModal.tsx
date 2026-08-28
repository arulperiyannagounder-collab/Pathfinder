"use client";

import React from "react";
import { LearningPathDiffResponse } from "@/types/intelligence";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  GitCompare,
  Plus,
  Minus,
  RefreshCw,
  Clock,
  Calendar,
  X,
  Info,
  CheckCircle2
} from "lucide-react";

interface PathDiffModalProps {
  isOpen: boolean;
  onClose: () => void;
  diffData: LearningPathDiffResponse;
}

export function PathDiffModal({
  isOpen,
  onClose,
  diffData,
}: PathDiffModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-background-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-border flex items-center justify-between bg-background-subtle">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <GitCompare className="h-4 w-4" />
              </div>
              <h3 className="text-base font-extrabold text-foreground">
                Learning Path Adaptation Diff
              </h3>
            </div>
            <p className="text-xs text-foreground-muted">
              Explainable record of structural modifications made to your learning DAG.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Timeline & Hour Changes Banner */}
          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-4 rounded-2xl bg-background-subtle border border-border space-y-1">
              <div className="flex items-center gap-1.5 text-foreground-subtle text-[10px] uppercase font-bold">
                <Clock className="h-3.5 w-3.5 text-emerald-500" />
                <span>Estimated Workload Shift</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                {diffData.time_change_hours > 0 ? `+${diffData.time_change_hours}` : diffData.time_change_hours} Hours
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-background-subtle border border-border space-y-1">
              <div className="flex items-center gap-1.5 text-foreground-subtle text-[10px] uppercase font-bold">
                <Calendar className="h-3.5 w-3.5 text-teal-500" />
                <span>Timeline Schedule Shift</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-teal-600 dark:text-teal-400">
                {diffData.timeline_change_weeks > 0 ? `+${diffData.timeline_change_weeks}` : diffData.timeline_change_weeks} Weeks
              </div>
            </div>
          </div>

          {/* Explainability Reason Summary */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
            <span className="text-[10px] font-mono uppercase font-extrabold text-emerald-700 dark:text-emerald-300">
              Why Did Your Roadmap Adapt?
            </span>
            <p className="text-xs text-foreground-muted leading-relaxed">
              {diffData.change_reason_summary}
            </p>
          </div>

          {/* Itemized Diff Ledger */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle font-bold">
              Itemized Modifications
            </h4>

            <div className="space-y-2.5">
              {diffData.diff_items.map((item, idx) => {
                const isAdded = item.change_type === "ADDED";
                const isModified = item.change_type === "MODIFIED";
                const isRemoved = item.change_type === "REMOVED";

                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-background-subtle border border-border space-y-1.5 text-xs font-mono"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`p-1 rounded-md text-[10px] font-extrabold ${
                          isAdded
                            ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                            : isModified
                            ? "bg-amber-500/20 text-amber-500"
                            : "bg-rose-500/20 text-rose-500"
                        }`}>
                          {isAdded ? <Plus className="h-3 w-3 inline" /> : isModified ? <RefreshCw className="h-3 w-3 inline" /> : <Minus className="h-3 w-3 inline" />}
                          {" "}{item.change_type}
                        </span>
                        <span className="font-bold text-foreground">{item.title}</span>
                      </div>
                    </div>

                    <p className="text-foreground-muted text-[11px] font-sans leading-relaxed pl-6">
                      {item.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-border bg-background-subtle flex items-center justify-between">
          <span className="text-[11px] text-foreground-subtle font-mono">
            {diffData.timestamp}
          </span>

          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
            className="text-xs"
          >
            Acknowledge Diff
          </Button>
        </div>
      </div>
    </div>
  );
}
