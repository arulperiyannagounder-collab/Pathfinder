"use client";

import React, { useState } from "react";
import { BottleneckItem } from "@/types/intelligence";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  Layers,
  ArrowRight,
  Zap,
  Sliders,
  ChevronRight,
  ShieldAlert,
  HelpCircle,
  X
} from "lucide-react";
import { SkillBrandIcon } from "../ui/SkillBrandIcon";

interface BottleneckBannerProps {
  bottleneck?: BottleneckItem;
  onFixBottleneck?: (bottleneck: BottleneckItem) => void;
  onSimulateDelay?: (bottleneck: BottleneckItem) => void;
  onViewImpactInRoadmap?: (bottleneck: BottleneckItem) => void;
}

export function BottleneckBanner({
  bottleneck,
  onFixBottleneck,
  onSimulateDelay,
  onViewImpactInRoadmap,
}: BottleneckBannerProps) {
  const [isChainModalOpen, setIsChainModalOpen] = useState(false);

  if (!bottleneck) return null;

  return (
    <>
      <div className="p-5 sm:p-6 rounded-3xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/30 shadow-card space-y-4 relative overflow-hidden">
        
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-64 h-24 bg-amber-500/10 blur-3xl pointer-events-none rounded-full" />

        {/* Top Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
              <SkillBrandIcon skillName={bottleneck.skill_name} className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                  Primary Bottleneck Detected
                </span>
                <span className="text-xs font-mono text-foreground-subtle">
                  Blocks {bottleneck.downstream_blocked_count} Milestones
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-foreground mt-0.5">
                {bottleneck.skill_name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <div className="px-3 py-1.5 rounded-xl bg-background-card border border-border flex items-center gap-2">
              <span className="text-[10px] uppercase text-foreground-subtle">Roadmap Impact</span>
              <span className="font-extrabold text-amber-500">{bottleneck.percentage_of_roadmap_blocked}% Blocked</span>
            </div>
          </div>
        </div>

        {/* Diagnostic Explanation & Affected Chain */}
        <div className="p-4 rounded-2xl bg-background-card/80 border border-border space-y-3 relative z-10">
          <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
            {bottleneck.why_bottleneck}
          </p>

          {/* Linear Affected Path Chain */}
          <div className="pt-2 border-t border-border flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-[10px] uppercase tracking-wider text-foreground-subtle font-bold mr-1">
              Downstream Chain:
            </span>
            {bottleneck.affected_path.map((step, idx) => (
              <React.Fragment key={idx}>
                <span className={`px-2.5 py-1 rounded-lg border text-[11px] ${
                  idx === 0
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400 font-bold"
                    : "bg-background-subtle border-border text-foreground-muted"
                }`}>
                  {step}
                </span>
                {idx < bottleneck.affected_path.length - 1 && (
                  <ChevronRight className="h-3.5 w-3.5 text-foreground-subtle shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 relative z-10">
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onFixBottleneck?.(bottleneck)}
              className="text-xs gap-1.5 bg-amber-600 hover:bg-amber-700 text-white border-transparent shadow-sm"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Fix Bottleneck Lab</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onSimulateDelay?.(bottleneck)}
              className="text-xs gap-1.5"
            >
              <Sliders className="h-3.5 w-3.5 text-amber-500" />
              <span>Simulate Delay</span>
            </Button>
          </div>

          <button
            onClick={() => onViewImpactInRoadmap?.(bottleneck)}
            className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Highlight in DAG Roadmap</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
