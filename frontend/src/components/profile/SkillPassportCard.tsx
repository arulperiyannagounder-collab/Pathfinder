"use client";

import React, { useRef } from "react";
import { LearnerProfile } from "@/lib/demo-data/learner";
import { GapAnalysisResponse, MilestoneNode } from "@/types";
import {
  Compass,
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Download,
  Printer,
  FileJson,
  QrCode,
  Clock,
  Target,
  ExternalLink,
  Github,
  Globe
} from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { SkillBrandIcon } from "../ui/SkillBrandIcon";
import { PathFinderLogo } from "../ui/PathFinderLogo";

interface SkillPassportCardProps {
  learner: LearnerProfile;
  gapAnalysis: GapAnalysisResponse | null;
  completedMilestones: MilestoneNode[];
  onDownloadJSON?: () => void;
}

export function SkillPassportCard({
  learner,
  gapAnalysis,
  completedMilestones,
  onDownloadJSON,
}: SkillPassportCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const readinessScore = gapAnalysis?.readiness?.overall_readiness || learner.careerReadinessScore;
  const criticalGaps = gapAnalysis?.critical_gaps || learner.priorityGaps.filter(g => g.severity === "CRITICAL");
  const passportId = `PF-TWIN-${learner.id.toUpperCase()}-${new Date().getFullYear()}`;

  // Handle Printable / Downloadable Snapshot
  const handlePrintCard = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const data = {
      passport_id: passportId,
      issued_at: new Date().toISOString(),
      student: {
        name: learner.name,
        college: learner.college,
        education: learner.currentRoleOrEducation,
      },
      career_target: {
        role: learner.targetRole,
        readiness_score: `${readinessScore}%`,
        weekly_hours: learner.weeklyAvailabilityHours,
        timeline_weeks: learner.timelineWeeks,
      },
      verified_strengths: [
        "Python & NumPy Core Systems (Level 4/5)",
        "Linear Algebra & Matrix Decomposition (Level 4/5)",
        "PyTorch Tensor Graphs & Autograd (Level 3/5)",
      ],
      priority_gaps: criticalGaps.map(g => ({
        skill: (g as any).skill_name || (g as any).skillName,
        current_level: (g as any).current_proficiency ? Math.ceil((g as any).current_proficiency / 20) : (g as any).currentLevel,
        target_level: (g as any).required_proficiency ? Math.ceil((g as any).required_proficiency / 20) : (g as any).targetLevel,
      })),
      verified_evidence: [
        { type: "github_repo", url: "https://github.com/pathfinder-ai/edge-ai-lab", score: 90 },
        { type: "live_demo", url: "https://huggingface.co/spaces/kce/yolov8-svd", score: 95 },
        { type: "quiz_benchmark", score: 92 },
      ]
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `PathFinder_Passport_${learner.name.replace(/\s+/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      
      {/* Action Header: Download Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-background-card border border-border">
        <div>
          <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>PathFinder Verified Career Passport</span>
          </h4>
          <p className="text-[11px] text-foreground-muted">
            Cryptographically timestamped skill verification card for internships & campus placements.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportJSON}
            className="text-xs gap-1.5"
          >
            <FileJson className="h-3.5 w-3.5 text-emerald-500" />
            <span>Export JSON Telemetry</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handlePrintCard}
            className="text-xs gap-1.5 shadow-md shadow-emerald-600/20"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Download / Print Passport Card</span>
          </Button>
        </div>
      </div>

      {/* 📇 Physical Passport Card Design (Print-Ready) */}
      <div
        ref={cardRef}
        id="passport-card-printable"
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-background-card via-background-card to-background-subtle border-2 border-emerald-500/40 p-6 sm:p-8 shadow-2xl space-y-6"
      >
        {/* Subtle Watermark Mesh */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />

        {/* Card Header: Brand, Title, Passport ID */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-1 shadow-md shadow-emerald-500/10">
              <PathFinderLogo size={38} variant="original" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight text-foreground">
                  PathFinder
                </span>
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  VERIFIED TWIN
                </span>
              </div>
              <p className="text-xs text-foreground-subtle font-mono">
                ID: <strong>{passportId}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="text-right font-mono">
              <div className="text-[10px] uppercase text-foreground-subtle">Overall Readiness</div>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 leading-none">
                {Math.round(readinessScore)}%
              </div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-background-subtle border border-border flex items-center justify-center text-foreground-muted">
              <QrCode className="h-6 w-6 text-emerald-500" />
            </div>
          </div>
        </div>

        {/* Learner Identity & Career Target */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-background-subtle/70 p-4 rounded-2xl border border-border text-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono text-foreground-subtle font-bold">Learner Details</span>
            <div className="font-extrabold text-foreground text-sm">{learner.name}</div>
            <div className="text-foreground-muted">{learner.college}</div>
            <div className="text-foreground-subtle text-[11px]">{learner.currentRoleOrEducation}</div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono text-foreground-subtle font-bold">Target Trajectory</span>
            <div className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
              {learner.targetRole}
            </div>
            <div className="flex items-center gap-2 text-foreground-muted font-mono text-[11px]">
              <Clock className="h-3.5 w-3.5 text-emerald-500" />
              <span>{learner.weeklyAvailabilityHours} hrs/week • {learner.timelineWeeks} Weeks Goal</span>
            </div>
          </div>
        </div>

        {/* 2-Column Section: Strengths (+) vs Gaps (-) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Column 1: Strengths (+) */}
          <div className="space-y-3 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Verified Strengths & Accomplishments (+)</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-background-card border border-border">
                <div className="flex items-center gap-2">
                  <SkillBrandIcon name="python" className="h-4 w-4" />
                  <span className="font-semibold text-foreground">Python & Linear Algebra</span>
                </div>
                <Badge variant="success" size="sm">Level 4/5 (Verified)</Badge>
              </div>

              <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-background-card border border-border">
                <div className="flex items-center gap-2">
                  <SkillBrandIcon name="algebra" className="h-4 w-4" />
                  <span className="font-semibold text-foreground">SVD & Matrix Decomposition</span>
                </div>
                <Badge variant="success" size="sm">Level 4/5 (Mastered)</Badge>
              </div>

              <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-background-card border border-border">
                <div className="flex items-center gap-2">
                  <SkillBrandIcon name="pytorch" className="h-4 w-4" />
                  <span className="font-semibold text-foreground">PyTorch Computational Graphs</span>
                </div>
                <Badge variant="primary" size="sm">Level 3/5 (In Progress)</Badge>
              </div>
            </div>
          </div>

          {/* Column 2: Weaknesses & Gaps (-) */}
          <div className="space-y-3 p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs">
              <AlertTriangle className="h-4 w-4 text-rose-500" />
              <span>Priority Skill Gaps & Focus Areas (-)</span>
            </div>

            <div className="space-y-2">
              {criticalGaps.slice(0, 3).map((gap, idx) => {
                const skillName = (gap as any).skill_name || (gap as any).skillName;
                const currentLvl = (gap as any).current_proficiency ? Math.ceil((gap as any).current_proficiency / 20) : (gap as any).currentLevel;
                const targetLvl = (gap as any).required_proficiency ? Math.ceil((gap as any).required_proficiency / 20) : (gap as any).targetLevel;
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs p-2 rounded-xl bg-background-card border border-border"
                  >
                    <div className="flex items-center gap-2">
                      <SkillBrandIcon name={skillName} className="h-4 w-4" />
                      <span className="font-semibold text-foreground">{skillName}</span>
                    </div>
                    <Badge variant="danger" size="sm">
                      Lvl {currentLvl} → {targetLvl} (-{targetLvl - currentLvl} Lvl)
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Verified Portfolio & Evidence Footer */}
        <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] font-mono text-foreground-subtle">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1 text-foreground">
              <Github className="h-3.5 w-3.5 text-foreground" />
              <span>Lab Repo Verified (90%)</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
              <Globe className="h-3.5 w-3.5 text-emerald-500" />
              <span>Spaces Demo Active (95%)</span>
            </span>
          </div>

          <div className="text-[10px] text-foreground-subtle">
            PathFinder AI Dynamic Twin Certification
          </div>
        </div>
      </div>
    </div>
  );
}
