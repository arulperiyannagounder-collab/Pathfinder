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
      <div className="h-64 flex items-center justify-center text-xs text-slate-400 font-mono">
        No skill data available
      </div>
    );
  }

  return (
    <div className="w-full h-80 flex flex-col items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="72%" data={chartData}>
          {/* High-contrast crisp polar grid */}
          <PolarGrid stroke="currentColor" className="text-slate-300 dark:text-zinc-700" strokeDasharray="3 3" strokeWidth={1.2} />
          
          {/* Bold, prominent skill labels */}
          <PolarAngleAxis
            dataKey="skill"
            tick={{
              fill: "currentColor",
              fontSize: 11,
              fontFamily: "inherit",
              fontWeight: 700,
            }}
            className="text-slate-800 dark:text-zinc-100"
          />
          
          {/* Prominent radius axis */}
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: "#64748B", fontSize: 10, fontWeight: 600 }}
            stroke="#94A3B8"
            className="dark:text-zinc-400"
          />
          
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--background-card, #FFFFFF)",
              borderColor: "var(--border, #CBD5E1)",
              borderRadius: "1rem",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.15)",
              fontSize: "12px",
              fontWeight: 600,
              color: "var(--foreground, #0F172A)",
            }}
          />
          
          <Legend
            wrapperStyle={{
              paddingTop: "14px",
              fontSize: "12px",
              fontWeight: 700,
            }}
          />
          
          {/* Target Requirement: Vibrant Indigo/Blue with dashed stroke & markers */}
          <Radar
            name="Target Benchmark"
            dataKey="Target"
            stroke="#2563EB"
            fill="#3B82F6"
            fillOpacity={0.2}
            strokeWidth={2.5}
            strokeDasharray="4 4"
            dot={{ r: 3.5, fill: "#2563EB", strokeWidth: 1.5, stroke: "#FFFFFF" }}
          />

          {/* Learner Skill Twin: High-contrast Vibrant Emerald with solid stroke & markers */}
          <Radar
            name="Learner Skill Twin"
            dataKey="Learner"
            stroke="#059669"
            fill="#10B981"
            fillOpacity={0.45}
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#059669", strokeWidth: 1.5, stroke: "#FFFFFF" }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
