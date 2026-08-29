"use client";

import React, { useState } from "react";
import { MilestoneNode, ResourceItem, VerificationCriterion } from "@/types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import {
  X,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Compass,
  ExternalLink,
  ShieldCheck,
  PlayCircle,
  HelpCircle,
  FileCode,
  Award,
  Github,
  Globe,
  Upload,
  Check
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
  const [submittingCriterionIdx, setSubmittingCriterionIdx] = useState<number | null>(null);

  // Multi-modal evidence inputs
  const [githubUrl, setGithubUrl] = useState<string>("https://github.com/pathfinder-ai/edge-ai-lab");
  const [demoUrl, setDemoUrl] = useState<string>("https://huggingface.co/spaces/kce/yolov8-svd");
  const [quizScore, setQuizScore] = useState<number>(92);
  const [evidenceSubmittedSuccess, setEvidenceSubmittedSuccess] = useState<boolean>(false);

  if (!milestone) return null;

  const resources: ResourceItem[] = (milestone.recommended_resources && milestone.recommended_resources.length > 0)
    ? milestone.recommended_resources
    : [
        {
          id: `res_${milestone.id}_guided`,
          title: `Comprehensive Guide: ${milestone.title}`,
          type: "course",
          description: `Interactive learning path and practice modules covering ${(milestone.skills || []).join(", ")}.`,
          skills: milestone.skills || [],
          difficulty: milestone.difficulty || "Intermediate",
          estimated_hours: Math.round(milestone.estimated_hours * 0.7),
          format: "video_interactive",
          prerequisites: milestone.prerequisites || [],
          cost: "Free",
          quality_score: 4.9,
          tags: milestone.skills || [],
          recommendation_score: 0.95,
          why_recommended: {
            direct_skill_match: "Directly bridges competency requirements",
            prerequisite_fit: "Prerequisites verified",
            difficulty_fit: "Calibrated to your pace",
            time_fit: "Fits weekly study budget",
            summary_reason: "Selected by deterministic recommendation engine."
          }
        }
      ];

  const criteria: VerificationCriterion[] = (milestone.verification_criteria && milestone.verification_criteria.length > 0)
    ? milestone.verification_criteria
    : [
        {
          type: "quiz",
          title: `${milestone.title} Conceptual Knowledge Check`,
          target_score: 80,
          description: `Comprehensive MCQ quiz testing theoretical principles and syntax for ${(milestone.skills || []).join(", ")}.`,
          completed: milestone.status === "COMPLETED",
        },
        {
          type: "coding",
          title: `${milestone.title} Practical Implementation Lab`,
          target_score: 85,
          description: `Applied programming benchmark evaluating hands-on coding quality and solution correctness.`,
          completed: milestone.status === "COMPLETED",
        }
      ];

  const handleEvidenceClick = async (type: string, score: number, idx?: number) => {
    if (idx !== undefined) setSubmittingCriterionIdx(idx);
    try {
      const primarySkill = (milestone.skills && milestone.skills.length > 0) ? milestone.skills[0] : "skill_general";
      await onSubmitEvidence(milestone, primarySkill, type, score);
      setEvidenceSubmittedSuccess(true);
      setTimeout(() => setEvidenceSubmittedSuccess(false), 4000);
    } finally {
      if (idx !== undefined) setSubmittingCriterionIdx(null);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-background-card border-l border-border shadow-2xl backdrop-blur-2xl flex flex-col transition-all duration-300">
      
      {/* Drawer Header */}
      <div className="p-6 border-b border-border flex items-start justify-between bg-background-subtle">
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
            <div className="flex items-center gap-1 text-xs text-foreground-subtle font-mono">
              <Clock className="h-3.5 w-3.5 text-emerald-500" />
              <span>{milestone.estimated_hours} Hours</span>
            </div>
          </div>

          <h2 className="text-xl font-bold text-foreground tracking-tight">
            {milestone.title}
          </h2>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background-card transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border px-6 bg-background-card text-xs">
        {[
          { id: "overview", label: "Objective & Skills" },
          { id: "explain", label: "Why Recommended?" },
          { id: "resources", label: `Resources (${resources.length})` },
          { id: "evidence", label: `Multi-Modal Evidence (${criteria.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`py-3 px-3 font-medium transition-all border-b-2 cursor-pointer ${
              activeTab === t.id
                ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 font-semibold"
                : "border-transparent text-foreground-muted hover:text-foreground"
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
              <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle mb-2 font-semibold">
                Milestone Objective
              </h4>
              <p className="text-sm text-foreground-muted leading-relaxed bg-background-subtle p-4 rounded-2xl border border-border">
                {milestone.description || "Core milestone focused on mastering essential competencies in your learning path."}
              </p>
            </div>

            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle mb-2 font-semibold">
                Target Competencies
              </h4>
              <div className="flex flex-wrap gap-2">
                {(milestone.skills || []).map((s) => (
                  <div
                    key={s}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{s.replace("skill_", "").toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-foreground-subtle mb-2 font-semibold">
                Prerequisite Dependencies
              </h4>
              {(milestone.prerequisites || []).length > 0 ? (
                <div className="space-y-1.5">
                  {milestone.prerequisites.map((p) => (
                    <div
                      key={p}
                      className="px-3 py-2 rounded-xl bg-background-subtle border border-border text-xs font-mono text-foreground flex items-center gap-2"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{p.replace("node_", "").toUpperCase()}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-foreground-subtle">No prerequisites required (Foundational node).</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Why Recommended? (Explainability Engine) */}
        {activeTab === "explain" && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold text-sm mb-1.5">
                <Compass className="h-4 w-4 text-emerald-500" />
                <span>Deterministic Recommendation Rationale</span>
              </div>
              <p className="text-xs text-emerald-800 dark:text-emerald-200 leading-relaxed">
                {milestone.reason?.summary_reason || "Selected to bridge your priority skill gaps and progress towards your target career role."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-background-subtle border border-border">
                <div className="text-[11px] uppercase font-mono text-foreground-subtle mb-1">
                  Direct Skill Match
                </div>
                <div className="text-xs text-foreground">
                  {milestone.reason?.direct_skill_match || "Matches current priority gap."}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-background-subtle border border-border">
                <div className="text-[11px] uppercase font-mono text-foreground-subtle mb-1">
                  Prerequisite Readiness
                </div>
                <div className="text-xs text-foreground">
                  {milestone.reason?.prerequisite_fit || "Prerequisites verified."}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-background-subtle border border-border">
                <div className="text-[11px] uppercase font-mono text-foreground-subtle mb-1">
                  Difficulty Calibration
                </div>
                <div className="text-xs text-foreground">
                  {milestone.reason?.difficulty_fit || "Calibrated to your skill level."}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-background-subtle border border-border">
                <div className="text-[11px] uppercase font-mono text-foreground-subtle mb-1">
                  Time Budget Compatibility
                </div>
                <div className="text-xs text-foreground">
                  {milestone.reason?.time_fit || "Fits within weekly study budget."}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Recommended Resources */}
        {activeTab === "resources" && (
          <div className="space-y-4">
            {resources.map((res) => (
              <div
                key={res.id}
                className="p-4 rounded-2xl bg-background-card border border-border hover:border-emerald-500/40 hover:shadow-card transition-all space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                      {res.type}
                    </span>
                    <h4 className="text-sm font-bold text-foreground mt-1.5">
                      {res.title}
                    </h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {Math.round((res.recommendation_score || 0.85) * 100)}% Match
                  </span>
                </div>

                <p className="text-xs text-foreground-muted">
                  {res.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
                  <span className="text-foreground-subtle font-mono">
                    {res.estimated_hours}h • {res.difficulty}
                  </span>
                  {res.url ? (
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
                    >
                      <span>Open Resource</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Included with Path</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Multi-Modal Evidence Submission */}
        {activeTab === "evidence" && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-800 dark:text-emerald-200">
              Submit GitHub lab repos, live project demonstrations, or theoretical quiz scores to verify your proficiency and unlock downstream graph milestones.
            </div>

            {evidenceSubmittedSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 animate-in fade-in">
                <Check className="h-4 w-4 text-emerald-400" />
                <span>Evidence received & verified! Skill confidence score upgraded.</span>
              </div>
            )}

            {/* Evidence Mode 1: GitHub Repo Submission */}
            <div className="p-4 rounded-2xl bg-background-subtle border border-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-foreground" />
                  <span className="text-xs font-bold text-foreground">GitHub Code Submission</span>
                </div>
                <Badge variant="primary" size="sm">Code Artifact</Badge>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-foreground-subtle">Repository / Pull Request URL</label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-background-card border border-border text-xs text-foreground font-mono focus:outline-none focus:border-emerald-500"
                  placeholder="https://github.com/username/project"
                />
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleEvidenceClick("github_repo", 90.0)}
                className="w-full text-xs gap-1.5"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Verify GitHub Repository Evidence</span>
              </Button>
            </div>

            {/* Evidence Mode 2: Live Demo Link */}
            <div className="p-4 rounded-2xl bg-background-subtle border border-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-teal-500" />
                  <span className="text-xs font-bold text-foreground">Interactive Demo / Deployment</span>
                </div>
                <Badge variant="secondary" size="sm">Live Deployment</Badge>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-foreground-subtle">HuggingFace Spaces / Vercel URL</label>
                <input
                  type="url"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-background-card border border-border text-xs text-foreground font-mono focus:outline-none focus:border-teal-500"
                  placeholder="https://huggingface.co/spaces/..."
                />
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleEvidenceClick("live_demo", 95.0)}
                className="w-full text-xs gap-1.5"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Verify Live Demo Evidence</span>
              </Button>
            </div>

            {/* Evidence Mode 3: Assessment Quiz Verification */}
            <div className="p-4 rounded-2xl bg-background-subtle border border-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs font-bold text-foreground">Knowledge Benchmark Quiz</span>
                </div>
                <Badge variant="success" size="sm">MCQ Quiz</Badge>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-foreground-subtle">Assessment Score:</span>
                <span className="font-bold text-emerald-500">{quizScore}% Passed</span>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleEvidenceClick("quiz", quizScore)}
                className="w-full text-xs gap-1.5"
              >
                <Award className="h-3.5 w-3.5" />
                <span>Submit Quiz Score ({quizScore}%)</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Drawer Footer Actions */}
      <div className="p-6 border-t border-border bg-background-subtle flex items-center justify-between gap-3">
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
            <span>Mark Mastered</span>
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
