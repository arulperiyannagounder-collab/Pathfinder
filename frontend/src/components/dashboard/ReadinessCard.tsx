"use client";

import React from "react";
import { ShieldCheck, TrendingUp } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { demoLearner } from "@/lib/demo-data/learner";

interface ReadinessCardProps {
  score?: number;
  summary?: string;
  targetRole?: string;
}

export function ReadinessCard({
  score = demoLearner.careerReadinessScore,
  summary = demoLearner.summary,
  targetRole = demoLearner.targetRole,
}: ReadinessCardProps) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-sm">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Career Readiness</span>
          </CardTitle>
          <Badge variant="primary" size="sm">
            {score}%
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-5">
          {/* Circular Progress Gauge */}
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 130 130">
              <circle
                cx="65"
                cy="65"
                r={radius}
                stroke="#1F293D"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="65"
                cy="65"
                r={radius}
                stroke="#3B82F6"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-700 ease-out"
                style={{ filter: "drop-shadow(0 0 6px rgba(59, 130, 246, 0.4))" }}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold font-mono text-foreground">
                {score}%
              </span>
              <span className="text-[9px] uppercase font-mono text-foreground-subtle">
                Readiness
              </span>
            </div>
          </div>

          {/* Text summary */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-medium text-primary">
              <TrendingUp className="h-3 w-3" />
              <span>Target: {targetRole}</span>
            </div>
            <p className="text-xs text-foreground-muted leading-relaxed">
              {summary}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
