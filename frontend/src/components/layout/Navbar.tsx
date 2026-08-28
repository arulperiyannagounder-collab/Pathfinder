"use client";

import React, { useState, useEffect } from "react";
import {
  Compass,
  LayoutDashboard,
  Layers,
  BarChart2,
  BookOpen,
  Bot,
  Sun,
  Moon,
  ChevronDown,
  User,
  Check,
  LogIn,
  Zap
} from "lucide-react";
import { teamAetosLearners, LearnerProfile } from "@/lib/demo-data/learner";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { PathFinderLogo } from "../ui/PathFinderLogo";

interface NavbarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  activeLearner: LearnerProfile;
  onSelectLearner: (learner: LearnerProfile) => void;
  onOpenWhatIf: () => void;
  onOpenAssistant: () => void;
  onOpenAuth: () => void;
  onSignOut?: () => void;
  isLiveBackend?: boolean;
}

export function Navbar({
  activeView,
  onNavigate,
  activeLearner,
  onSelectLearner,
  onOpenWhatIf,
  onOpenAssistant,
  onOpenAuth,
  onSignOut,
  isLiveBackend = false,
}: NavbarProps) {
  const [isThemeDark, setIsThemeDark] = useState<boolean>(false); // Default: Light White & Green Combo
  const [isUserMenuOpen, setIsUserMenuOpen] = useState<boolean>(false);
  const [isRippling, setIsRippling] = useState<boolean>(false);

  // Initialize and synchronize theme from document or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("pathfinder-theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsThemeDark(true);
    } else if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsThemeDark(false);
    } else {
      // Default: Light Theme (White & Emerald Green)
      document.documentElement.classList.remove("dark");
      setIsThemeDark(false);
    }
  }, []);

  const toggleTheme = () => {
    // Trigger tactile ripple wave animation
    setIsRippling(true);
    setTimeout(() => setIsRippling(false), 600);

    const nextDark = !isThemeDark;
    setIsThemeDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("pathfinder-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("pathfinder-theme", "light");
    }
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "roadmap", label: "DAG Roadmap", icon: Layers },
    { id: "skills", label: "Skill Gaps", icon: BarChart2 },
    { id: "resources", label: "Resources", icon: BookOpen },
    { id: "passport", label: "Skill Passport", icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background-card/85 backdrop-blur-xl transition-colors duration-300 shadow-xs">
      
      {/* Expanding Ripple Overlay Animation */}
      {isRippling && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          <div
            className={`absolute top-4 right-24 sm:right-40 w-24 h-24 rounded-full animate-theme-ripple ${
              isThemeDark
                ? "bg-emerald-500/20 shadow-[0_0_100px_rgba(16,185,129,0.4)]"
                : "bg-amber-400/20 shadow-[0_0_100px_rgba(245,158,11,0.4)]"
            }`}
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo & Tag */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("overview")}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="h-10 w-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-1 shadow-sm shadow-emerald-500/10 group-hover:scale-105 group-hover:shadow-md transition-all">
              <PathFinderLogo size={32} variant="original" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-foreground bg-gradient-to-r from-foreground via-foreground to-emerald-600 dark:to-emerald-400 bg-clip-text">
                  PathFinder
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  PROTOTYPE
                </span>
              </div>
              <p className="text-[10px] text-foreground-subtle hidden sm:block font-medium">
                AI Career Readiness Engine
              </p>
            </div>
          </button>
        </div>

        {/* Primary Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-background-subtle p-1 rounded-2xl border border-border overflow-x-auto shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-[1.02]"
                    : "text-foreground-muted hover:text-foreground hover:bg-background-card"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-emerald-500"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Tools & Switchers */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          
          {/* Quick What-If Simulator Trigger */}
          <button
            onClick={onOpenWhatIf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95 shrink-0 whitespace-nowrap"
            title="Launch What-If Timeline Simulator"
          >
            <Zap className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="whitespace-nowrap font-medium">What-If</span>
          </button>

          {/* Quick AI Assistant Trigger */}
          <button
            onClick={onOpenAssistant}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95 shrink-0 whitespace-nowrap"
            title="Launch PathFinder AI Career Guide"
          >
            <Bot className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="whitespace-nowrap font-medium">AI Guide</span>
          </button>

          {/* 🌓 Interactive Icon-Only Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="relative inline-flex items-center justify-center h-8 w-8 rounded-full bg-background-subtle border border-border text-foreground hover:bg-background-card hover:border-emerald-500/40 transition-all cursor-pointer shadow-xs shrink-0 group"
            title={`Switch to ${isThemeDark ? "Light (White & Emerald)" : "Dark (Pure Black & White)"} Mode`}
          >
            {isThemeDark ? (
              <Sun className="h-4 w-4 text-amber-400 group-hover:rotate-45 transition-transform" />
            ) : (
              <Moon className="h-4 w-4 text-emerald-600 group-hover:-rotate-12 transition-transform" />
            )}
          </button>

          {/* Direct Sign In / Login Button (Single Line) */}
          <button
            onClick={onOpenAuth}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-all cursor-pointer shadow-sm shadow-emerald-600/25 hover:scale-[1.02] active:scale-95 shrink-0 whitespace-nowrap"
            title="Open Login & Student Registration"
          >
            <LogIn className="h-3.5 w-3.5 text-white shrink-0" />
            <span className="whitespace-nowrap font-semibold">Log In</span>
          </button>

          {/* User Profile & Quick Team Aetos Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl bg-background-subtle hover:bg-background-card border border-border transition-all cursor-pointer text-xs font-medium hover:border-emerald-500/40"
            >
              <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-bold text-[11px] shadow-xs">
                {activeLearner.name.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <div className="font-bold text-foreground truncate max-w-[100px] leading-tight">
                  {activeLearner.name}
                </div>
                <div className="text-[10px] text-foreground-subtle">
                  {activeLearner.college}
                </div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-foreground-muted" />
            </button>

            {/* Dropdown Menu for 1-Click Profile Switch & Auth */}
            {isUserMenuOpen && (
              <div
                className="absolute right-0 mt-2 w-72 bg-background-card border border-border rounded-3xl shadow-card p-3.5 space-y-3 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl"
              >
                <div className="px-2 pt-1 pb-2 border-b border-border flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-foreground">
                      Team Aetos Profiles
                    </div>
                    <div className="text-[10px] text-foreground-subtle">
                      1-Click Instant Persona Switcher
                    </div>
                  </div>
                  <Badge variant={isLiveBackend ? "success" : "warning"} size="sm">
                    {isLiveBackend ? "API Live" : "Demo"}
                  </Badge>
                </div>

                {/* Team Members List */}
                <div className="space-y-1">
                  {teamAetosLearners.map((learner) => {
                    const isSelected = learner.id === activeLearner.id;
                    return (
                      <button
                        key={learner.id}
                        onClick={() => {
                          onSelectLearner(learner);
                          setIsUserMenuOpen(false);
                        }}
                        className={`w-full text-left p-2 rounded-2xl text-xs flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-semibold shadow-xs"
                            : "hover:bg-background-subtle text-foreground-muted hover:text-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-lg bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-[10px]">
                            {learner.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-foreground leading-tight">
                              {learner.name} ({learner.college})
                            </div>
                            <div className="text-[10px] text-foreground-subtle truncate max-w-[160px]">
                              {learner.targetRole}
                            </div>
                          </div>
                        </div>
                        {isSelected && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-border flex flex-col gap-1.5">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full text-xs gap-1.5"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Open Auth Dialog</span>
                  </Button>

                  {onSignOut && (
                    <button
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        onSignOut();
                      }}
                      className="w-full py-1.5 px-3 rounded-xl border border-border hover:border-rose-500/30 hover:bg-rose-500/10 text-foreground-muted hover:text-rose-500 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <User className="h-3.5 w-3.5" />
                      <span>Switch Student / Portal Gate</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
