"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Zap,
  Award,
  Flame,
  User,
  Mail,
  Lock,
  School,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  Plus,
  X,
  Search,
  Lightbulb,
  Sun,
  Moon,
  Compass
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
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  onOpenCinematicIntro?: () => void;
}

export function StudyAuthPortal({
  onLoginLearner,
  onRegisterCustom,
  isLiveBackend = false,
  theme: externalTheme,
  onToggleTheme: externalToggleTheme,
  onOpenCinematicIntro,
}: StudyAuthPortalProps) {
  const [internalTheme, setInternalTheme] = useState<"light" | "dark">("dark");
  const isDark = (externalTheme || internalTheme) === "dark";

  // Post-Login Page Flip Overlay State
  const [isPageFlipping, setIsPageFlipping] = useState<boolean>(false);
  const [flipStep, setFlipStep] = useState<"flipping" | "flash" | "done">("flipping");

  // Tabs: "enrollment" | "signin"
  const [activeTab, setActiveTab] = useState<"enrollment" | "signin">("enrollment");

  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState<string>("alex.m@university.edu");
  const [signInPassword, setSignInPassword] = useState<string>("••••••••");

  // Custom Intake / Registration State
  const [name, setName] = useState<string>("Alex Morgan");
  const [email, setEmail] = useState<string>("alex.m@university.edu");
  const [college, setCollege] = useState<string>("Engineering College");
  const [skillLevel, setSkillLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [targetCourse, setTargetCourse] = useState<string>("Computer Vision & Edge AI");
  const [learningGoal, setLearningGoal] = useState<string>("Fast-Track Placement Prep (8–10 Weeks)");
  const [weeklyHours, setWeeklyHours] = useState<number>(14);

  // Unstop-Style Skill Tags State
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Python",
    "Linear Algebra",
    "PyTorch",
    "SQL",
    "OpenCV",
  ]);
  const [skillInput, setSkillInput] = useState<string>("");

  // Theme synchronization on mount
  useEffect(() => {
    const saved = localStorage.getItem("pathfinder-theme") as "light" | "dark" | null;
    if (saved) {
      setInternalTheme(saved);
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else {
      setInternalTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleToggleThemeLocal = () => {
    if (externalToggleTheme) {
      externalToggleTheme();
    } else {
      const next = isDark ? "light" : "dark";
      setInternalTheme(next);
      localStorage.setItem("pathfinder-theme", next);
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  // Suggestions pool
  const suggestedSkillsPool = [
    "CSS",
    "Data Structures and Algorithms",
    "HTML",
    "Java",
    "JavaScript",
    "Machine Learning Concepts",
    "Python",
    "SQL",
    "PyTorch",
    "TensorFlow",
    "OpenCV",
    "FastAPI",
    "Docker",
    "ROS2",
    "CUDA",
    "Next.js",
    "Pandas",
    "Kubernetes",
    "Microsoft SQL Server",
    "Linux",
    "Git",
    "NLP",
    "Scikit-Learn",
    "Computer Vision",
    "TypeScript",
    "C++",
    "Cloud Computing",
  ];

  const availableSuggestions = suggestedSkillsPool.filter(
    (s) => !selectedSkills.some((sel) => sel.toLowerCase() === s.toLowerCase())
  );

  const skillLevelOptions = [
    {
      id: "Beginner",
      title: "Beginner",
      subtitle: "Level 1–2 • Starting Fresh",
    },
    {
      id: "Intermediate",
      title: "Intermediate",
      subtitle: "Level 2–3 • Hands-on Projects",
    },
    {
      id: "Advanced",
      title: "Advanced",
      subtitle: "Level 4–5 • Placement Ready",
    },
  ];

  const specializationTracks = [
    {
      id: "Computer Vision & Edge AI",
      title: "Computer Vision & Edge AI",
      skills: "PyTorch • YOLOv8 • OpenCV • TensorRT",
    },
    {
      id: "Full Stack AI & LLMs",
      title: "Full Stack AI & LLMs",
      skills: "FastAPI • Vector DBs • RAG • Next.js",
    },
    {
      id: "Embedded AI & Robotics",
      title: "Embedded AI & Robotics",
      skills: "ROS2 • C++20 • CUDA • Jetson",
    },
    {
      id: "MLOps & Platform Engineering",
      title: "MLOps & Platform Engineering",
      skills: "Kubeflow • MLflow • CI/CD • Ray",
    },
    {
      id: "Data Science & Analytics",
      title: "Data Science & Analytics",
      skills: "Pandas • Scikit-Learn • SQL • BigQuery",
    },
    {
      id: "NLP & Generative AI Systems",
      title: "NLP & Generative AI Systems",
      skills: "Transformers • LangChain • Fine-tuning",
    },
    {
      id: "Cloud AI & DevOps Architecture",
      title: "Cloud AI & DevOps Architecture",
      skills: "AWS • Docker • Terraform • Microservices",
    },
    {
      id: "Cybersecurity & AI Defense",
      title: "Cybersecurity & AI Defense",
      skills: "Threat Detection • SIEM • Cryptography",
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

  const handleAddSkill = (skillToAdd: string) => {
    const trimmed = skillToAdd.trim();
    if (!trimmed) return;
    if (!selectedSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSelectedSkills([...selectedSkills, trimmed]);
    }
    setSkillInput("");
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skillToRemove));
  };

  const handleSelectQuickName = (learner: LearnerProfile) => {
    setName(learner.name);
    setEmail(learner.name.toLowerCase().replace(/[^a-z0-9]/g, ".") + "@university.edu");
    setCollege(learner.college || "Engineering College");
    setWeeklyHours(learner.weeklyAvailabilityHours || 14);
    
    const matchedTrack = specializationTracks.find(t => 
      learner.targetRole.toLowerCase().includes(t.title.toLowerCase().split(" ")[0])
    );
    if (matchedTrack) {
      setTargetCourse(matchedTrack.id);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || "Alex Morgan";
    const selectedGoalObj = goalOptions.find((g) => g.title === learningGoal) || goalOptions[0];

    const regData: CustomRegistrationData = {
      name: finalName,
      email: email || `${finalName.toLowerCase().replace(/\s+/g, ".")}@university.edu`,
      college: college || "Engineering College",
      level: skillLevel,
      targetRole: targetCourse,
      learningGoal,
      weeklyHours,
      timelineWeeks: selectedGoalObj.weeks,
      priorSkills: selectedSkills,
    };

    setIsPageFlipping(true);
    setFlipStep("flipping");

    setTimeout(() => {
      setFlipStep("flash");
      setTimeout(() => {
        setIsPageFlipping(false);
        onRegisterCustom(regData);
      }, 400);
    }, 1100);
  };

  const handleDirectSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = teamAetosLearners.find((l) =>
      l.name.toLowerCase().includes(signInEmail.split("@")[0].split(".")[0])
    ) || teamAetosLearners[0];

    setIsPageFlipping(true);
    setFlipStep("flipping");

    setTimeout(() => {
      setFlipStep("flash");
      setTimeout(() => {
        setIsPageFlipping(false);
        onLoginLearner(matched);
      }, 400);
    }, 1100);
  };

  return (
    <div
      className={`min-h-screen relative overflow-hidden transition-colors duration-300 flex flex-col justify-between selection:bg-emerald-500 selection:text-white ${
        isDark
          ? "bg-[#070D1B] text-slate-100"
          : "bg-gradient-to-br from-slate-50 via-emerald-50/40 to-teal-50/40 text-slate-900"
      }`}
    >
      {/* Background Ambient Lighting & Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-40 -left-40 w-[650px] h-[650px] rounded-full blur-[150px] animate-study-glow ${
            isDark ? "bg-emerald-500/10" : "bg-emerald-400/15"
          }`}
        />
        <div
          className={`absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full blur-[160px] animate-study-glow ${
            isDark ? "bg-teal-500/8" : "bg-teal-400/12"
          }`}
          style={{ animationDelay: "2s" }}
        />
        <div
          className={`absolute -bottom-40 right-1/4 w-[600px] h-[600px] rounded-full blur-[160px] animate-study-glow ${
            isDark ? "bg-sky-500/8" : "bg-sky-300/15"
          }`}
          style={{ animationDelay: "4s" }}
        />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? "rgba(255, 255, 255, 0.9)" : "rgba(15, 23, 42, 0.8)"} 1px, transparent 0)`,
            backgroundSize: "36px 36px",
          }}
        />

        {/* Ambient Floating Math & DAG Symbols */}
        <div
          className={`absolute top-28 left-[6%] text-3xl font-serif font-extrabold select-none animate-float-slow hidden md:block ${
            isDark ? "text-emerald-400/20" : "text-emerald-700/20"
          }`}
        >
          ∑
        </div>
        <div
          className={`absolute top-64 left-[14%] text-2xl font-mono select-none animate-float-reverse hidden md:block ${
            isDark ? "text-teal-400/20" : "text-teal-700/20"
          }`}
        >
          ∫ f(x) dx
        </div>
        <div
          className={`absolute bottom-44 left-[18%] text-3xl font-mono select-none animate-float-reverse hidden md:block ${
            isDark ? "text-emerald-400/25" : "text-emerald-700/25"
          }`}
        >
          λ = argmin(E)
        </div>
      </div>

      {/* Top Header Bar */}
      <header
        className={`relative z-10 w-full px-6 py-4 flex items-center justify-between border-b backdrop-blur-xl transition-colors ${
          isDark
            ? "border-slate-800/80 bg-[#0B132B]/60 text-white"
            : "border-emerald-100/90 bg-white/85 text-slate-900 shadow-xs"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`h-10 w-10 rounded-2xl border flex items-center justify-center p-1 shadow-sm ${
              isDark ? "bg-white/10 border-white/10" : "bg-white border-emerald-200"
            }`}
          >
            <PathFinderLogo size={32} variant="original" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`font-extrabold text-lg tracking-tight font-mono ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                PATHFINDER
              </span>
              <span
                className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                    : "bg-emerald-100 text-emerald-800 border-emerald-200"
                }`}
              >
                HUB
              </span>
            </div>
            <p className={`text-[11px] font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              Career Readiness & Skill Twin Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* 📖 Replay 3D Tome Intro Button */}
          {onOpenCinematicIntro && (
            <button
              onClick={onOpenCinematicIntro}
              className={`px-3 py-1.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
                isDark
                  ? "border-emerald-500/40 bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                  : "border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800"
              }`}
              title="Experience 3D Cinematic Book Opening"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">3D Tome Intro</span>
            </button>
          )}

          {/* 🌓 Theme Toggle (Sun / Moon Switcher) */}
          <button
            onClick={handleToggleThemeLocal}
            className={`p-2 rounded-2xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
              isDark
                ? "border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-200 hover:text-white"
                : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-xs"
            }`}
            title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span className="hidden sm:inline text-slate-300 text-[11px]">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-emerald-600" />
                <span className="hidden sm:inline text-slate-700 text-[11px]">Dark Mode</span>
              </>
            )}
          </button>

          <Badge variant={isLiveBackend ? "success" : "muted"} size="sm">
            {isLiveBackend ? "● Live Backend" : "● Demo Mode"}
          </Badge>
        </div>
      </header>

      {/* Main Split Layout Section */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* LEFT COLUMN: HERO SHOWCASE (Inspiring Headline, Value Props, Visual Scene) */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          <div className="space-y-3">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-bold tracking-wider uppercase ${
                isDark
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-emerald-100 border-emerald-200 text-emerald-800"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Outcome-First Education</span>
            </div>

            {/* Main Headline */}
            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15] ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Every skill,{" "}
              <span
                className={
                  isDark
                    ? "text-emerald-400 bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent"
                    : "text-emerald-600 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent"
                }
              >
                explained.
              </span>
              <br />
              Every route,{" "}
              <span
                className={
                  isDark
                    ? "text-teal-400 bg-gradient-to-r from-teal-400 to-sky-400 bg-clip-text text-transparent"
                    : "text-teal-600 bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent"
                }
              >
                verified.
              </span>
            </h1>

            <p className={`text-sm sm:text-base leading-relaxed max-w-lg ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              No generic video playlists. Dynamic prerequisite DAG graphs, live competency telemetry, and automated remediation for skill friction.
            </p>
          </div>

          {/* Key Value Proposition Checkmarks */}
          <div className="space-y-3 pt-1">
            <div className="flex items-start gap-3">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                  isDark
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                    : "bg-emerald-100 text-emerald-700 border-emerald-200"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </div>
              <span className={`text-xs sm:text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                Deterministic Skill Twin mapped to target job roles
              </span>
            </div>

            <div className="flex items-start gap-3">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                  isDark
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                    : "bg-emerald-100 text-emerald-700 border-emerald-200"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </div>
              <span className={`text-xs sm:text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                Dependency-aware prerequisite DAG roadmaps
              </span>
            </div>

            <div className="flex items-start gap-3">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                  isDark
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                    : "bg-emerald-100 text-emerald-700 border-emerald-200"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </div>
              <span className={`text-xs sm:text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                Cryptographic Career Passport for campus placements
              </span>
            </div>
          </div>

          {/* Visual Roadmap Glow Scene / Streetlamp Pathway */}
          <div className="relative pt-6 hidden sm:block">
            <div
              className={`h-36 w-full rounded-2xl border p-4 relative overflow-hidden flex items-center justify-around shadow-xl ${
                isDark
                  ? "bg-gradient-to-r from-slate-900/90 via-slate-800/80 to-slate-900/90 border-slate-800"
                  : "bg-white/90 border-emerald-100 shadow-emerald-950/5"
              }`}
            >
              {/* Lamp Post 1 */}
              <div className="flex flex-col items-center relative">
                <div className="h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-pulse" />
                <div className="w-24 h-24 bg-amber-400/15 rounded-full blur-xl absolute -top-4 pointer-events-none" />
                <div className={`w-0.5 h-12 mt-1 ${isDark ? "bg-slate-600" : "bg-slate-300"}`} />
                <span className={`text-[10px] font-mono mt-1 font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Node 1: Core
                </span>
              </div>

              {/* Connector Track */}
              <div className="h-0.5 flex-1 bg-gradient-to-r from-amber-400/40 via-emerald-400/80 to-teal-400/40 mx-2 border-t border-dashed border-emerald-400/60" />

              {/* Lamp Post 2 (Active Target) */}
              <div className="flex flex-col items-center relative">
                <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.9)] animate-pulse" />
                <div className="w-24 h-24 bg-emerald-400/20 rounded-full blur-xl absolute -top-4 pointer-events-none" />
                <div className="w-0.5 h-12 bg-emerald-500 mt-1" />
                <span className="text-[10px] font-mono text-emerald-500 mt-1 font-bold">
                  Node 2: Active
                </span>
              </div>

              {/* Connector Track */}
              <div className="h-0.5 flex-1 bg-gradient-to-r from-emerald-400/40 to-sky-400/40 mx-2 border-t border-dashed border-sky-400/40" />

              {/* Lamp Post 3 */}
              <div className="flex flex-col items-center relative">
                <div className="h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.9)]" />
                <div className="w-24 h-24 bg-sky-400/15 rounded-full blur-xl absolute -top-4 pointer-events-none" />
                <div className={`w-0.5 h-12 mt-1 ${isDark ? "bg-slate-600" : "bg-slate-300"}`} />
                <span className={`text-[10px] font-mono mt-1 font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Node 3: Ready
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: AUTHENTICATION & ENROLLMENT CARD */}
        <div className="lg:col-span-7 w-full">
          <div
            className={`w-full rounded-3xl backdrop-blur-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 transition-colors ${
              isDark
                ? "bg-[#0E172E]/95 border border-slate-800/90 shadow-2xl shadow-black/80"
                : "bg-white/95 border border-emerald-100/90 shadow-2xl shadow-slate-300/60"
            }`}
          >
            {/* Card Header & Greeting */}
            <div
              className={`p-6 pb-4 border-b space-y-3.5 ${
                isDark ? "border-slate-800/80 bg-slate-900/40" : "border-emerald-100 bg-emerald-50/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2
                    className={`text-xl sm:text-2xl font-black tracking-tight ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Welcome to PathFinder
                  </h2>
                  <p className={`text-xs mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    Sign in to initialize your personalized learning roadmap.
                  </p>
                </div>

                <div
                  className={`p-2 rounded-2xl border ${
                    isDark ? "bg-slate-800/60 border-slate-700/60" : "bg-white border-emerald-200"
                  }`}
                >
                  <PathFinderLogo size={32} variant="original" />
                </div>
              </div>

              {/* 2 Main Student Sections: New Enrollment & I Have an Account */}
              <div
                className={`grid grid-cols-2 p-1.5 rounded-2xl border text-xs gap-1.5 ${
                  isDark ? "bg-slate-950/80 border-slate-800" : "bg-slate-100/90 border-slate-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveTab("enrollment")}
                  className={`py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "enrollment"
                      ? isDark
                        ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                        : "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                      : isDark
                      ? "text-slate-400 hover:text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Sliders className="h-4 w-4" />
                  <span>New Student Enrollment</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("signin")}
                  className={`py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "signin"
                      ? isDark
                        ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                        : "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                      : isDark
                      ? "text-slate-400 hover:text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <User className="h-4 w-4" />
                  <span>I Have an Account</span>
                </button>
              </div>
            </div>

            {/* TAB 1: ENROLLMENT PROFILE FORM */}
            {activeTab === "enrollment" && (
              <form onSubmit={handleCustomSubmit} className="p-5 sm:p-6 space-y-4 animate-in fade-in duration-150">
                
                {/* 1. Student Information */}
                <div
                  className={`p-4 rounded-2xl border space-y-3 ${
                    isDark ? "bg-slate-950/40 border-slate-800" : "bg-emerald-50/30 border-emerald-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-6 w-6 rounded-lg flex items-center justify-center text-[11px] font-bold ${
                        isDark ? "bg-emerald-500/20 text-emerald-400" : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      1
                    </div>
                    <span className={`text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                      Student Information
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className={`text-[11px] font-bold ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Alex Morgan"
                          className={`w-full pl-8 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 ${
                            isDark
                              ? "bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 focus:border-emerald-400 focus:ring-emerald-400"
                              : "bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:ring-emerald-500"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className={`text-[11px] font-bold ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        College / Institution
                      </label>
                      <div className="relative">
                        <School className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={college}
                          onChange={(e) => setCollege(e.target.value)}
                          placeholder="e.g. Engineering College"
                          className={`w-full pl-8 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 ${
                            isDark
                              ? "bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 focus:border-emerald-400 focus:ring-emerald-400"
                              : "bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:ring-emerald-500"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Experience Level */}
                <div
                  className={`p-4 rounded-2xl border space-y-2.5 ${
                    isDark ? "bg-slate-950/40 border-slate-800" : "bg-teal-50/30 border-teal-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-6 w-6 rounded-lg flex items-center justify-center text-[11px] font-bold ${
                        isDark ? "bg-teal-500/20 text-teal-400" : "bg-teal-100 text-teal-800"
                      }`}
                    >
                      2
                    </div>
                    <span className={`text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                      Experience Level
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {skillLevelOptions.map((opt) => {
                      const isSelected = skillLevel === opt.id;
                      return (
                        <div
                          key={opt.id}
                          onClick={() => setSkillLevel(opt.id as any)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? isDark
                                ? "border-emerald-400 bg-emerald-500/15 text-emerald-300 font-bold shadow-xs"
                                : "border-emerald-600 bg-emerald-50 text-emerald-950 font-bold shadow-xs"
                              : isDark
                              ? "border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700"
                              : "border-slate-200 bg-white/70 hover:border-teal-300 text-slate-700"
                          }`}
                        >
                          <div>
                            <div className={`text-xs font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                              {opt.title}
                            </div>
                            <div className={`text-[10px] font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                              {opt.subtitle}
                            </div>
                          </div>
                          {isSelected && (
                            <Check className={`h-4 w-4 shrink-0 ${isDark ? "text-emerald-400" : "text-emerald-600"}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Target Specialization Track */}
                <div
                  className={`p-4 rounded-2xl border space-y-2.5 ${
                    isDark ? "bg-slate-950/40 border-slate-800" : "bg-indigo-50/20 border-indigo-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-6 w-6 rounded-lg flex items-center justify-center text-[11px] font-bold ${
                          isDark ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-100 text-indigo-800"
                        }`}
                      >
                        3
                      </div>
                      <span className={`text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                        Target Specialization Track
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        isDark ? "bg-indigo-500/20 text-indigo-300" : "bg-indigo-100 text-indigo-800"
                      }`}
                    >
                      {specializationTracks.length} Tracks
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                    {specializationTracks.map((track) => {
                      const isSelected = targetCourse === track.id;
                      return (
                        <div
                          key={track.id}
                          onClick={() => setTargetCourse(track.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            isSelected
                              ? isDark
                                ? "border-emerald-400 bg-emerald-500/15 text-white font-bold"
                                : "border-emerald-600 bg-emerald-50 text-emerald-950 font-bold shadow-xs"
                              : isDark
                              ? "border-slate-800 bg-slate-900/50 hover:border-slate-700 text-slate-300"
                              : "border-slate-200 bg-white/70 hover:border-indigo-300 text-slate-700"
                          }`}
                        >
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-bold truncate ${
                                isDark ? "text-white" : "text-slate-900"
                              }`}
                            >
                              {track.title}
                            </div>
                            <div
                              className={`text-[10px] font-mono truncate mt-0.5 ${
                                isDark ? "text-slate-400" : "text-slate-500"
                              }`}
                            >
                              {track.skills}
                            </div>
                          </div>
                          {isSelected && (
                            <Check className={`h-4 w-4 shrink-0 ${isDark ? "text-emerald-400" : "text-emerald-600"}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. UNSTOP-STYLE SKILLS TAG MANAGER */}
                <div
                  className={`p-4 rounded-2xl border space-y-3 ${
                    isDark ? "bg-slate-950/70 border-slate-800" : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-6 w-6 rounded-lg flex items-center justify-center text-[11px] font-bold ${
                          isDark ? "bg-emerald-500/20 text-emerald-400" : "bg-emerald-500 text-white"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className={`text-xs font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                        Skills
                      </span>
                    </div>
                    <Lightbulb className="h-4 w-4 text-amber-400" />
                  </div>

                  {/* Active Selected Skill Tags */}
                  {selectedSkills.length > 0 && (
                    <div
                      className={`flex flex-wrap gap-1.5 pb-2 border-b ${
                        isDark ? "border-slate-800" : "border-dashed border-slate-200"
                      }`}
                    >
                      {selectedSkills.map((skill) => (
                        <span
                          key={skill}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            isDark
                              ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                              : "bg-sky-100 text-sky-800 border border-sky-200"
                          }`}
                        >
                          <span>{skill}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(skill)}
                            className={`h-3.5 w-3.5 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                              isDark ? "hover:bg-sky-500/30 text-sky-200" : "hover:bg-sky-200 text-sky-700"
                            }`}
                          >
                            <X className="h-2.5 w-2.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Suggestions Section */}
                  <div className="space-y-1.5">
                    <div className={`text-[11px] font-semibold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      Suggestions:
                    </div>
                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                      {availableSuggestions.slice(0, 12).map((suggestion) => (
                        <button
                          type="button"
                          key={suggestion}
                          onClick={() => handleAddSkill(suggestion)}
                          className={`px-3 py-1 rounded-full border border-dashed text-[11px] transition-all cursor-pointer flex items-center gap-1 group ${
                            isDark
                              ? "border-slate-700 bg-slate-900/60 hover:bg-emerald-500/15 hover:border-emerald-400 text-slate-300 hover:text-emerald-300"
                              : "border-slate-300 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-500 text-slate-600 hover:text-emerald-800"
                          }`}
                        >
                          <span>{suggestion}</span>
                          <Plus className="h-2.5 w-2.5 opacity-60 group-hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Skill Search Input */}
                  <div className="space-y-1 pt-1">
                    <label className={`text-[11px] font-bold ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Add Skill
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                        <input
                          type="text"
                          value={skillInput}
                          onChange={(e) => setSkillInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddSkill(skillInput);
                            }
                          }}
                          placeholder="List your skills here (e.g. SQL, PyTorch, C++)"
                          className={`w-full pl-8 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 ${
                            isDark
                              ? "bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:border-emerald-400 focus:ring-emerald-400"
                              : "bg-slate-50/60 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-600 focus:ring-emerald-500"
                          }`}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddSkill(skillInput)}
                        disabled={!skillInput.trim()}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                          isDark
                            ? "bg-emerald-500 hover:bg-emerald-400 disabled:opacity-30 text-slate-950"
                            : "bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className={`w-full text-xs font-bold gap-2 py-3 rounded-2xl shadow-lg ${
                      isDark
                        ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25"
                    }`}
                  >
                    <span>INITIALIZE LEARNING PATH</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}

            {/* TAB 2: I HAVE AN ACCOUNT (CLEAN DIRECT STUDENT LOGIN) */}
            {activeTab === "signin" && (
              <div className="p-6 sm:p-7 space-y-4 animate-in fade-in duration-150">
                <div className="space-y-1 pb-1">
                  <h3 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                    Sign In to Existing Student Profile
                  </h3>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    Enter your student credentials to restore your Learning Twin & DAG Roadmap.
                  </p>
                </div>

                {/* Email / Password Form */}
                <form onSubmit={handleDirectSignIn} className="space-y-4">
                  <div className="space-y-1">
                    <label className={`text-[11px] font-mono uppercase font-bold ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Student Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="email"
                        required
                        value={signInEmail}
                        onChange={(e) => setSignInEmail(e.target.value)}
                        className={`w-full pl-8 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 ${
                          isDark
                            ? "bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 focus:border-emerald-400 focus:ring-emerald-400"
                            : "bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-600 focus:ring-emerald-500"
                        }`}
                        placeholder="student@university.edu"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className={`text-[11px] font-mono uppercase font-bold ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        Password
                      </label>
                      <span className={`text-[10px] font-medium ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>
                        Demo pass: any
                      </span>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="password"
                        required
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        className={`w-full pl-8 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 ${
                          isDark
                            ? "bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 focus:border-emerald-400 focus:ring-emerald-400"
                            : "bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-600 focus:ring-emerald-500"
                        }`}
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      className={`w-full text-xs font-bold gap-2 py-2.5 rounded-2xl shadow-lg ${
                        isDark
                          ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25"
                      }`}
                    >
                      <span>SIGN IN & OPEN DASHBOARD</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Card Footer */}
            <div
              className={`p-3 border-t flex items-center justify-between text-[11px] px-6 font-medium ${
                isDark ? "bg-slate-950 border-slate-800/80 text-slate-500" : "bg-slate-50 border-slate-100 text-slate-500"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className={`h-3.5 w-3.5 ${isDark ? "text-emerald-400" : "text-emerald-600"}`} />
                <span>AI Career Readiness & Skill Twin Engine</span>
              </div>
              <div className="font-mono text-slate-400 text-[10px]">
                v2.7
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 w-full px-6 py-3 border-t backdrop-blur-md text-center text-[11px] font-medium ${
          isDark
            ? "border-slate-800/80 bg-[#0B132B]/80 text-slate-400"
            : "border-emerald-100/80 bg-white/70 text-slate-500"
        }`}
      >
        <span>PathFinder AI — Adaptive Career & Learning Navigation System</span>
      </footer>

      {/* 📖 3D CHAPTER II PAGE FLIP SEQUENCE (Post-Login Transition) */}
      <AnimatePresence>
        {isPageFlipping && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030805] text-white [perspective:2200px]">
            {/* Atmospheric background */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020504] via-emerald-950/20 to-[#020504]" />

            {/* Turning Book Page Spread */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.8, opacity: 0 }}
              className="relative w-[340px] sm:w-[420px] md:w-[780px] h-[500px] sm:h-[560px] rounded-2xl bg-gradient-to-br from-[#0c3824] via-[#062417] to-[#02140d] border-2 border-emerald-700/60 shadow-[0_30px_70px_rgba(0,0,0,0.9)] flex items-stretch [transform-style:preserve-3d]"
            >
              {/* Left Page (Folio 01: Initialized) */}
              <div className="hidden md:flex flex-1 rounded-l-xl bg-[#FAF9F5] border-r border-slate-300 p-7 flex-col justify-between text-left text-slate-900 shadow-inner">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-800">
                      Chapter I • Intake Verified
                    </span>
                  </div>
                  <h3 className="text-xl font-black font-mono">
                    Profile Synthesized
                  </h3>
                  <p className="text-xs text-slate-600">
                    Student baseline, prerequisites, and learning velocity benchmarked.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                  ✓ Dynamic DAG Learning Graph Generating...
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  PATHFINDER ENGINE • FOLIO 01
                </div>
              </div>

              {/* Turning 3D Page (Flips from Right to Left) */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: -180 }}
                transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                className="absolute inset-y-0 right-0 w-1/2 hidden md:block rounded-r-xl shadow-2xl z-30 pointer-events-none"
              >
                {/* Front of Turning Page */}
                <div
                  style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
                  className="absolute inset-0 rounded-r-xl bg-[#F8FAFC] border border-slate-300 p-6 flex flex-col justify-between shadow-xl text-left text-slate-800"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase text-emerald-700 font-bold">
                      INITIALIZING ROADMAP...
                    </span>
                    <h4 className="text-base font-bold font-mono">
                      Generating Milestone DAG
                    </h4>
                  </div>
                  <div className="h-2 w-full bg-emerald-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 animate-pulse w-3/4" />
                  </div>
                </div>

                {/* Back of Turning Page */}
                <div
                  style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                  className="absolute inset-0 rounded-l-xl bg-[#FAF9F5] border border-slate-300 p-6 flex flex-col justify-between shadow-xl text-left text-slate-800"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase text-emerald-700 font-bold">
                      TOPOLOGY LOADED
                    </span>
                    <h4 className="text-base font-bold font-mono text-slate-900">
                      Chapter II • Active Track
                    </h4>
                  </div>
                </div>
              </motion.div>

              {/* Right Page (Folio 02: Chapter II - Destination Workspace) */}
              <div className="flex-1 rounded-r-xl md:rounded-l-none rounded-l-xl bg-[#FAF9F5] p-7 flex flex-col justify-between text-center text-slate-900 shadow-inner">
                <div className="space-y-3 pt-2">
                  <div className="inline-flex p-3 rounded-2xl bg-emerald-50 border border-emerald-200 shadow-sm mx-auto">
                    <PathFinderLogo size={42} variant="emerald" />
                  </div>
                  <h3 className="text-xl font-black font-mono">
                    Chapter II • The Journey Begins
                  </h3>
                  <p className="text-xs text-emerald-700 font-semibold italic">
                    Find Your Path. Build Your Future.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-600 text-white space-y-1.5 shadow-lg shadow-emerald-600/30">
                  <div className="flex items-center justify-center gap-2 text-xs font-bold">
                    <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                    <span>Entering Live PathFinder Workspace...</span>
                  </div>
                </div>

                <div className="text-[10px] font-mono text-slate-400">
                  CAMPUS EDITION • AI ROADMAP ENGINE
                </div>
              </div>
            </motion.div>

            {/* Radiant Flash Transition Warp */}
            {flipStep === "flash" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 2.5 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="fixed inset-0 z-50 pointer-events-none bg-gradient-to-r from-white via-emerald-100 to-white flex items-center justify-center"
              >
                <div className="w-96 h-96 rounded-full bg-emerald-400/40 blur-[130px]" />
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
