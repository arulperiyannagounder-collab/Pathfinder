import React from "react";
import { PlayCircle, Clock, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Progress } from "../ui/Progress";
import { MilestoneNode } from "@/types";

interface CurrentMissionProps {
  onContinue: () => void;
  onStruggle: () => void;
  milestone?: MilestoneNode | null;
}

export function CurrentMission({ onContinue, onStruggle, milestone }: CurrentMissionProps) {
  const title = milestone?.title || "Deep Learning Foundations";
  const description = milestone?.description || "Multi-layer perceptrons, forward/backward propagation calculus, and activation dynamics.";
  const estimatedHours = milestone?.estimated_hours || 14;
  const progressPercent = milestone?.status === "COMPLETED" ? 100 : milestone?.status === "IN_PROGRESS" ? 62 : 20;
  const remainingHours = Math.max(1, Math.round(estimatedHours * ((100 - progressPercent) / 100)));
  const prerequisites = milestone?.prerequisites && milestone.prerequisites.length > 0
    ? milestone.prerequisites
    : ["Python", "NumPy"];

  return (
    <Card glow className="h-full flex flex-col justify-between">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PlayCircle className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-xs font-mono uppercase text-primary font-bold tracking-wider">
              Current Milestone
            </span>
          </div>
          <Badge variant={milestone?.is_remediation ? "remediation" : "primary"} size="sm">
            {milestone?.status ? milestone.status.replace("_", " ") : "In Progress"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-foreground">
            {title}
          </h3>
          <p className="text-xs text-foreground-muted mt-1 leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {/* Progress & Remaining Time */}
        <div className="space-y-2">
          <Progress
            value={progressPercent}
            label="Milestone Progress"
            variant={milestone?.is_remediation ? "amber" : "primary"}
            size="md"
          />
          <div className="flex items-center justify-between text-xs text-foreground-muted font-mono pt-1">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              Estimated remaining: <strong className="text-foreground">{remainingHours} hours</strong>
            </span>
            <span>Total effort: {estimatedHours}h</span>
          </div>
        </div>

        {/* Prerequisites Met */}
        <div className="p-3 rounded-xl bg-background-subtle border border-border/80 flex flex-wrap items-center gap-3 text-xs">
          <span className="text-foreground-subtle font-mono text-[11px] uppercase">Prerequisites:</span>
          <div className="flex flex-wrap items-center gap-2">
            {prerequisites.map((p, i) => (
              <span key={i} className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold font-mono text-[11px]">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{p.replace("node_", "").replace("skill_", "").toUpperCase()}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <Button
            variant="danger"
            size="sm"
            onClick={onStruggle}
            className="text-xs gap-1.5"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>I'm struggling</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={onContinue}
            className="text-xs gap-1.5"
          >
            <span>Continue Learning</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
