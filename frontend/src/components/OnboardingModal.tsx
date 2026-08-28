"use client";

import React, { useState } from "react";
import { ProfileIntakeRequest, ProfileIntakeResponse, TargetRole } from "@/types";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { PathFinderLogo } from "./ui/PathFinderLogo";
import {
  X,
  Compass,
  Bot,
  ArrowRight,
  CheckCircle2,
  Clock,
  Briefcase
} from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  roles: any[];
  onIntakeComplete: (data: ProfileIntakeResponse) => void;
  onRunIntake: (req: ProfileIntakeRequest) => Promise<ProfileIntakeResponse | null>;
}

export function OnboardingModal({
  isOpen,
  onClose,
  roles,
  onIntakeComplete,
  onRunIntake,
}: OnboardingModalProps) {
  const [inputText, setInputText] = useState(
    "I'm a second-year student. I know basic Python and beginner ML. I want to become a Computer Vision Engineer in 6 months and can study 10 hours per week."
  );
  const [selectedRole, setSelectedRole] = useState("role_cv_engineer");
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [targetMonths, setTargetMonths] = useState(6);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await onRunIntake({
        raw_text: inputText,
        target_role_id: selectedRole,
        weekly_study_hours: weeklyHours,
        target_deadline_months: targetMonths,
        preferred_learning_style: "hands_on",
      });
      if (result) {
        onIntakeComplete(result);
        onClose();
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1 shadow-xs">
              <PathFinderLogo size={28} variant="original" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                Learner Intake & Skill Twin Initializer
              </h3>
              <p className="text-xs text-slate-500">
                Describe your current skills, target role, and time constraints.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          
          {/* Conversational Statement */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-slate-500 font-medium flex items-center gap-1.5">
              <Bot className="h-3.5 w-3.5 text-emerald-600" />
              <span>Tell PathFinder About Yourself (AI Parsed)</span>
            </label>
            <textarea
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 leading-relaxed font-sans shadow-2xs"
              placeholder="e.g. I am a CS graduate with knowledge in Python and SQL. I want to transition into an AI Engineer role in 4 months studying 15 hours a week."
            />
          </div>

          {/* Quick presets */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-slate-500 font-medium flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-teal-600" />
              <span>Target Role Selection</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {roles.slice(0, 8).map((r) => {
                const roleId = r.role_id || r.id;
                const roleName = r.role_name || r.name;
                return (
                  <button
                    key={roleId}
                    onClick={() => setSelectedRole(roleId)}
                    className={`p-2.5 rounded-xl border text-left transition-all text-xs cursor-pointer ${
                      selectedRole === roleId
                        ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold shadow-xs"
                        : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300"
                    }`}
                  >
                    <div className="font-medium truncate">{roleName}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{r.category}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-mono">Weekly Study Time</span>
                <span className="font-bold text-emerald-700 font-mono">{weeklyHours} hrs/wk</span>
              </div>
              <input
                type="range"
                min={3}
                max={30}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-mono">Target Deadline</span>
                <span className="font-bold text-teal-700 font-mono">{targetMonths} Months</span>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                value={targetMonths}
                onChange={(e) => setTargetMonths(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={onClose} className="text-xs">
            Cancel
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={handleSubmit}
            loading={loading}
            className="text-xs gap-2"
          >
            <span>Analyze Gaps & Generate Roadmap</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
