"use client";

import React, { useState } from "react";
import { SkillGapItem } from "@/types";
import { Badge } from "./ui/Badge";
import { ProgressMeter } from "./ui/ProgressMeter";
import { ArrowUpRight, CheckCircle, ShieldAlert, Sparkles, Filter } from "lucide-react";

interface SkillGapMatrixProps {
  gaps: SkillGapItem[];
  onSelectSkill?: (skill: SkillGapItem) => void;
}

export function SkillGapMatrix({ gaps, onSelectSkill }: SkillGapMatrixProps) {
  const [filterSeverity, setFilterSeverity] = useState<string>("ALL");

  const filteredGaps = gaps.filter((g) => {
    if (filterSeverity === "ALL") return true;
    return g.gap_severity === filterSeverity;
  });

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          {["ALL", "CRITICAL", "MODERATE", "SATISFIED"].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                filterSeverity === sev
                  ? "bg-white text-emerald-800 font-semibold shadow-xs border border-slate-200/60"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {sev === "ALL" ? "All Skills" : sev.charAt(0) + sev.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500 font-mono">
          Showing {filteredGaps.length} of {gaps.length}
        </span>
      </div>

      {/* Table / List */}
      <div className="space-y-2.5">
        {filteredGaps.map((item) => {
          const isCritical = item.gap_severity === "CRITICAL";
          const isSatisfied = item.gap_severity === "SATISFIED";

          return (
            <div
              key={item.skill_id}
              onClick={() => onSelectSkill?.(item)}
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center text-xs font-mono font-bold">
                    #{item.priority_rank}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-2">
                      {item.skill_name}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                    </h4>
                    <span className="text-[11px] text-slate-500">{item.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant={isCritical ? "danger" : isSatisfied ? "success" : "warning"}
                    size="sm"
                  >
                    {item.gap_severity}
                  </Badge>
                  {item.importance_weight > 1.2 && (
                    <Badge variant="secondary" size="sm">
                      High Priority
                    </Badge>
                  )}
                </div>
              </div>

              {/* Progress comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <ProgressMeter
                    value={item.current_proficiency}
                    label="Current Capability"
                    variant={isSatisfied ? "emerald" : isCritical ? "rose" : "amber"}
                    size="sm"
                  />
                </div>
                <div>
                  <ProgressMeter
                    value={item.required_proficiency}
                    label="Target Required"
                    variant="teal"
                    size="sm"
                  />
                </div>
              </div>

              {/* Prerequisites & Confidence */}
              <div className="flex items-center justify-between mt-2.5 pt-2 text-[11px] text-slate-500 border-t border-slate-100">
                <div>
                  {item.prerequisites && item.prerequisites.length > 0 ? (
                    <span>Prerequisites: {item.prerequisites.length} required</span>
                  ) : (
                    <span>No prerequisites</span>
                  )}
                </div>
                <div className="font-mono">
                  Evidence Confidence:{" "}
                  <span className="font-semibold text-slate-800">
                    {Math.round(item.confidence_score)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
