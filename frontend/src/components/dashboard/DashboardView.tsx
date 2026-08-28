"use client";

import React, { useState } from "react";
import { CheckCircle2, Target, Compass, ArrowRight, Layers } from "lucide-react";
import { ReadinessCard } from "./ReadinessCard";
import { CurrentMission } from "./CurrentMission";
import { SkillSnapshot } from "./SkillSnapshot";
import { BiggestGaps } from "./BiggestGaps";
import { WeeklyProgress } from "./WeeklyProgress";
import { ActivityTimeline } from "./ActivityTimeline";
import { StrugglingModal } from "./StrugglingModal";
import { Button } from "../ui/Button";
import { demoLearner } from "@/lib/demo-data/learner";
import { GapAnalysisResponse, MilestoneNode } from "@/types";

interface DashboardViewProps {
  onNavigateToRoadmap: () => void;
  onNavigateToSkills: () => void;
  onSelectMilestone?: (milestoneId: string) => void;
  learnerName?: string;
  targetRoleName?: string;
  readinessScore?: number;
  gapAnalysis?: GapAnalysisResponse | null;
  currentMilestone?: MilestoneNode | null;
  onTriggerStruggle?: (milestone: MilestoneNode, reason: string) => void;
  isStrugglingLoading?: boolean;
}

export function DashboardView({
  onNavigateToRoadmap,
  onNavigateToSkills,
  onSelectMilestone,
  learnerName = demoLearner.name,
  targetRoleName = demoLearner.targetRole,
  readinessScore = demoLearner.careerReadinessScore,
  gapAnalysis,
  currentMilestone,
  onTriggerStruggle,
  isStrugglingLoading = false,
}: DashboardViewProps) {
  const [isStruggleOpen, setIsStruggleOpen] = useState(false);
  const [localToast, setLocalToast] = useState<string | null>(null);

  const activeMilestone = currentMilestone || {
    id: "m_dl_foundations",
    node_id: "node_dl_foundations",
    title: "Deep Learning Foundations",
    description: "Multi-layer perceptrons, forward/backward propagation calculus, and activation dynamics.",
    type: "core_skill" as const,
    skills: ["skill_dl", "skill_math"],
    difficulty: "Intermediate" as const,
    estimated_hours: 14,
    status: "IN_PROGRESS" as const,
    order_index: 2,
    prerequisites: ["Python Foundations", "NumPy & Tensors"],
    verification_criteria: [],
    recommended_resources: [],
    is_remediation: false,
  };

  const handleConfirmRecovery = (reason: string) => {
    if (onTriggerStruggle) {
      onTriggerStruggle(activeMilestone, reason);
    } else {
      setLocalToast(
        `Adaptive recovery path inserted for ${activeMilestone.title} (+4.0 hours). Reason: ${reason}`
      );
      setTimeout(() => setLocalToast(null), 6000);
    }
    setIsStruggleOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Local Toast Notification */}
      {localToast && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between shadow-card animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
            <span>{localToast}</span>
          </div>
          <button
            onClick={() => setLocalToast(null)}
            className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-200"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 rounded-2xl bg-background-card border border-border">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
            Good day, {learnerName}
          </h2>
          <p className="text-xs text-foreground-muted mt-0.5 flex items-center gap-1.5">
            <Target className="h-3.5 w-3.5 text-primary" />
            <span>You're building toward <strong className="text-foreground">{targetRoleName}</strong></span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onNavigateToSkills}
            className="text-xs"
          >
            <span>Skill Analysis</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={onNavigateToRoadmap}
            className="text-xs gap-1.5"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Open Roadmap DAG</span>
          </Button>
        </div>
      </div>

      {/* Top Grid: Current Mission & Career Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CurrentMission
            milestone={activeMilestone}
            onContinue={() => {
              if (onSelectMilestone) onSelectMilestone(activeMilestone.node_id || activeMilestone.id);
              onNavigateToRoadmap();
            }}
            onStruggle={() => setIsStruggleOpen(true)}
          />
        </div>

        <div>
          <ReadinessCard
            score={readinessScore}
            targetRole={targetRoleName}
          />
        </div>
      </div>

      {/* Middle Grid: Skill Snapshot & Biggest Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkillSnapshot
          onViewAll={onNavigateToSkills}
          skills={gapAnalysis?.gaps}
        />
        <BiggestGaps
          gaps={gapAnalysis?.critical_gaps && gapAnalysis.critical_gaps.length > 0 ? gapAnalysis.critical_gaps : gapAnalysis?.gaps}
          onSelectGap={(gap) => {
            onNavigateToSkills();
          }}
        />
      </div>

      {/* Bottom Grid: This Week & Path Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeeklyProgress />
        <ActivityTimeline />
      </div>

      {/* Struggling Recovery Modal */}
      <StrugglingModal
        isOpen={isStruggleOpen}
        onClose={() => setIsStruggleOpen(false)}
        milestoneTitle={activeMilestone.title}
        onConfirmRecovery={handleConfirmRecovery}
        isLoading={isStrugglingLoading}
      />
    </div>
  );
}

