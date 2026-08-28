"use client";

import React from "react";
import { LearnerProfile } from "@/lib/demo-data/learner";
import { GapAnalysisResponse, MilestoneNode } from "@/types";
import {
  PathHealthResponse,
  BottleneckItem,
  NextBestActionResponse,
  GoalRealityCheckResponse,
  MissedTimeRecoveryResponse,
  LearningPathDiffResponse
} from "@/types/intelligence";
import {
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Layers,
  ArrowRight,
  ExternalLink,
  Zap,
  Target,
  BookOpen,
  Award,
  LogIn,
  ShieldCheck,
  ChevronRight,
  Activity,
  Flame,
  RotateCcw,
  GitCompare,
  Sliders
} from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { SkillBrandIcon } from "../ui/SkillBrandIcon";
import { PathHealthCard } from "../intelligence/PathHealthCard";
import { BottleneckBanner } from "../intelligence/BottleneckBanner";
import { NextBestActionCard } from "../intelligence/NextBestActionCard";

interface OverviewDashboardProps {
  learner: LearnerProfile;
  gapAnalysis: GapAnalysisResponse | null;
  currentMilestone: MilestoneNode | null;
  pathHealth?: PathHealthResponse;
  bottleneck?: BottleneckItem;
  nextAction?: NextBestActionResponse;
  onNavigateToRoadmap: () => void;
  onNavigateToSkills: () => void;
  onSelectMilestone: (milestoneId: string) => void;
  onTriggerStruggle: (milestone: MilestoneNode, reason?: string) => void;
  onSubmitEvidenceOpen: (milestone: MilestoneNode) => void;
  onOpenAuth?: () => void;
  onOpenRealityCheck?: () => void;
  onOpenRecoveryPlanner?: () => void;
  onOpenPathDiff?: () => void;
  onFixBottleneck?: (bottleneck: BottleneckItem) => void;
  onSimulateDelay?: (bottleneck: BottleneckItem) => void;
  onExecuteNextAction?: (action: NextBestActionResponse) => void;
  isStrugglingLoading?: boolean;
}

