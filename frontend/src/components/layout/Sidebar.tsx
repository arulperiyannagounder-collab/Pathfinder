"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Layers,
  BarChart2,
  BookOpen,
  User,
  Zap,
  Bot,
  Sun,
  Moon,
  ChevronDown,
  Check,
  LogIn,
  Target,
  ShieldCheck,
  X,
  Radio
} from "lucide-react";
import { teamAetosLearners, LearnerProfile } from "@/lib/demo-data/learner";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { PathFinderLogo } from "../ui/PathFinderLogo";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: string;
  onNavigate: (viewId: string) => void;
  activeLearner: LearnerProfile;
  onSelectLearner: (learner: LearnerProfile) => void;
  onOpenWhatIf: () => void;
  onOpenAssistant: () => void;
  onOpenAuth: () => void;
  onSignOut?: () => void;
  isLiveBackend?: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function Sidebar({
  isOpen,
  onClose,
  activeView,
  onNavigate,
  activeLearner,
  onSelectLearner,
  onOpenWhatIf,
  onOpenAssistant,
  onOpenAuth,
  onSignOut,
  isLiveBackend = false,
  theme,
  onToggleTheme,
}: SidebarProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState<boolean>(false);

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard, badge: "Dashboard" },
    { id: "roadmap", label: "DAG Roadmap", icon: Layers, badge: "Prereqs" },
    { id: "skills", label: "Skill Gaps", icon: BarChart2, badge: "Matrix" },
    { id: "resources", label: "Resources", icon: BookOpen, badge: "Catalog" },
    { id: "passport", label: "Skill Passport", icon: User, badge: "Verified" },
  ];

  return (
    <>
      {/* Mobile Overlay / Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-200"
        />
      )}

      {/* 🧭 Fixed Sidebar Navigation Panel (Stays fixed when page scrolls) */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-40 w-64 xl:w-72 h-screen bg-background-card border-r border-border flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-xl select-none",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* TOP SECTION: Branding & Active Target Role */}
        <div className="p-4 space-y-4 border-b border-border/80 shrink-0">
          {/* Brand Header */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                onNavigate("overview");
                onClose();
              }}
              className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
            >
              <div className="h-10 w-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-1 shadow-sm group-hover:scale-105 transition-all">
                <PathFinderLogo size={32} variant="original" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base tracking-tight text-foreground font-mono">
                    PathFinder
                  </span>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:bg-white/10 dark:text-white border border-emerald-500/30 dark:border-white/20">
                    PROTOTYPE
                  </span>
                </div>
                <p className="text-[10px] text-foreground-subtle font-medium">
                  AI Career Readiness Engine
                </p>
              </div>
            </button>

            {/* Mobile Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background-subtle lg:hidden cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Active Goal Quick Pill / Card */}
          <div className="p-3 rounded-2xl bg-background-subtle border border-border space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-foreground-subtle flex items-center gap-1">
                <Target className="h-3.5 w-3.5 text-emerald-500 dark:text-white" />
                Target Role
              </span>
              <span className="font-bold text-emerald-600 dark:text-white font-mono">
                {activeLearner.careerReadinessScore}% Ready
              </span>
            </div>
            <div className="text-xs font-bold text-foreground truncate">
              {activeLearner.targetRole}
            </div>
            <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-emerald-600 dark:bg-white h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, activeLearner.careerReadinessScore)}%` }}
              />
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: Primary Navigation Links & Intelligence Tools */}
        <div className="flex-1 px-3 py-3 space-y-4 overflow-y-auto">
          {/* Main Navigation Tabs */}
          <div className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-wider text-foreground-subtle font-semibold">
              Navigation
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-150 cursor-pointer",
                    isActive
                      ? "bg-emerald-600 text-white dark:bg-white dark:text-black shadow-md shadow-emerald-600/25 dark:shadow-white/10 scale-[1.02]"
                      : "text-foreground-muted hover:text-foreground hover:bg-background-subtle"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isActive
                          ? "text-white dark:text-black"
                          : "text-emerald-500 dark:text-white/70"
                      )}
                    />
                    <span>{item.label}</span>
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-mono px-1.5 py-0.5 rounded-md",
                      isActive
                        ? "bg-white/20 text-white dark:bg-black/15 dark:text-black"
                        : "bg-background border border-border text-foreground-subtle"
                    )}
                  >
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Intelligence Tools */}
          <div className="space-y-1 pt-2 border-t border-border/60">
            <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-wider text-foreground-subtle font-semibold">
              Intelligence Tools
            </div>

            <button
              onClick={() => {
                onOpenWhatIf();
                onClose();
              }}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-2xl text-xs font-semibold text-foreground-muted hover:text-foreground hover:bg-background-subtle border border-transparent hover:border-border transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <Zap className="h-4 w-4 text-emerald-500 dark:text-white group-hover:scale-110 transition-transform" />
                <span>What-If Simulator</span>
              </div>
              <span className="text-[10px] text-foreground-subtle font-mono">Simulate</span>
            </button>

            <button
              onClick={() => {
                onOpenAssistant();
                onClose();
              }}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-2xl text-xs font-semibold text-foreground-muted hover:text-foreground hover:bg-background-subtle border border-transparent hover:border-border transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <Bot className="h-4 w-4 text-emerald-500 dark:text-white group-hover:scale-110 transition-transform" />
                <span>AI Career Guide</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-white/10 dark:text-white">
                Live
              </span>
            </button>
          </div>
        </div>

        {/* BOTTOM SECTION: Theme Toggle, Profile Switcher & API Status */}
        <div className="p-3 border-t border-border/80 bg-background-subtle/50 space-y-2.5 shrink-0">
          
          {/* Quick Bar: Theme Switcher + API Status */}
          <div className="flex items-center justify-between gap-2 px-1">
            {/* 🌓 Icon-Only Theme Switcher */}
            <button
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-background-card hover:bg-background-cardHover border border-border text-foreground transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95 group"
              title={`Switch to ${theme === "light" ? "Dark (Pure Black & White)" : "Light (Emerald & White)"} Mode`}
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 text-emerald-600 group-hover:-rotate-12 transition-transform" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400 group-hover:rotate-45 transition-transform" />
              )}
            </button>

            {/* API Status Badge */}
            <div
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border",
                isLiveBackend
                  ? "bg-emerald-500/10 text-emerald-600 dark:bg-white/10 dark:text-white border-emerald-500/30 dark:border-white/20"
                  : "bg-amber-500/10 text-amber-600 dark:bg-white/5 dark:text-zinc-300 border-amber-500/30 dark:border-zinc-700"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isLiveBackend ? "bg-emerald-500 dark:bg-white animate-pulse" : "bg-amber-400 dark:bg-zinc-400"
                )}
              />
              <span>{isLiveBackend ? "API Live" : "Demo"}</span>
            </div>
          </div>

          {/* User Profile & Persona Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="w-full flex items-center justify-between p-2 rounded-2xl bg-background-card hover:bg-background-cardHover border border-border transition-all cursor-pointer text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-7 w-7 rounded-xl bg-emerald-600 dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
                  {activeLearner.name.charAt(0)}
                </div>
                <div className="text-left truncate">
                  <div className="font-bold text-foreground truncate leading-tight">
                    {activeLearner.name}
                  </div>
                  <div className="text-[10px] text-foreground-subtle truncate">
                    {activeLearner.college}
                  </div>
                </div>
              </div>
              <ChevronDown className={cn("h-3.5 w-3.5 text-foreground-muted transition-transform shrink-0", isUserMenuOpen && "rotate-180")} />
            </button>

            {/* Persona Switcher Dropdown */}
            {isUserMenuOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-background-card border border-border rounded-3xl shadow-2xl p-3 space-y-2 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl">
                <div className="px-2 pb-2 border-b border-border flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-foreground">Team Aetos Profiles</div>
                    <div className="text-[10px] text-foreground-subtle">1-Click Instant Persona Switch</div>
                  </div>
                </div>

                <div className="space-y-1 max-h-56 overflow-y-auto">
                  {teamAetosLearners.map((learner) => {
                    const isSelected = learner.id === activeLearner.id;
                    return (
                      <button
                        key={learner.id}
                        onClick={() => {
                          onSelectLearner(learner);
                          setIsUserMenuOpen(false);
                        }}
                        className={cn(
                          "w-full text-left p-2 rounded-2xl text-xs flex items-center justify-between transition-all cursor-pointer",
                          isSelected
                            ? "bg-emerald-500/15 text-emerald-700 dark:bg-white dark:text-black font-bold shadow-xs border border-emerald-500/30 dark:border-white"
                            : "hover:bg-background-subtle text-foreground-muted hover:text-foreground"
                        )}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={cn(
                            "h-5 w-5 rounded-lg flex items-center justify-center font-bold text-[10px] shrink-0",
                            isSelected
                              ? "bg-emerald-600 text-white dark:bg-black dark:text-white"
                              : "bg-foreground/10 text-foreground"
                          )}>
                            {learner.name.charAt(0)}
                          </div>
                          <div className="truncate">
                            <div className="font-semibold truncate leading-tight">
                              {learner.name}
                            </div>
                            <div className="text-[9px] opacity-75 truncate">
                              {learner.targetRole}
                            </div>
                          </div>
                        </div>
                        {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-border space-y-1">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full text-xs gap-1.5 rounded-xl"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Open Auth & Custom Profile</span>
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
      </aside>
    </>
  );
}

