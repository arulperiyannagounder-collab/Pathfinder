"use client";

import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  Legend
} from "recharts";
import { SkillGapItem } from "@/types";

interface SkillRadarChartProps {
  gaps: SkillGapItem[];
}

export function SkillRadarChart({ gaps }: SkillRadarChartProps) {
  const chartData = gaps.slice(0, 8).map((item) => ({
    skill: item.skill_name.length > 14 ? `${item.skill_name.slice(0, 12)}…` : item.skill_name,
    Learner: Math.round(item.current_proficiency),
    Target: Math.round(item.required_proficiency),
    fullSkill: item.skill_name,
  }));

  if (chartData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-xs text-slate-400">
        No skill data available
      </div>
    );
  }

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
          <PolarGrid stroke="#E2E8F0" strokeDasharray="3 3" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: "#475569", fontSize: 11, fontFamily: "monospace", fontWeight: 500 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: "#94A3B8", fontSize: 9 }}
            stroke="#CBD5E1"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              borderColor: "#CBD5E1",
              borderRadius: "0.75rem",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
              fontSize: "12px",
              color: "#0F172A",
            }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: "10px",
              fontSize: "11px",
            }}
          />
          <Radar
            name="Learner Skill Twin"
            dataKey="Learner"
            stroke="#059669"
            fill="#059669"
            fillOpacity={0.35}
          />
          <Radar
            name="Target Requirement"
            dataKey="Target"
            stroke="#0D9488"
            fill="#0D9488"
            fillOpacity={0.15}
            strokeDasharray="4 4"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
