"use client";

import React from "react";
import { Activity, CheckCircle2, PlayCircle, Award } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { demoActivities } from "@/lib/demo-data/activity";

export function ActivityTimeline() {
  const getIcon = (type: string) => {
    switch (type) {
      case "quiz":
        return <Award className="h-3.5 w-3.5 text-emerald-500" />;
      case "milestone":
        return <PlayCircle className="h-3.5 w-3.5 text-primary" />;
      default:
        return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Activity className="h-4 w-4 text-primary" />
          <span>Path Activity</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="relative pl-5 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-border">
          {demoActivities.map((act) => (
            <div key={act.id} className="relative space-y-0.5">
              {/* Dot */}
              <div className="absolute -left-5 top-1 h-3 w-3 rounded-full bg-background-card border-2 border-primary" />
              
              <div className="text-[11px] font-mono text-foreground-subtle uppercase">
                {act.timeframe}
              </div>
              <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                {getIcon(act.type)}
                <span>{act.title}</span>
              </div>
              {act.description && (
                <p className="text-[11px] text-foreground-muted">
                  {act.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
