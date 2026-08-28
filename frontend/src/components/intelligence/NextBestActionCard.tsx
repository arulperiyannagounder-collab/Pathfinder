"use client";

import React, { useState } from "react";
import { NextBestActionResponse } from "@/types/intelligence";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  Compass,
  ArrowRight,
  Zap,
  Target,
  BookOpen,
  PlayCircle,
  HelpCircle,
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Award
} from "lucide-react";

interface NextBestActionCardProps {
  action: NextBestActionResponse;
  onExecuteAction?: (action: NextBestActionResponse) => void;
}

export function NextBestActionCard({
  action,
  onExecuteAction,
}: NextBestActionCardProps) {
  const [showWhy, setShowWhy] = useState(false);

  return (
    <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-background-card to-background-card border border-emerald-500/30 shadow-card space-y-4 relative overflow-hidden">
      
      {/* Ambient Top Glow */}
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-emerald-500/15 blur-3xl pointer-events-none rounded-full" />

      {/* Header */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs font-mono uppercase tracking-wider font-extrabold text-foreground">
                Best Next Action
              </h4>
              <Badge variant="primary" size="sm" className="font-mono text-[10px]">
                Score: {action.action_score}
              </Badge>
            </div>
            <p className="text-[11px] text-foreground-subtle">
              Calibrated highest-impact next step for immediate acceleration
            </p>
          </div>
        </div>

        <Badge
          variant={action.impact_level === "CRITICAL" ? "danger" : "warning"}
          size="sm"
          className="font-mono uppercase font-bold"
        >
          {action.impact_level} IMPACT
        </Badge>
      </div>

      {/* Main Action Box */}
      <div className="p-4 rounded-2xl bg-background-card/90 border border-border space-y-2.5 relative z-10">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono uppercase text-foreground-subtle">
              {action.milestone_title}
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-foreground mt-0.5">
              {action.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background-subtle border border-border text-xs font-mono shrink-0">
            <Clock className="h-3.5 w-3.5 text-emerald-500" />
            <span className="font-bold text-foreground">{action.estimated_minutes} min</span>
          </div>
        </div>

        {/* Why this now accordion */}
        <div className="pt-2 border-t border-border">
          <button
            onClick={() => setShowWhy(!showWhy)}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center justify-between w-full cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5" />
              <span>Why this action right now?</span>
            </span>
            {showWhy ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          {showWhy && (
            <div className="mt-2 space-y-1.5 animate-in fade-in duration-150">
              {action.why_reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-foreground-muted">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Trigger Button */}
      <div className="pt-1 relative z-10 flex justify-end">
        <Button
          variant="primary"
          size="sm"
          onClick={() => onExecuteAction?.(action)}
          className="w-full sm:w-auto text-xs gap-1.5"
        >
          <Zap className="h-3.5 w-3.5" />
          <span>{action.action_button_label}</span>
        </Button>
      </div>
    </div>
  );
}
