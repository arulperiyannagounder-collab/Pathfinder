"use client";

import React from "react";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Progress } from "../ui/Progress";
import { demoWeeklyGoals } from "@/lib/demo-data/activity";
import { demoLearner } from "@/lib/demo-data/learner";

export function WeeklyProgress() {
  const percent = (demoLearner.weeklyHoursCompleted / demoLearner.weeklyHoursTarget) * 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-emerald-500" />
            <span>This Week's Plan</span>
          </CardTitle>
          <span className="text-xs font-mono text-foreground font-semibold">
            {demoLearner.weeklyHoursCompleted} / {demoLearner.weeklyHoursTarget} hrs
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <Progress
          value={percent}
          variant="emerald"
          size="sm"
          showValue={false}
        />

        <div className="space-y-2">
          {demoWeeklyGoals.map((goal) => (
            <div
              key={goal.id}
              className="flex items-center justify-between p-2 rounded-lg bg-background-subtle border border-border/60 text-xs"
            >
              <div className="flex items-center gap-2">
                {goal.completed ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <Circle className="h-4 w-4 text-foreground-subtle shrink-0" />
                )}
                <span className={goal.completed ? "line-through text-foreground-muted font-medium" : "text-foreground font-semibold"}>
                  {goal.title}
                </span>
              </div>
              <span className="font-mono text-[11px] text-foreground-subtle">
                {goal.estimatedHours}h
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
