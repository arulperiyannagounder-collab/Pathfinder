"use client";

import React, { useState } from "react";
import { LearnerProfile } from "@/lib/demo-data/learner";
import { GapAnalysisResponse, MilestoneNode } from "@/types";
import { SkillPassportCard } from "./SkillPassportCard";
import { SkillBrandIcon } from "../ui/SkillBrandIcon";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  User,
  ShieldCheck,
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Target,
  Github,
  Globe,
  ExternalLink,
  TrendingUp,
  FileCode,
  QrCode,
  Layers,
  ArrowRight
} from "lucide-react";

interface LearnerProfileViewProps {
  learner: LearnerProfile;
  gapAnalysis: GapAnalysisResponse | null;
  completedMilestones: MilestoneNode[];
  onNavigateToRoadmap: () => void;
  onNavigateToSkills: () => void;
}

export function LearnerProfileView({
  learner,
  gapAnalysis,
  completedMilestones,
  onNavigateToRoadmap,
  onNavigateToSkills,
}: LearnerProfileViewProps) {
  const [activeTab, setActiveTab] = useState<"passport" | "strengths" | "gaps" | "evidence">("passport");

  const readinessScore = gapAnalysis?.readiness?.overall_readiness || learner.careerReadinessScore;
  const criticalGaps = gapAnalysis?.critical_gaps || learner.priorityGaps.filter((g) => g.severity === "CRITICAL");
  const satisfiedSkills = gapAnalysis?.satisfied_skills || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 🚀 Top Profile Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-background-card border border-border shadow-card relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-emerald-500/10 to-transparent pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-800 text-white flex items-center justify-center text-2xl sm:text-3xl font-black shadow-lg shadow-emerald-500/25">
              {learner.name.charAt(0)}
            </div>
            
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-foreground">
                  {learner.name}
                </h2>
                <Badge variant="success" size="sm">
                  {learner.college}
                </Badge>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold">
                  Verified Student
                </span>
              </div>

              <p className="text-xs sm:text-sm text-foreground-muted font-medium">
                {learner.currentRoleOrEducation} • Target: <strong className="text-foreground">{learner.targetRole}</strong>
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-foreground-subtle">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{learner.weeklyAvailabilityHours} hrs/week</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Target className="h-3.5 w-3.5 text-teal-500" />
                  <span>{learner.timelineWeeks} Weeks Goal</span>
                </span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  {Math.round(readinessScore)}% Readiness
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={onNavigateToSkills}
              className="text-xs gap-1.5"
            >
              <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
              <span>Skill Matrix</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveTab("passport")}
              className="text-xs gap-1.5 shadow-md shadow-emerald-600/20"
            >
              <Award className="h-3.5 w-3.5" />
              <span>View Passport</span>
            </Button>
          </div>
        </div>
      </div>

      {/* 🧭 Tabs Bar */}
      <div className="flex items-center gap-2 bg-background-subtle p-1.5 rounded-2xl border border-border overflow-x-auto">
        {[
          { id: "passport", label: "📇 Skill Passport & Card", icon: Award },
          { id: "strengths", label: "✨ Verified Strengths (+)", icon: ShieldCheck },
          { id: "gaps", label: "⚠️ Focus Gaps & Weaknesses (-)", icon: AlertTriangle },
          { id: "evidence", label: "📂 Evidence & Deliverables Archive", icon: FileCode },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-background-card text-foreground shadow-xs border border-border text-emerald-600 dark:text-emerald-400"
                : "text-foreground-muted hover:text-foreground"
            }`}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 🗂️ TAB 1: SKILL PASSPORT & DOWNLOADABLE CARD */}
      {activeTab === "passport" && (
        <SkillPassportCard
          learner={learner}
          gapAnalysis={gapAnalysis}
          completedMilestones={completedMilestones}
        />
      )}

      {/* 🗂️ TAB 2: VERIFIED STRENGTHS (+) */}
      {activeTab === "strengths" && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-background-card border border-border shadow-card space-y-4">
            <div>
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <span>Verified Competencies & Demonstrated Strengths (+)</span>
              </h3>
              <p className="text-xs text-foreground-muted mt-1">
                These skills have been benchmarked with verified scores ≥ 70% through practical labs, coding challenges, or assessments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  name: "Python Programming & Core Algorithms",
                  category: "Core Foundations",
                  level: 4,
                  score: "88% Verified",
                  desc: "Demonstrated mastery of OOP, vectorization, generators, and data structures.",
                  tag: "High Confidence"
                },
                {
                  name: "Linear Algebra & SVD Factorization",
                  category: "Mathematical Foundations",
                  level: 4,
                  score: "92% Verified",
                  desc: "Singular Value Decomposition (SVD), Eigenvectors, and Matrix transformations.",
                  tag: "Mastered"
                },
                {
                  name: "PyTorch Tensor Graphs & Autograd",
                  category: "Deep Learning Systems",
                  level: 3,
                  score: "78% Verified",
                  desc: "Backpropagation dynamics, GPU tensor allocation, and custom PyTorch Modules.",
                  tag: "In Progress"
                },
                {
                  name: "NumPy & Scientific Computing",
                  category: "Data Processing",
                  level: 5,
                  score: "95% Verified",
                  desc: "High-performance array broadcasting, multi-dimensional slicing, and matrix math.",
                  tag: "Mastered"
                },
                {
                  name: "Git & Collaborative Development",
                  category: "Software Engineering",
                  level: 4,
                  score: "85% Verified",
                  desc: "Branching workflows, PR reviews, CI/CD pipeline automation, and version control.",
                  tag: "Verified"
                }
              ].map((skill, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-background-subtle border border-border hover:border-emerald-500/40 hover:shadow-card transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-8 rounded-xl bg-background-card border border-border flex items-center justify-center p-1.5 shadow-xs">
                      <SkillBrandIcon name={skill.name} className="h-5 w-5" />
                    </div>
                    <Badge variant="success" size="sm">
                      {skill.tag}
                    </Badge>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-foreground">{skill.name}</h4>
                    <span className="text-[10px] text-foreground-subtle font-mono">{skill.category}</span>
                  </div>

                  <p className="text-xs text-foreground-muted leading-relaxed">
                    {skill.desc}
                  </p>

                  <div className="pt-2 border-t border-border flex items-center justify-between text-xs font-mono">
                    <span className="text-foreground-subtle">Level {skill.level}/5</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">{skill.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 🗂️ TAB 3: FOCUS GAPS & WEAKNESSES (-) */}
      {activeTab === "gaps" && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-background-card border border-border shadow-card space-y-4">
            <div>
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-rose-500" />
                <span>Priority Skill Gaps & Focus Weaknesses (-)</span>
              </h3>
              <p className="text-xs text-foreground-muted mt-1">
                Deterministic gap analysis against the target requirements for <strong>{learner.targetRole}</strong>.
              </p>
            </div>

            <div className="space-y-4">
              {criticalGaps.map((gap, idx) => {
                const skillName = (gap as any).skill_name || (gap as any).skillName;
                const currentLvl = (gap as any).current_proficiency ? Math.ceil((gap as any).current_proficiency / 20) : (gap as any).currentLevel;
                const targetLvl = (gap as any).required_proficiency ? Math.ceil((gap as any).required_proficiency / 20) : (gap as any).targetLevel;
                const deltaLvl = targetLvl - currentLvl;

                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-background-subtle border border-border space-y-3 hover:border-rose-500/40 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-background-card border border-border flex items-center justify-center p-2 shadow-xs">
                          <SkillBrandIcon name={skillName} className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-foreground">{skillName}</h4>
                          <span className="text-[10px] text-foreground-subtle font-mono">
                            {(gap as any).category || "Core Specialty"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant="danger" size="sm">
                          Gap: -{deltaLvl} Levels Needed
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={onNavigateToRoadmap}
                          className="text-xs gap-1"
                        >
                          <span>Bridge in DAG</span>
                          <ArrowRight className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-background-card border border-border text-xs space-y-2">
                      <div className="text-foreground-muted font-medium">
                        💡 <strong>Actionable Remediation:</strong> Complete the recommended practice project and submit a verified GitHub demo to unlock downstream milestones.
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono text-foreground-subtle">
                        <span>Current Proficiency: Level {currentLvl} / 5</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">Target Benchmark: Level {targetLvl} / 5</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 🗂️ TAB 4: EVIDENCE & DELIVERABLES ARCHIVE */}
      {activeTab === "evidence" && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-background-card border border-border shadow-card space-y-4">
            <div>
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
                <FileCode className="h-5 w-5 text-emerald-500" />
                <span>Verified Artifacts & Multi-Modal Submissions</span>
              </h3>
              <p className="text-xs text-foreground-muted mt-1">
                Persistent audit trail of all code repositories, deployment links, and assessment scores.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: "Singular Value Decomposition (SVD) Image Compression Lab",
                  type: "GitHub Repository",
                  icon: Github,
                  url: "https://github.com/pathfinder-ai/edge-ai-lab",
                  score: "90% Verified",
                  date: "August 2026",
                  status: "Mastered"
                },
                {
                  title: "Interactive YOLOv8 Real-Time Detection Space",
                  type: "Live Deployment",
                  icon: Globe,
                  url: "https://huggingface.co/spaces/kce/yolov8-svd",
                  score: "95% Verified",
                  date: "August 2026",
                  status: "Active"
                },
                {
                  title: "Linear Algebra & Computational Graphs Knowledge Check",
                  type: "Benchmark Quiz",
                  icon: Award,
                  url: null,
                  score: "92% Score",
                  date: "August 2026",
                  status: "Passed"
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-background-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-emerald-500/40 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl bg-background-card border border-border flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-foreground-subtle font-mono">
                          <span>{item.type}</span>
                          <span>•</span>
                          <span>{item.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-auto">
                      <Badge variant="success" size="sm">
                        {item.score}
                      </Badge>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                        >
                          <span>Open Link</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
