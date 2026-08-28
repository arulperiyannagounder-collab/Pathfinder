import React from "react";
import { AlertCircle, ArrowUpRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { demoPriorityGaps, SkillComparison } from "@/lib/demo-data/skills";
import { SkillGapItem } from "@/types";

interface BiggestGapsProps {
  onSelectGap?: (gap: any) => void;
  gaps?: SkillGapItem[];
}

export function BiggestGaps({ onSelectGap, gaps }: BiggestGapsProps) {
  const displayGaps = gaps && gaps.length > 0
    ? gaps.slice(0, 4).map((g) => ({
        id: g.skill_id,
        name: g.skill_name,
        gapValue: Math.round(g.gap_value),
        prerequisiteName: g.prerequisites[0] || "Foundations",
        severity: g.gap_severity,
        raw: g,
      }))
    : demoPriorityGaps.slice(0, 3).map(g => ({ ...g, raw: g }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <AlertCircle className="h-4 w-4 text-accent-rose" />
          <span>Biggest Priority Gaps</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {displayGaps.map((gap, index) => (
          <div
            key={gap.id}
            onClick={() => onSelectGap?.(gap.raw)}
            className="p-3.5 rounded-xl bg-background-subtle border border-border hover:border-slate-500 hover:bg-background-cardHover/60 transition-all flex items-center justify-between cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-lg bg-background-card border border-border flex items-center justify-center font-mono text-xs font-bold text-foreground-muted">
                0{index + 1}
              </span>
              <div>
                <h4 className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5">
                  {gap.name}
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h4>
                <p className="text-[11px] text-foreground-subtle">
                  Gap: {gap.gapValue}% • Prereq: {gap.prerequisiteName}
                </p>
              </div>
            </div>

            <Badge
              variant={gap.severity === "CRITICAL" ? "danger" : "warning"}
              size="sm"
            >
              {gap.severity}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
