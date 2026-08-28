"use client";

import React, { useState } from "react";
import { SkillGapItem } from "@/types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  ArrowUpRight,
  Layers,
  Filter
} from "lucide-react";
import { SkillBrandIcon } from "./ui/SkillBrandIcon";

interface SkillGapMatrixProps {
  gaps: SkillGapItem[];
  onSelectSkill?: (gap: SkillGapItem) => void;
}

export function SkillGapMatrix({ gaps, onSelectSkill }: SkillGapMatrixProps) {
  const [filterSeverity, setFilterSeverity] = useState<string>("ALL");

  const filteredGaps = gaps.filter((g) => {
    if (filterSeverity === "ALL") return true;
    return g.gap_severity === filterSeverity;
  });

  return (
    <div className="space-y-4">
      {/* Category & Severity Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
        <div className="flex items-center gap-1.5 bg-background-subtle p-1 rounded-2xl border border-border text-xs">
          {["ALL", "CRITICAL", "MODERATE", "SATISFIED"].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1 rounded-xl font-semibold transition-all cursor-pointer ${
                filterSeverity === sev
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-foreground-muted hover:text-foreground hover:bg-background-card"
              }`}
            >
              {sev === "ALL" ? "All Competencies" : sev}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono text-foreground-subtle">
          Showing {filteredGaps.length} of {gaps.length} competencies
        </span>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-2xl border border-border bg-background-card shadow-card">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-border bg-background-subtle text-foreground font-mono uppercase font-bold tracking-wider text-[11px]">
              <th className="py-3 px-4">Competency</th>
              <th className="py-3 px-4">Current Level (1-5)</th>
              <th className="py-3 px-4">Target Benchmark</th>
              <th className="py-3 px-4">Delta Gap</th>
              <th className="py-3 px-4">Effective Capability</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredGaps.map((item) => {
              const isCritical = item.gap_severity === "CRITICAL";
              const isModerate = item.gap_severity === "MODERATE";
              const isSatisfied = item.gap_severity === "SATISFIED";

              const currentLvl = Math.max(1, Math.min(5, Math.ceil(item.current_proficiency / 20)));
              const targetLvl = Math.max(1, Math.min(5, Math.ceil(item.required_proficiency / 20)));
              const deltaLvl = Math.max(0, targetLvl - currentLvl);

              return (
                <tr
                  key={item.skill_id}
                  onClick={() => onSelectSkill?.(item)}
                  className="hover:bg-background-subtle/80 transition-colors cursor-pointer group"
                >
                  {/* Competency & Brand Icon */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-xl bg-background-subtle border border-border flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform shadow-xs">
                        <SkillBrandIcon name={item.skill_name} className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                          <span>{item.skill_name}</span>
                          <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
                        </div>
                        <div className="text-[10px] text-foreground-subtle font-mono">
                          {item.category}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Current Level 1-5 */}
                  <td className="py-3.5 px-4 font-mono font-semibold text-foreground">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-lg bg-background-subtle border border-border text-xs font-bold">
                        Lvl {currentLvl}
                      </span>
                      <span className="text-[10px] text-foreground-subtle font-bold">
                        ({Math.round(item.current_proficiency)}%)
                      </span>
                    </div>
                  </td>

                  {/* Target Benchmark Level 1-5 */}
                  <td className="py-3.5 px-4 font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Lvl {targetLvl}
                      </span>
                      <span className="text-[10px] text-foreground-subtle font-bold">
                        ({Math.round(item.required_proficiency)}%)
                      </span>
                    </div>
                  </td>

                  {/* Delta Gap */}
                  <td className="py-3.5 px-4 font-mono font-semibold">
                    {deltaLvl > 0 ? (
                      <span className="text-rose-600 dark:text-rose-400 font-bold">
                        -{deltaLvl} Levels ({Math.round(item.gap_value)}% gap)
                      </span>
                    ) : (
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle className="h-3.5 w-3.5" />
                        <span>Met (0 gap)</span>
                      </span>
                    )}
                  </td>

                  {/* Effective Capability Bar */}
                  <td className="py-3.5 px-4 min-w-[140px]">
                    <div className="space-y-1">
                      <div className="h-2 w-full bg-slate-200 dark:bg-zinc-800 rounded-full overflow-hidden border border-border/80 p-[0.5px]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isSatisfied ? "bg-emerald-500" : isCritical ? "bg-rose-500" : "bg-amber-500"
                          }`}
                          style={{ width: `${item.current_proficiency}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-foreground-subtle">
                        <span>Current: {Math.round(item.current_proficiency)}%</span>
                        <span>Target: {Math.round(item.required_proficiency)}%</span>
                      </div>
                    </div>
                  </td>

                  {/* Severity Badge */}
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={isCritical ? "danger" : isModerate ? "warning" : "success"}
                      size="sm"
                      className="font-bold uppercase font-mono"
                    >
                      {item.gap_severity}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
