"use client";

import React from "react";
import { Compass, Sliders, Activity, Layers, Bot, User, CheckCircle2 } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { PathFinderLogo } from "./ui/PathFinderLogo";

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  readinessScore: number;
  targetRoleName: string;
  onOpenAssistant: () => void;
  onOpenOnboarding: () => void;
}

export function Navigation({
  activeTab,
  setActiveTab,
  readinessScore,
  targetRoleName,
  onOpenAssistant,
  onOpenOnboarding,
}: NavigationProps) {
  const tabs = [
    { id: "dashboard", label: "Mission Control", icon: Activity },
    { id: "roadmap", label: "Roadmap DAG", icon: Layers },
    { id: "skills", label: "Skill Gap Matrix", icon: Compass },
    { id: "simulator", label: "What-If Simulator", icon: Sliders },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1 shadow-xs">
            <PathFinderLogo size={28} variant="original" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight text-slate-900 font-mono">
                PATH<span className="text-emerald-600">FINDER</span>
              </span>
              <Badge variant="primary" size="sm" className="hidden sm:inline-flex">
                v1.0 AI
              </Badge>
            </div>
            <p className="text-[10px] text-slate-500 hidden sm:block">
              Outcome-First Career Pathway Engine
            </p>
          </div>
        </div>

        {/* Center Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "bg-white text-emerald-700 font-semibold shadow-sm border border-slate-200/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-emerald-600" : "text-slate-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Stats & Actions */}
        <div className="flex items-center gap-3">
          {/* Target Role & Readiness Pills */}
          <div className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
            <div className="text-right">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Goal</div>
              <div className="text-xs font-semibold text-slate-800 max-w-[140px] truncate">{targetRoleName}</div>
            </div>
            <div className="h-7 w-[1px] bg-emerald-200" />
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Readiness</div>
              <div className="text-xs font-bold text-emerald-700 font-mono">
                {Math.round(readinessScore)}%
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onOpenOnboarding}
            className="text-xs"
          >
            <User className="h-3.5 w-3.5 text-emerald-600" />
            <span className="hidden sm:inline">Profile</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={onOpenAssistant}
            className="text-xs gap-1.5"
          >
            <Bot className="h-3.5 w-3.5" />
            <span>AI Assistant</span>
          </Button>
        </div>
      </div>

      {/* Mobile Sub-Navigation */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-white py-2 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 text-[10px] font-medium py-1 px-2 rounded-lg cursor-pointer ${
                isActive ? "text-emerald-700 bg-emerald-50 font-semibold" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
