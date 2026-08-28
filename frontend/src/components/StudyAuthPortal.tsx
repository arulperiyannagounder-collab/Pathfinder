"use client";

import React, { useState } from "react";
import {
  Compass,
  GraduationCap,
  BookOpen,
  Layers,
  Cpu,
  Bot,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Award,
  Clock,
  Flame,
  User,
  Mail,
  Lock,
  School,
  Target,
  BarChart2,
  Code2,
  Check,
  Sliders,
  Sparkles
} from "lucide-react";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { PathFinderLogo } from "./ui/PathFinderLogo";
import { teamAetosLearners, LearnerProfile } from "@/lib/demo-data/learner";

export interface CustomRegistrationData {
  name: string;
  email: string;
  college: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  targetRole: string;
  learningGoal: string;
  weeklyHours: number;
  timelineWeeks: number;
  priorSkills: string[];
}

interface StudyAuthPortalProps {
  onLoginLearner: (learner: LearnerProfile) => void;
  onRegisterCustom: (data: CustomRegistrationData) => void;
  isLiveBackend?: boolean;
}

export function StudyAuthPortal({
  onLoginLearner,
  onRegisterCustom,
  isLiveBackend = false,
}: StudyAuthPortalProps) {
  const [activeTab, setActiveTab] = useState<"quick" | "customize" | "signin">("quick");

  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState<string>("arul.p@university.edu");
  const [signInPassword, setSignInPassword] = useState<string>("••••••••");

  // Custom Intake / Registration State
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [college, setCollege] = useState<string>("Engineering College");
  const [skillLevel, setSkillLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [targetCourse, setTargetCourse] = useState<string>("Computer Vision & Edge AI Engineer");
  const [learningGoal, setLearningGoal] = useState<string>("Fast-Track Placement Prep (8–10 Weeks)");
  const [weeklyHours, setWeeklyHours] = useState<number>(14);
  const [selectedPriorSkills, setSelectedPriorSkills] = useState<string[]>([
    "Python",
    "Linear Algebra",
    "PyTorch Basics",
  ]);

  // Clean, concise level options (no verbose clutter)
  const skillLevelOptions = [
    {
      id: "Beginner",
      title: "Beginner",
      subtitle: "Level 1–2 • Starting Fresh",
      icon: BookOpen,
    },
    {
      id: "Intermediate",
      title: "Intermediate",
      subtitle: "Level 2–3 • Hands-on Projects",
      icon: Zap,
    },
    {
      id: "Advanced",
      title: "Advanced",
      subtitle: "Level 4–5 • Placement Ready",
      icon: Award,
    },
  ];

  // Clean course tracks
  const courseTracks = [
    {
      id: "Computer Vision & Edge AI Engineer",
      title: "Computer Vision & Edge AI",
      tags: "PyTorch • YOLOv8 • OpenCV • TensorRT",
      icon: Cpu,
    },
    {
      id: "Full Stack AI & ML Systems Engineer",
      title: "Full Stack AI Systems",
      tags: "FastAPI • Vector DBs • RAG • Next.js",
      icon: Code2,
    },
    {
      id: "Embedded AI & Robotics Engineer",
      title: "Embedded AI & Robotics",
      tags: "ROS2 • C++20 • CUDA • Jetson",
      icon: Bot,
    },
    {
      id: "Data Intelligence & MLOps Engineer",
      title: "MLOps & Data Platform",
      tags: "Kubeflow • MLflow • CI/CD • Ray",
      icon: Layers,
    },
  ];

  const goalOptions = [
    {
      title: "Fast-Track Placement Prep (8–10 Weeks)",
      label: "Fast Track",
      weeks: 10,
      hours: 16,
      icon: Flame,
    },
    {
      title: "In-Depth Academic Semester Mastery (12–14 Weeks)",
      label: "Standard Track",
      weeks: 12,
      hours: 12,
      icon: BookOpen,
    },
    {
      title: "Hackathon & Applied Project Sprint (6–8 Weeks)",
      label: "Sprint Track",
      weeks: 8,
      hours: 18,
      icon: Zap,
    },
  ];

  const availablePriorSkills = [
    "Python",
    "C++",
    "Linear Algebra",
    "PyTorch",
    "OpenCV",
    "FastAPI",
    "React",
    "ROS2",
    "Docker",
    "Git",
  ];

  const togglePriorSkill = (skill: string) => {
    if (selectedPriorSkills.includes(skill)) {
      setSelectedPriorSkills(selectedPriorSkills.filter((s) => s !== skill));
    } else {
      setSelectedPriorSkills([...selectedPriorSkills, skill]);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || "Student Learner";
    const selectedGoalObj = goalOptions.find((g) => g.title === learningGoal) || goalOptions[0];

    onRegisterCustom({
      name: finalName,
      email: email || `${finalName.toLowerCase().replace(/\s+/g, ".")}@university.edu`,
      college: college || "Engineering College",
      level: skillLevel,
      targetRole: targetCourse,
      learningGoal,
      weeklyHours,
      timelineWeeks: selectedGoalObj.weeks,
      priorSkills: selectedPriorSkills,
    });
  };

  const handleDirectSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = teamAetosLearners.find((l) =>
      l.name.toLowerCase().includes(signInEmail.split("@")[0].split(".")[0])
    ) || teamAetosLearners[0];

    onLoginLearner(matched);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/40 text-slate-900 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      
      {/* Background Soft Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-36 -left-36 w-[600px] h-[600px] rounded-full bg-emerald-400/12 blur-[130px] animate-study-glow" />
        <div className="absolute top-1/3 -right-36 w-[620px] h-[620px] rounded-full bg-teal-400/10 blur-[140px] animate-study-glow" style={{ animationDelay: "2s" }} />
        <div className="absolute -bottom-36 left-1/3 w-[650px] h-[650px] rounded-full bg-sky-300/12 blur-[150px] animate-study-glow" style={{ animationDelay: "4s" }} />
        
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(15, 23, 42, 0.8) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Ambient Math & AI Floating Symbols */}
        <div className="absolute top-24 left-[8%] text-emerald-700/20 text-3xl font-serif font-extrabold select-none animate-float-slow hidden md:block">
          ∑
        </div>
        <div className="absolute top-48 left-[18%] text-teal-700/20 text-2xl font-mono select-none animate-float-reverse hidden md:block">
          ∫ f(x) dx
        </div>
        <div className="absolute bottom-36 left-[12%] text-emerald-700/25 text-3xl font-mono select-none animate-float-reverse hidden md:block">
          λ = argmin(E)
        </div>
        <div className="absolute top-32 right-[10%] text-teal-700/25 text-3xl font-mono select-none animate-float-reverse hidden md:block">
          {"{ ... }"}
        </div>
        <div className="absolute bottom-32 right-[12%] text-emerald-700/20 text-2xl font-mono select-none animate-float-slow hidden lg:block">
          DAG(V, E)
        </div>

        {/* Side Achievement Cards */}
        <div className="absolute top-36 left-8 hidden xl:flex items-center gap-3 p-3 rounded-2xl bg-white/90 border border-emerald-100 shadow-lg shadow-emerald-950/5 backdrop-blur-md animate-float-slow">
          <div className="h-8 w-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800">AI Learning Platform</div>
            <div className="text-[10px] text-slate-500 font-medium">Adaptive Roadmaps</div>
          </div>
        </div>

        <div className="absolute top-44 right-8 hidden xl:flex items-center gap-3 p-3 rounded-2xl bg-white/90 border border-teal-100 shadow-lg shadow-teal-950/5 backdrop-blur-md animate-float-reverse">
          <div className="h-8 w-8 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800">Skill Twin Engine</div>
            <div className="text-[10px] text-slate-500 font-medium">Level 1–5 Verification</div>
          </div>
        </div>
      </div>

      {/* Top Header */}
      <header className="relative z-10 w-full px-6 py-4 flex items-center justify-between border-b border-emerald-100/80 bg-white/80 backdrop-blur-md shadow-xs">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-1 shadow-sm shadow-emerald-500/10">
            <PathFinderLogo size={32} variant="original" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                PathFinder
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                PORTAL
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Career Readiness & Learning Twin Engine
            </p>
          </div>
        </div>

        <Badge variant={isLiveBackend ? "success" : "muted"} size="sm">
          {isLiveBackend ? "● Live Backend" : "● Demo Mode"}
        </Badge>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 py-8 flex flex-col justify-center items-center">
        
        {/* Title & Brand Icon */}
        <div className="text-center max-w-xl mx-auto mb-6 space-y-2 flex flex-col items-center">
          <div className="p-2.5 rounded-3xl bg-white border border-slate-200 shadow-md shadow-slate-200/50 mb-1 hover:scale-105 transition-all">
            <PathFinderLogo size={52} variant="original" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>Learning Twin & Mission Control</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Sign In to Your Learning Path
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Select a student profile, customize your learning track, or sign in directly.
          </p>
        </div>

        {/* Main Authentication Card */}
        <div className="w-full bg-white/95 border border-emerald-100/90 rounded-3xl shadow-xl shadow-slate-200/60 backdrop-blur-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          
          {/* Navigation Tabs */}
          <div className="grid grid-cols-3 border-b border-emerald-100 bg-emerald-50/40 p-1.5 gap-1 text-xs">
            <button
              onClick={() => setActiveTab("quick")}
              className={`py-2 px-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "quick"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.01]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Zap className="h-4 w-4" />
              <span>1-Click Student Pass</span>
            </button>

            <button
              onClick={() => setActiveTab("customize")}
              className={`py-2 px-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "customize"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.01]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Sliders className="h-4 w-4" />
              <span>Custom Enrollment</span>
            </button>

            <button
              onClick={() => setActiveTab("signin")}
              className={`py-2 px-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "signin"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.01]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Lock className="h-4 w-4" />
              <span>Direct Sign In</span>
            </button>
          </div>

          {/* TAB 1: 1-CLICK QUICK STUDENT PROFILES */}
          {activeTab === "quick" && (
            <div className="p-6 sm:p-7 space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-1">
                <div>
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-emerald-600" />
                    <span>Select Active Student Profile</span>
                  </h2>
                  <p className="text-[11px] text-slate-500 font-medium">
                    1-Click instant launch for student team personas.
                  </p>
                </div>
                <Badge variant="success" size="sm">Ready</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {teamAetosLearners.map((learner) => (
                  <div
                    key={learner.id}
                    onClick={() => onLoginLearner(learner)}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:bg-emerald-50/40 transition-all cursor-pointer group flex flex-col justify-between space-y-2.5 hover:scale-[1.01] shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white flex items-center justify-center font-extrabold text-xs shadow-xs">
                          {learner.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-xs text-slate-900 group-hover:text-emerald-700 transition-colors">
                            {learner.name}
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {learner.college}
                          </div>
                        </div>
                      </div>
                      <Badge variant="muted" size="sm">
                        {learner.careerReadinessScore}% Ready
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-bold text-emerald-700 truncate">
                        {learner.targetRole}
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium">
                        {learner.weeklyAvailabilityHours} hrs/wk • {learner.timelineWeeks}w Roadmap
                      </div>
                    </div>

                    <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition-transform">
                      <span>Launch Roadmap</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setActiveTab("customize")}
                  className="text-xs text-slate-500 hover:text-emerald-700 transition-colors inline-flex items-center gap-1 cursor-pointer font-medium"
                >
                  <span>Need a customized role or pace?</span>
                  <span className="font-bold text-emerald-600 underline">Customize profile &rarr;</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: CLEAN CUSTOM ENROLLMENT WITH STYLED QUESTION BOXES */}
          {activeTab === "customize" && (
            <form onSubmit={handleCustomSubmit} className="p-6 sm:p-7 space-y-4 animate-in fade-in duration-150">
              
              {/* Question 1: Student Information */}
              <div className="p-4 rounded-2xl bg-emerald-50/30 border border-emerald-100/90 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-[11px] font-bold">
                    1
                  </div>
                  <span className="text-xs font-bold text-slate-800">Your Student Information</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Arun Kumar"
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">College / Institution</label>
                    <div className="relative">
                      <School className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="e.g. Engineering College"
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Question 2: Skill Level */}
              <div className="p-4 rounded-2xl bg-teal-50/30 border border-teal-100/90 space-y-2.5">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center text-[11px] font-bold">
                    2
                  </div>
                  <span className="text-xs font-bold text-slate-800">Your Current Experience Level</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {skillLevelOptions.map((opt) => {
                    const isSelected = skillLevel === opt.id;
                    const Icon = opt.icon;
                    return (
                      <div
                        key={opt.id}
                        onClick={() => setSkillLevel(opt.id as any)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "border-teal-600 bg-white shadow-xs text-teal-950 font-bold"
                            : "border-slate-200 bg-white/70 hover:border-teal-300 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={`h-4 w-4 ${isSelected ? "text-teal-600" : "text-slate-400"}`} />
                          <div>
                            <div className="text-xs font-bold text-slate-900">{opt.title}</div>
                            <div className="text-[10px] text-slate-500 font-medium">{opt.subtitle}</div>
                          </div>
                        </div>
                        {isSelected && <Check className="h-4 w-4 text-teal-600 shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Question 3: Specialization Track */}
              <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 space-y-2.5">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-[11px] font-bold">
                    3
                  </div>
                  <span className="text-xs font-bold text-slate-800">Target Specialization Track</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {courseTracks.map((track) => {
                    const isSelected = targetCourse === track.id;
                    const Icon = track.icon;
                    return (
                      <div
                        key={track.id}
                        onClick={() => setTargetCourse(track.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isSelected
                            ? "border-emerald-600 bg-white shadow-xs text-emerald-950 font-bold"
                            : "border-slate-200 bg-white/70 hover:border-emerald-300 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`p-1.5 rounded-lg ${isSelected ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">{track.title}</div>
                            <div className="text-[10px] text-slate-500 font-mono truncate">{track.tags}</div>
                          </div>
                        </div>
                        {isSelected && <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Question 4: Timeline & Weekly Commitment */}
              <div className="p-4 rounded-2xl bg-amber-50/25 border border-amber-100/90 space-y-2.5">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-[11px] font-bold">
                    4
                  </div>
                  <span className="text-xs font-bold text-slate-800">Learning Goal & Weekly Study Time</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {goalOptions.map((g) => {
                    const isSelected = learningGoal === g.title;
                    const Icon = g.icon;
                    return (
                      <div
                        key={g.title}
                        onClick={() => {
                          setLearningGoal(g.title);
                          setWeeklyHours(g.hours);
                        }}
                        className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-amber-500 bg-white text-slate-900 font-bold shadow-xs"
                            : "border-slate-200 bg-white/70 text-slate-700 hover:border-amber-300"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <Icon className="h-3.5 w-3.5 text-amber-600" />
                          <span>{g.label}</span>
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {g.weeks} Weeks • {g.hours}h / week
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-1 flex items-center justify-between gap-4 text-xs font-medium text-slate-700">
                  <span>Weekly Commitment</span>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="range"
                      min={6}
                      max={35}
                      step={2}
                      value={weeklyHours}
                      onChange={(e) => setWeeklyHours(Number(e.target.value))}
                      className="w-28 accent-emerald-600 cursor-pointer"
                    />
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 font-mono font-bold text-xs border border-emerald-200">
                      {weeklyHours} hrs/wk
                    </span>
                  </div>
                </div>
              </div>

              {/* Question 5: Prior Tech Knowledge (Multi-Select Chips) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center text-[11px] font-bold">
                      5
                    </div>
                    <span className="text-xs font-bold text-slate-800">Prior Knowledge & Tech Stacks</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">Tap to select</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {availablePriorSkills.map((skill) => {
                    const active = selectedPriorSkills.includes(skill);
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => togglePriorSkill(skill)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "bg-white border border-slate-200 text-slate-600 hover:border-slate-400"
                        }`}
                      >
                        {active ? `✓ ${skill}` : `+ ${skill}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full text-xs font-bold gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/25 py-2.5"
                >
                  <Zap className="h-4 w-4" />
                  <span>Initialize Learning Path & Enter</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}

          {/* TAB 3: DIRECT EMAIL & PASSWORD SIGN IN */}
          {activeTab === "signin" && (
            <form onSubmit={handleDirectSignIn} className="p-6 sm:p-7 space-y-4 animate-in fade-in duration-150">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500"
                    placeholder="student@university.edu"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">
                    Password
                  </label>
                  <span className="text-[11px] text-emerald-700 font-medium">Demo pass: any</span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" variant="primary" size="md" className="w-full text-xs font-bold gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/25 py-2.5">
                  <span>Sign In & Open Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}

          {/* Footer Bar */}
          <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 px-6 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>AI Career Readiness & Skill Twin Engine</span>
            </div>
            <div className="font-mono text-slate-400 text-[10px]">
              v2.4
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full px-6 py-3 border-t border-emerald-100/80 bg-white/70 backdrop-blur-md text-center text-[11px] text-slate-500 font-medium">
        <span>Team Aetos: ARUL .P, AKASH C, PRATHEESH S, Bhavvya yavanthika .V</span>
      </footer>
    </div>
  );
}
