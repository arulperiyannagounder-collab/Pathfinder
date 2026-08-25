"use client";

import React, { useState } from "react";
import { MilestoneNode, ResourceItem } from "@/types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import {
  X,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  PlayCircle,
  HelpCircle
} from "lucide-react";

interface MilestoneDrawerProps {
  milestone: MilestoneNode | null;
  onClose: () => void;
  onTriggerStruggle: (milestone: MilestoneNode) => void;
  onSubmitEvidence: (milestone: MilestoneNode, skillId: string, type: string, score?: number) => void;
  onCompleteMilestone: (milestone: MilestoneNode) => void;
  isStrugglingLoading?: boolean;
}

export function MilestoneDrawer({
  milestone,
  onClose,
  onTriggerStruggle,
  onSubmitEvidence,
  onCompleteMilestone,
  isStrugglingLoading = false,
}: MilestoneDrawerProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "resources" | "evidence" | "explain">("overview");

  if (!milestone) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-white border-l border-slate-200 shadow-2xl backdrop-blur-2xl flex flex-col transition-all duration-300">
      
      {/* Drawer Header */}
      <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/70">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge
              variant={
                milestone.status === "COMPLETED"
                  ? "success"
                  : milestone.status === "IN_PROGRESS"
                  ? "primary"
                  : milestone.is_remediation
                  ? "remediation"
                  : "outline"
              }
              size="sm"
            >
              {milestone.status.replace("_", " ")}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-slate-500 font-mono">
              <Clock className="h-3.5 w-3.5 text-emerald-600" />
              <span>{milestone.estimated_hours} Hours</span>
            </div>
          </div>

          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            {milestone.title}
          </h2>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 px-6 bg-white text-xs">
        {[
          { id: "overview", label: "Objective & Skills" },
          { id: "explain", label: "Why Recommended?" },
          { id: "resources", label: `Resources (${milestone.recommended_resources.length})` },
          { id: "evidence", label: `Evidence Criteria (${milestone.verification_criteria.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`py-3 px-3 font-medium transition-all border-b-2 cursor-pointer ${
              activeTab === t.id
                ? "border-emerald-600 text-emerald-700 font-semibold"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Tab 1: Overview */}
        {activeTab === "overview" && (
          <div className="space-y-5">
            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-slate-500 mb-2">
                Milestone Objective
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                {milestone.description}
              </p>
            </div>

            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-slate-500 mb-2">
                Target Competencies
              </h4>
              <div className="flex flex-wrap gap-2">
                {milestone.skills.map((s) => (
                  <div
                    key={s}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-800 font-medium flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span>{s.replace("skill_", "").toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-slate-500 mb-2">
                Prerequisite Dependencies
              </h4>
              {milestone.prerequisites.length > 0 ? (
                <div className="space-y-1.5">
                  {milestone.prerequisites.map((p) => (
                    <div
                      key={p}
                      className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 flex items-center gap-2"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">No prerequisites required.</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Why Recommended? (Explainability Engine) */}
        {activeTab === "explain" && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
              <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm mb-1.5">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                <span>Deterministic Recommendation Rationale</span>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                {milestone.reason?.summary_reason || "Selected to bridge your priority skill gaps and progress towards your target career role."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] uppercase font-mono text-slate-500 mb-1">
                  Direct Skill Match
                </div>
                <div className="text-xs text-slate-800">
                  {milestone.reason?.direct_skill_match || "Matches current priority gap."}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] uppercase font-mono text-slate-500 mb-1">
                  Prerequisite Readiness
                </div>
                <div className="text-xs text-slate-800">
                  {milestone.reason?.prerequisite_fit || "Prerequisites verified."}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] uppercase font-mono text-slate-500 mb-1">
                  Difficulty Calibration
                </div>
                <div className="text-xs text-slate-800">
                  {milestone.reason?.difficulty_fit || "Calibrated to your skill level."}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] uppercase font-mono text-slate-500 mb-1">
                  Time Budget Compatibility
                </div>
                <div className="text-xs text-slate-800">
                  {milestone.reason?.time_fit || "Fits within weekly study budget."}
                </div>
              </div>

              {milestone.reason?.next_dependency && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[11px] uppercase font-mono text-slate-500 mb-1">
                    Downstream Unlocks
                  </div>
                  <div className="text-xs text-slate-800">
                    {milestone.reason.next_dependency}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Recommended Resources */}
        {activeTab === "resources" && (
          <div className="space-y-4">
            {milestone.recommended_resources.map((res) => (
              <div
                key={res.id}
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                      {res.type}
                    </span>
                    <h4 className="text-sm font-semibold text-slate-900 mt-1.5">
                      {res.title}
                    </h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {Math.round((res.recommendation_score || 0.85) * 100)}% Match
                  </span>
                </div>

                <p className="text-xs text-slate-600">
                  {res.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="text-slate-500 font-mono">
                    {res.estimated_hours}h • {res.difficulty}
                  </span>
                  {res.url && (
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      <span>Open Resource</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Evidence Criteria */}
        {activeTab === "evidence" && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900">
              Complete the verification criteria below to prove competence and boost your skill confidence score.
            </div>

            {milestone.verification_criteria.map((crit, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white border border-slate-200 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <h5 className="text-xs font-bold text-slate-800 font-mono uppercase">
                      {crit.type}: {crit.title}
                    </h5>
                  </div>
                  {crit.completed ? (
                    <Badge variant="success" size="sm">Verified</Badge>
                  ) : (
                    <Badge variant="outline" size="sm">Pending</Badge>
                  )}
                </div>

                {crit.description && (
                  <p className="text-xs text-slate-600">
                    {crit.description}
                  </p>
                )}

                {!crit.completed && (
                  <div className="pt-2 border-t border-slate-100 flex justify-end">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        onSubmitEvidence(
                          milestone,
                          milestone.skills[0] || "skill_python",
                          crit.type,
                          88.0
                        )
                      }
                      className="text-xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Submit & Verify Evidence (88%)</span>
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drawer Footer Actions */}
      <div className="p-6 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
        {/* "I'm Struggling" Adaptive Recovery Button */}
        <Button
          variant="danger"
          size="sm"
          onClick={() => onTriggerStruggle(milestone)}
          loading={isStrugglingLoading}
          className="text-xs gap-1.5"
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>I'm Struggling</span>
        </Button>

        {milestone.status !== "COMPLETED" ? (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onCompleteMilestone(milestone)}
            className="text-xs gap-1.5"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Mark Completed</span>
          </Button>
        ) : (
          <Badge variant="success" size="md">
            Milestone Mastered
          </Badge>
        )}
      </div>
    </div>
  );
}