export function OverviewDashboard({
  learner,
  gapAnalysis,
  currentMilestone,
  pathHealth,
  bottleneck,
  nextAction,
  onNavigateToRoadmap,
  onNavigateToSkills,
  onSelectMilestone,
  onTriggerStruggle,
  onSubmitEvidenceOpen,
  onOpenAuth,
  onOpenRealityCheck,
  onOpenRecoveryPlanner,
  onOpenPathDiff,
  onFixBottleneck,
  onSimulateDelay,
  onExecuteNextAction,
  isStrugglingLoading = false,
}: OverviewDashboardProps) {
  const readinessScore = gapAnalysis?.readiness?.overall_readiness || learner.careerReadinessScore;
  const criticalGapsCount = gapAnalysis?.critical_gaps?.length || learner.criticalGapsCount;

  // Active milestone to display in the Active Focus card
  const activeTitle = currentMilestone?.title || learner.activeFocusTitle;
  const activeHours = currentMilestone?.estimated_hours || 12;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* 🚀 Hero Banner: Hello, Learner & Trajectory */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-emerald-800 bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 text-white shadow-2xl border border-emerald-500/30">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-400/20 via-teal-500/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                🚀 Hello, {learner.name}!
              </span>
              <Badge variant="success" size="sm" className="bg-white/20 text-white border-white/30 backdrop-blur-md">
                {learner.college}
              </Badge>
              {onOpenAuth && (
                <button
                  onClick={onOpenAuth}
                  className="text-xs px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold border border-white/25 transition-all cursor-pointer inline-flex items-center gap-1.5 shadow-xs hover:scale-105"
                  title="Switch student profile or sign in"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Switch Persona</span>
                </button>
              )}
            </div>
            
            <p className="text-emerald-100 text-sm sm:text-base font-medium flex items-center gap-2">
              <span className="text-emerald-200/80">Target Role:</span>
              <strong className="text-white font-bold bg-white/10 px-3 py-0.5 rounded-xl border border-white/15">
                {learner.targetRole}
              </strong>
            </p>
          </div>

          {/* Trajectory & Intelligence Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-3 bg-white/10 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-white/20 text-xs sm:text-sm font-mono shadow-inner">
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-emerald-300 animate-pulse" />
                <span><strong className="text-white font-bold">{learner.weeklyAvailabilityHours} hrs/wk</strong></span>
              </div>
              <span className="text-white/40 hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <Target className="h-4 w-4 text-teal-300" />
                <span><strong className="text-white font-bold">{learner.timelineWeeks} Wks Goal</strong></span>
              </div>
            </div>

            {onOpenRecoveryPlanner && (
              <button
                onClick={onOpenRecoveryPlanner}
                className="px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                title="Open Missed Time Recovery Planner"
              >
                <RotateCcw className="h-3.5 w-3.5 text-slate-950" />
                <span>Recovery Plan</span>
              </button>
            )}

            {onOpenPathDiff && (
              <button
                onClick={onOpenPathDiff}
                className="px-3.5 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white border border-white/30 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                title="View Learning Path Diff"
              >
                <GitCompare className="h-3.5 w-3.5 text-emerald-300" />
                <span>Path Diff</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 📊 Summary Metrics Strip: [ Readiness ] | [ Timeline ] | [ Critical Gaps ] | [ Milestones ] */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* Metric 1: Readiness -> Click navigates to Skills */}
        <div
          onClick={onNavigateToSkills}
          className="glass-card p-5 rounded-3xl group cursor-pointer border border-border hover:border-emerald-500/50 transition-all shadow-card"
        >
          <div className="flex items-center justify-between text-foreground-subtle text-[11px] font-mono uppercase font-semibold">
            <span>Readiness Score</span>
            <div className="h-7 w-7 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
              {Math.round(readinessScore)}%
            </span>
            <span className="text-xs text-foreground-muted font-medium">Verified</span>
          </div>
          <p className="text-[11px] text-foreground-subtle mt-2 flex items-center justify-between">
            <span className="group-hover:text-emerald-500 transition-colors">View Radar Chart</span>
            <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0 text-emerald-500" />
          </p>
        </div>

        {/* Metric 2: Estimated Weeks Left -> Click navigates to Roadmap */}
        <div
          onClick={onNavigateToRoadmap}
          className="glass-card p-5 rounded-3xl group cursor-pointer border border-border hover:border-teal-500/50 transition-all shadow-card"
        >
          <div className="flex items-center justify-between text-foreground-subtle text-[11px] font-mono uppercase font-semibold">
            <span>Timeline</span>
            <div className="h-7 w-7 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-teal-600 dark:text-teal-400">
              {learner.weeksRemaining}
            </span>
            <span className="text-xs text-foreground-muted font-medium">Weeks Left</span>
          </div>
          <p className="text-[11px] text-foreground-subtle mt-2 flex items-center justify-between">
            <span className="group-hover:text-teal-500 transition-colors">Inspect Schedule</span>
            <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0 text-teal-500" />
          </p>
        </div>

        {/* Metric 3: Critical Gaps -> Click navigates to Skills */}
        <div
          onClick={onNavigateToSkills}
          className="glass-card p-5 rounded-3xl group cursor-pointer border border-border hover:border-rose-500/50 transition-all shadow-card"
        >
          <div className="flex items-center justify-between text-foreground-subtle text-[11px] font-mono uppercase font-semibold">
            <span>Critical Gaps</span>
            <div className="h-7 w-7 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <AlertTriangle className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-rose-500">
              {criticalGapsCount}
            </span>
            <span className="text-xs text-foreground-muted font-medium">Gaps Remaining</span>
          </div>
          <p className="text-[11px] text-foreground-subtle mt-2 flex items-center justify-between">
            <span className="group-hover:text-rose-500 transition-colors">Bridge Priority Gaps</span>
            <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0 text-rose-500" />
          </p>
        </div>

        {/* Metric 4: Milestones Progress -> Click navigates to Roadmap */}
        <div
          onClick={onNavigateToRoadmap}
          className="glass-card p-5 rounded-3xl group cursor-pointer border border-border hover:border-emerald-500/50 transition-all shadow-card"
        >
          <div className="flex items-center justify-between text-foreground-subtle text-[11px] font-mono uppercase font-semibold">
            <span>Milestones</span>
            <div className="h-7 w-7 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-foreground">
              {learner.completedMilestonesCount}/{learner.totalMilestonesCount}
            </span>
            <span className="text-xs text-foreground-muted font-medium">Mastered</span>
          </div>
          <p className="text-[11px] text-foreground-subtle mt-2 flex items-center justify-between">
            <span className="group-hover:text-emerald-500 transition-colors">Open DAG Graph</span>
            <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0 text-emerald-500" />
          </p>
        </div>
      </div>

      {/* 🧭 INTELLIGENCE LAYER: Path Health Card & Best Next Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          {pathHealth && (
            <PathHealthCard
              health={pathHealth}
              onOpenRealityCheck={onOpenRealityCheck}
            />
          )}
        </div>

        <div className="lg:col-span-6">
          {nextAction && (
            <NextBestActionCard
              action={nextAction}
              onExecuteAction={onExecuteNextAction}
            />
          )}
        </div>
      </div>

      {/* ⚠️ INTELLIGENCE LAYER: Primary Bottleneck Detected Banner */}
      {bottleneck && (
        <BottleneckBanner
          bottleneck={bottleneck}
          onFixBottleneck={onFixBottleneck}
          onSimulateDelay={onSimulateDelay}
          onViewImpactInRoadmap={() => onNavigateToRoadmap()}
        />
      )}

      {/* 🎯 Main 2-Column Section: Active Focus Card & Priority Skill Gaps List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Column (7 cols): Active Focus Card */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-background-card border border-emerald-500/30 shadow-card space-y-5 backdrop-blur-md relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-extrabold uppercase">
                    ACTIVE MISSION
                  </span>
                  <span className="text-xs font-mono text-foreground-subtle font-semibold">
                    {learner.activePhase}
                  </span>
                </div>
                <h3 className="text-base sm:text-xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
                  <span>{activeTitle}</span>
                </h3>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background-subtle border border-border text-xs font-mono text-foreground-muted font-semibold self-start sm:self-auto">
                <Clock className="h-3.5 w-3.5 text-emerald-500" />
                <span>{activeHours} Hours</span>
              </div>
            </div>

            {/* Deliverables & Video Labs with Icons */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle font-bold flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-emerald-500" />
                <span>Verification Deliverables & Evidence Criteria</span>
              </h4>

              <div className="space-y-2">
                {learner.activeFocusDeliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-background-subtle border border-border text-xs text-foreground font-medium group hover:border-emerald-500/40 transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="h-6 w-6 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-bold font-mono">
                        {idx + 1}
                      </div>
                      <span>{item}</span>
                    </div>

                    <Badge variant="outline" size="sm" className="font-mono text-[10px]">
                      Required
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar: Struggle, Submit Evidence, Inspect in DAG */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const targetM = currentMilestone || ({
                    id: "node_la",
                    node_id: "node_la",
                    title: activeTitle,
                    description: "Linear Algebra & SVD Foundations",
                    type: "core_skill",
                    skills: ["skill_linear_algebra"],
                    difficulty: "Intermediate",
                    estimated_hours: 12,
                    status: "IN_PROGRESS",
                    order_index: 0,
                    prerequisites: [],
                    verification_criteria: [],
                    recommended_resources: [],
                  } as any);
                  onTriggerStruggle(targetM, "Need conceptual breakdown of matrix decomposition & eigenvectors");
                }}
                disabled={isStrugglingLoading}
                className="text-xs gap-1.5 rounded-xl border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10"
              >
                <Zap className="h-3.5 w-3.5" />
                <span>I'm Struggling on this</span>
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onNavigateToRoadmap}
                  className="text-xs gap-1 rounded-xl"
                >
                  <Layers className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Inspect in DAG</span>
                </Button>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    const targetM = currentMilestone || ({
                      id: "node_la",
                      node_id: "node_la",
                      title: activeTitle,
                      description: "Linear Algebra & SVD Foundations",
                      type: "core_skill",
                      skills: ["skill_linear_algebra"],
                      difficulty: "Intermediate",
                      estimated_hours: 12,
                      status: "IN_PROGRESS",
                      order_index: 0,
                      prerequisites: [],
                      verification_criteria: [],
                      recommended_resources: [],
                    } as any);
                    onSubmitEvidenceOpen(targetM);
                  }}
                  className="text-xs gap-1.5 rounded-xl shadow-md shadow-emerald-600/20"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Submit Evidence</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Priority Skill Gaps List with Official Tech Brand Icons */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-background-card border border-border shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
                  <Flame className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-extrabold text-foreground tracking-tight">
                  Priority Competency Gaps
                </h3>
              </div>
              <button
                onClick={onNavigateToSkills}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Full Matrix</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            {/* Priority Skill Gaps Items with Real Brand SVGs */}
            <div className="space-y-3">
              {learner.priorityGaps.map((gap, idx) => (
                <div
                  key={idx}
                  onClick={onNavigateToSkills}
                  className="p-4 rounded-2xl bg-background-subtle border border-border space-y-2.5 hover:border-emerald-500/40 hover:shadow-card transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-xl bg-background-card border border-border flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform shadow-xs">
                        <SkillBrandIcon skillName={gap.skillName} className="h-5 w-5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {gap.skillName}
                        </h5>
                        <span className="text-[10px] text-foreground-subtle font-mono">
                          {gap.category}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant={gap.severity === "CRITICAL" ? "danger" : gap.severity === "MODERATE" ? "warning" : "success"}
                      size="sm"
                    >
                      {gap.severity}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-foreground-muted">
                      Current: <strong className="text-foreground font-bold">Lvl {gap.currentLevel} / 5</strong>
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      Target: Lvl {gap.targetLevel}
                    </span>
                  </div>

                  {/* Level 1-5 Segmented Progress Bar */}
                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((lvl) => {
                      const isCurrent = lvl <= gap.currentLevel;
                      const isTarget = lvl <= gap.targetLevel;
                      return (
                        <div
                          key={lvl}
                          className={`h-2 rounded-full transition-all ${
                            isCurrent
                              ? gap.severity === "CRITICAL"
                                ? "bg-rose-500"
                                : "bg-emerald-500"
                              : isTarget
                              ? "bg-emerald-500/25 border border-emerald-500/40"
                              : "bg-border"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
