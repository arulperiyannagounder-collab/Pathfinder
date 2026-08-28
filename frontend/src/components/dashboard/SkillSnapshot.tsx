import React from "react";
import { BarChart3, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Progress } from "../ui/Progress";
import { demoSkills } from "@/lib/demo-data/skills";
import { SkillGapItem } from "@/types";

interface SkillSnapshotProps {
  onViewAll?: () => void;
  skills?: SkillGapItem[];
}

export function SkillSnapshot({ onViewAll, skills }: SkillSnapshotProps) {
  const displaySkills = skills && skills.length > 0
    ? skills.slice(0, 6).map(s => ({
        id: s.skill_id,
        name: s.skill_name,
        currentProficiency: Math.round(s.current_proficiency),
        targetProficiency: Math.round(s.required_proficiency),
      }))
    : demoSkills.slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-sm">
            <BarChart3 className="h-4 w-4 text-accent-cyan" />
            <span>Skill Snapshot</span>
          </CardTitle>
          {onViewAll && (
            <button
              onClick={onViewAll}
              className="text-xs text-primary hover:text-primary-hover flex items-center gap-1 font-medium cursor-pointer"
            >
              <span>Detailed Matrix</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3.5">
        {displaySkills.map((skill) => (
          <div key={skill.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{skill.name}</span>
              <span className="font-mono text-foreground-muted">
                {skill.currentProficiency}% <span className="text-foreground-subtle">/ {skill.targetProficiency}%</span>
              </span>
            </div>
            <Progress
              value={skill.currentProficiency}
              variant={
                skill.currentProficiency >= 60
                  ? "emerald"
                  : skill.currentProficiency >= 30
                  ? "primary"
                  : "amber"
              }
              size="sm"
              showValue={false}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
