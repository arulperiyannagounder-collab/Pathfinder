"use client";

import React, { useState } from "react";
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
  Lightbulb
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
  const [activeTab, setActiveTab] = useState<"enrollment" | "signin">("enrollment");

  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState<string>("arul.p@university.edu");
  const [signInPassword, setSignInPassword] = useState<string>("••••••••");

  // Custom Intake / Registration State
  const [name, setName] = useState<string>("ARUL .P");
  const [email, setEmail] = useState<string>("arul.p@university.edu");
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

  // All suggestions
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

  // Filter suggestions to exclude already selected ones
  const availableSuggestions = suggestedSkillsPool.filter(
    (s) => !selectedSkills.some((sel) => sel.toLowerCase() === s.toLowerCase())
  );

  // Experience level options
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

  // Comprehensive Specialization Tracks without clunky square icons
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

  // Add skill tag
  const handleAddSkill = (skillToAdd: string) => {
    const trimmed = skillToAdd.trim();
    if (!trimmed) return;
    if (!selectedSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSelectedSkills([...selectedSkills, trimmed]);
    }
    setSkillInput("");
  };

  // Remove skill tag
  const handleRemoveSkill = (skillToRemove: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skillToRemove));
  };

  // Quick Persona Select (e.g. Arul, Akash, Pratheesh, Bhavvya)
  const handleSelectQuickName = (learner: LearnerProfile) => {
    setName(learner.name);
    setEmail(learner.name.toLowerCase().replace(/[^a-z0-9]/g, ".") + "@university.edu");
    setCollege(learner.college || "Engineering College");
    setWeeklyHours(learner.weeklyAvailabilityHours || 14);
    
    // Match specialization track if applicable
    const matchedTrack = specializationTracks.find(t => 
      learner.targetRole.toLowerCase().includes(t.title.toLowerCase().split(" ")[0])
    );
    if (matchedTrack) {
      setTargetCourse(matchedTrack.id);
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
      priorSkills: selectedSkills,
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

        {/* Side Achievement Badges */}
        <div className="absolute top-36 left-8 hidden xl:flex items-center gap-3 p-3 rounded-2xl bg-white/90 border border-emerald-100 shadow-lg shadow-emerald-950/5 backdrop-blur-md animate-float-slow">
          <div className="h-8 w-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
            <BookOpen className="h-4 w-4" />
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
      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 py-6 flex flex-col justify-center items-center">
        
        {/* Title & Brand Icon */}
        <div className="text-center max-w-xl mx-auto mb-5 space-y-1.5 flex flex-col items-center">
          <div className="p-2 rounded-2xl bg-white border border-slate-200 shadow-sm mb-1 hover:scale-105 transition-all">
            <PathFinderLogo size={42} variant="original" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>Learning Twin & Mission Control</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Sign In to Your Learning Path
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Configure your skill profile, choose your track, or sign in directly.
          </p>
        </div>

        {/* Main Authentication Card */}
        <div className="w-full bg-white/95 border border-emerald-100/90 rounded-3xl shadow-xl shadow-slate-200/60 backdrop-blur-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          
          {/* Navigation Tabs */}
          <div className="grid grid-cols-2 border-b border-emerald-100 bg-emerald-50/40 p-1.5 gap-1.5 text-xs">
            <button
              onClick={() => setActiveTab("enrollment")}
              className={`py-2.5 px-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "enrollment"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.01]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Sliders className="h-4 w-4" />
              <span>Enrollment</span>
            </button>

            <button
              onClick={() => setActiveTab("signin")}
              className={`py-2.5 px-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "signin"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.01]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Lock className="h-4 w-4" />
              <span>Direct Sign In</span>
            </button>
          </div>

          {/* TAB 1: ENROLLMENT FORM */}
          {activeTab === "enrollment" && (
            <form onSubmit={handleCustomSubmit} className="p-5 sm:p-7 space-y-4 animate-in fade-in duration-150">
              
              {/* Question 1: Student Information with Quick Name Chips */}
              <div className="p-4 rounded-2xl bg-emerald-50/30 border border-emerald-100/90 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-[11px] font-bold">
                      1
                    </div>
                    <span className="text-xs font-bold text-slate-800">Your Student Information</span>
                  </div>
                  
                  {/* Quick Name Autofill */}
                  <div className="hidden sm:flex items-center gap-1 text-[11px]">
                    <span className="text-slate-400 font-medium mr-1">Quick select:</span>
                    {teamAetosLearners.map((learner) => (
                      <button
                        type="button"
                        key={learner.id}
                        onClick={() => handleSelectQuickName(learner)}
                        className={`px-2 py-0.5 rounded-lg font-bold transition-all cursor-pointer ${
                          name === learner.name
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-500 hover:text-emerald-700"
                        }`}
                      >
                        {learner.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Quick Names */}
                <div className="flex sm:hidden flex-wrap items-center gap-1 text-[11px] pt-0.5">
                  <span className="text-slate-400 font-medium text-[10px] w-full">Quick name select:</span>
                  {teamAetosLearners.map((learner) => (
                    <button
                      type="button"
                      key={learner.id}
                      onClick={() => handleSelectQuickName(learner)}
                      className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        name === learner.name
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-500"
                      }`}
                    >
                      {learner.name}
                    </button>
                  ))}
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
                        placeholder="e.g. ARUL .P"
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
                        <div>
                          <div className="text-xs font-bold text-slate-900">{opt.title}</div>
                          <div className="text-[10px] text-slate-500 font-medium">{opt.subtitle}</div>
                        </div>
                        {isSelected && <Check className="h-4 w-4 text-teal-600 shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Question 3: Target Specialization Track (Expanded, Clean, No Clunky Icons) */}
              <div className="p-4 rounded-2xl bg-indigo-50/20 border border-indigo-100/90 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-indigo-100 text-indigo-800 flex items-center justify-center text-[11px] font-bold">
                      3
                    </div>
                    <span className="text-xs font-bold text-slate-800">Target Specialization Track</span>
                  </div>
                  <span className="text-[10px] text-indigo-700 font-bold bg-indigo-100/70 px-2 py-0.5 rounded-full">
                    {specializationTracks.length} Specializations
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {specializationTracks.map((track) => {
                    const isSelected = targetCourse === track.id;
                    return (
                      <div
                        key={track.id}
                        onClick={() => setTargetCourse(track.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isSelected
                            ? "border-indigo-600 bg-white shadow-xs text-indigo-950 font-bold"
                            : "border-slate-200 bg-white/70 hover:border-indigo-300 text-slate-700"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {track.title}
                          </div>
                          <div className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                            {track.skills}
                          </div>
                        </div>
                        {isSelected && <Check className="h-4 w-4 text-indigo-600 shrink-0" />}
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
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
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

              {/* Question 5: UNSTOP-STYLE SKILLS TAG MANAGER */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-[11px] font-bold">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold text-slate-900">Skills</span>
                  </div>
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                </div>

                {/* 1. Active Selected Skill Tags (Unstop style with X remove) */}
                {selectedSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1 pb-2 border-b border-dashed border-slate-200">
                    {selectedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 border border-sky-200 text-xs font-semibold animate-in fade-in zoom-in-95 duration-100"
                      >
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="h-4 w-4 rounded-full flex items-center justify-center hover:bg-sky-200 text-sky-700 transition-colors cursor-pointer"
                          aria-label={`Remove ${skill}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* 2. Suggestions Section (Dashed / Rounded Pills like Unstop) */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Suggestions
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                    {availableSuggestions.slice(0, 14).map((suggestion) => (
                      <button
                        type="button"
                        key={suggestion}
                        onClick={() => handleAddSkill(suggestion)}
                        className="px-3 py-1 rounded-full border border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50/70 hover:bg-emerald-50 text-slate-600 hover:text-emerald-800 text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1 group"
                      >
                        <span>{suggestion}</span>
                        <Plus className="h-3 w-3 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Skill Type & Add Input Field */}
                <div className="space-y-1 pt-1">
                  <label className="text-[11px] font-bold text-slate-600">
                    Skills
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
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
                        placeholder="List your skills here, showcasing what you excel at (e.g. SQL, PyTorch, C++)"
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50/60 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddSkill(skillInput)}
                      disabled={!skillInput.trim()}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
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
                  className="w-full text-xs font-bold gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/25 py-2.5"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Initialize Learning Path & Enter</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}

          {/* TAB 2: DIRECT EMAIL & PASSWORD SIGN IN */}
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
              v2.5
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
