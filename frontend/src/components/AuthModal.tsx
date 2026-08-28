"use client";

import React, { useState } from "react";
import {
  X,
  Lock,
  Mail,
  User,
  BookOpen,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  School,
  Zap,
  Award,
  Layers,
  Cpu,
  Bot,
  Code2,
  Check,
  BarChart2
} from "lucide-react";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { teamAetosLearners, LearnerProfile } from "@/lib/demo-data/learner";
import { CustomRegistrationData } from "./StudyAuthPortal";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLearner: (learner: LearnerProfile) => void;
  onRegisterCustom: (data: CustomRegistrationData) => void;
}

export function AuthModal({
  isOpen,
  onClose,
  onSelectLearner,
  onRegisterCustom,
}: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<"signin" | "register">("signin");
  const [email, setEmail] = useState<string>("arul.p@university.edu");
  const [password, setPassword] = useState<string>("••••••••");

  // Registration state
  const [regName, setRegName] = useState<string>("");
  const [regEmail, setRegEmail] = useState<string>("");
  const [regCollege, setRegCollege] = useState<string>("Engineering College");
  const [regLevel, setRegLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [regTargetRole, setRegTargetRole] = useState<string>("Computer Vision & Edge AI Engineer");
  const [regWeeklyHours, setRegWeeklyHours] = useState<number>(14);

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = teamAetosLearners.find((l) =>
      l.name.toLowerCase().includes(email.split("@")[0].split(".")[0])
    ) || teamAetosLearners[0];
    onSelectLearner(matched);
    onClose();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) return;
    onRegisterCustom({
      name: regName.trim(),
      email: regEmail || `${regName.trim().toLowerCase().replace(/\s+/g, ".")}@university.edu`,
      college: regCollege,
      level: regLevel,
      targetRole: regTargetRole,
      learningGoal: "Custom Structured Curriculum",
      weeklyHours: regWeeklyHours,
      timelineWeeks: 12,
      priorSkills: ["Python", "Algorithms"],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-background-card border border-border rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-border flex items-center justify-between bg-background-subtle">
          <div>
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Learner Authentication & Access Portal</span>
            </h3>
            <p className="text-xs text-foreground-muted mt-0.5">
              Access your personalized learning twin and milestone progress.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1">
          {/* 1-Click Quick Login Presets (Team Aetos) */}
          <div className="p-5 border-b border-border bg-emerald-500/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5" />
                <span>1-Click Instant Login</span>
              </span>
              <Badge variant="success" size="sm">Ready</Badge>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {teamAetosLearners.map((learner) => (
                <button
                  key={learner.id}
                  onClick={() => {
                    onSelectLearner(learner);
                    onClose();
                  }}
                  className="p-2.5 rounded-xl border border-border/80 bg-background-card hover:border-emerald-500/50 hover:bg-emerald-500/10 text-left transition-all cursor-pointer group hover:scale-[1.01]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-foreground group-hover:text-emerald-500">
                      {learner.name}
                    </span>
                    <span className="text-[10px] text-foreground-subtle font-mono">{learner.careerReadinessScore}%</span>
                  </div>
                  <div className="text-[10px] text-foreground-muted truncate mt-0.5">
                    {learner.targetRole}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tabs: Sign In / Register */}
          <div className="flex border-b border-border px-5 bg-background-card text-xs sticky top-0 z-10">
            <button
              onClick={() => setActiveTab("signin")}
              className={`py-3 px-4 font-semibold transition-all border-b-2 cursor-pointer ${
                activeTab === "signin"
                  ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-foreground-muted hover:text-foreground"
              }`}
            >
              Sign In with Email
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`py-3 px-4 font-semibold transition-all border-b-2 cursor-pointer ${
                activeTab === "register"
                  ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-foreground-muted hover:text-foreground"
              }`}
            >
              Student Custom Enrollment
            </button>
          </div>

          {/* Form Body */}
          <div className="p-5">
            {activeTab === "signin" ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-foreground-subtle">
                    Institutional Student Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-foreground-subtle" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-background-subtle border border-border text-xs text-foreground focus:outline-none focus:border-emerald-500"
                      placeholder="student@university.edu"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-foreground-subtle">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-foreground-subtle" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-background-subtle border border-border text-xs text-foreground focus:outline-none focus:border-emerald-500"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="md" className="w-full text-xs font-bold gap-2">
                    <span>Sign In to Mission Control</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-foreground-subtle">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-foreground-subtle" />
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-background-subtle border border-border text-xs text-foreground focus:outline-none focus:border-emerald-500"
                      placeholder="e.g. Arun Kumar"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-foreground-subtle">
                    College / Institution
                  </label>
                  <input
                    type="text"
                    required
                    value={regCollege}
                    onChange={(e) => setRegCollege(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-background-subtle border border-border text-xs text-foreground focus:outline-none focus:border-emerald-500"
                    placeholder="e.g. Engineering College"
                  />
                </div>

                {/* Skill Level Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-foreground-subtle flex items-center gap-1.5">
                    <BarChart2 className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Skill Level</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {(["Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
                      <button
                        type="button"
                        key={lvl}
                        onClick={() => setRegLevel(lvl)}
                        className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer font-bold ${
                          regLevel === lvl
                            ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "border-border bg-background-subtle text-foreground-muted hover:border-slate-400"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase text-foreground-subtle">
                      Target Course Track
                    </label>
                    <select
                      value={regTargetRole}
                      onChange={(e) => setRegTargetRole(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-background-subtle border border-border text-xs text-foreground focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Computer Vision & Edge AI Engineer">Computer Vision & Edge AI</option>
                      <option value="Full Stack AI & ML Systems Engineer">Full Stack AI Systems</option>
                      <option value="Embedded AI & Robotics Engineer">Embedded AI & Robotics</option>
                      <option value="Data Intelligence & MLOps Engineer">MLOps & Data Platform</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase text-foreground-subtle">
                      Weekly Hours
                    </label>
                    <input
                      type="number"
                      min={4}
                      max={40}
                      value={regWeeklyHours}
                      onChange={(e) => setRegWeeklyHours(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl bg-background-subtle border border-border text-xs text-foreground focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="md" className="w-full text-xs font-bold gap-2">
                    <span>Register & Initialize Skill Twin</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

