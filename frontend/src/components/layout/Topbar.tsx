"use client";

import React from "react";
import {
  Menu,
  Sliders,
  Bot,
  Activity,
  Wifi,
  WifiOff
} from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { demoLearner } from "@/lib/demo-data/learner";

interface TopbarProps {
  onToggleSidebar: () => void;
  onOpenAssistant?: () => void;
  onOpenOnboarding?: () => void;
  onOpenSimulator?: () => void;
  onOpenAuth?: () => void;
  pageTitle?: string;
  learnerName?: string;
  targetRoleName?: string;
  isLiveBackend?: boolean;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
}

export function Topbar({
  onToggleSidebar,
  onOpenAssistant,
  onOpenOnboarding,
  onOpenSimulator,
  onOpenAuth,
  pageTitle,
  learnerName = demoLearner.name,
  targetRoleName = demoLearner.targetRole,
  isLiveBackend = false,
  theme = "light",
  onToggleTheme,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-background/90 border-b border-border backdrop-blur-md px-4 sm:px-6 flex items-center justify-between transition-colors duration-200">
      
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-foreground-muted hover:text-foreground hover:bg-background-card lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        {pageTitle && (
          <h1 className="text-sm sm:text-base font-semibold text-foreground font-sans">
            {pageTitle}
          </h1>
        )}
      </div>

      {/* Right Actions: Theme Toggle, Backend Status, Simulator, Assistant, Profile */}
      <div className="flex items-center gap-2.5">
        
        {/* Backend Status Indicator */}
        <div
          title={isLiveBackend ? "Connected to FastAPI Backend (http://localhost:8000)" : "Running in Demo Fallback Mode"}
          className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border transition-colors ${
            isLiveBackend
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
              : "bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-500/30"
          }`}
        >
          {isLiveBackend ? (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>API Live</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Demo Mode</span>
            </>
          )}
        </div>

        {/* Theme Toggle Button (Light Emerald / Dark) */}
        {onToggleTheme && (
          <button
            onClick={onToggleTheme}
            title={theme === "light" ? "Switch to Dark Theme" : "Switch to Emerald Green & White Light Theme"}
            className="p-2 rounded-xl border border-border bg-background-card hover:bg-background-cardHover text-foreground transition-all cursor-pointer flex items-center justify-center"
          >
            {theme === "light" ? (
              <span className="text-sm" role="img" aria-label="moon">🌙</span>
            ) : (
              <span className="text-sm" role="img" aria-label="sun">☀️</span>
            )}
          </button>
        )}

        {/* Simulator Button */}
        {onOpenSimulator && (
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenSimulator}
            className="hidden sm:inline-flex text-xs gap-1.5"
          >
            <Sliders className="h-3.5 w-3.5 text-emerald-500" />
            <span>Simulator</span>
          </Button>
        )}

        {/* AI Assistant Button */}
        {onOpenAssistant && (
          <Button
            variant="primary"
            size="sm"
            onClick={onOpenAssistant}
            className="text-xs gap-1.5"
          >
            <Bot className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">AI Assistant</span>
          </Button>
        )}

        {/* User Pill / Login Switcher */}
        <div
          onClick={onOpenAuth || onOpenOnboarding}
          title="Click to switch Team Aetos learner or log in"
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-background-card border border-border hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all cursor-pointer select-none"
        >
          <div className="h-6 w-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xs font-bold font-mono">
            {(learnerName || "A").charAt(0).toUpperCase()}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-semibold text-foreground leading-none">
              {learnerName}
            </div>
            <div className="text-[10px] text-foreground-subtle leading-none mt-0.5 max-w-[140px] truncate">
              {targetRoleName}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
