"use client";

import React, { useState } from "react";
import { demoResources, LearningResource } from "@/lib/demo-data/resources";
import { Card, CardTitle } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import {
  BookOpen,
  Target,
  Compass,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Layers,
  Award,
  HelpCircle,
  Video,
  Code2,
  FileText
} from "lucide-react";

interface ResourceExplorerProps {
  onSelectWhyRecommended?: (resource: LearningResource) => void;
}

export function ResourceExplorer({ onSelectWhyRecommended }: ResourceExplorerProps) {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedModalResource, setSelectedModalResource] = useState<LearningResource | null>(null);

  const filteredResources = demoResources.filter((r) => {
    const matchesType = selectedType === "All" || r.type.toLowerCase() === selectedType.toLowerCase();
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.skills || []).some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const handleOpenWhy = (r: LearningResource) => {
    setSelectedModalResource(r);
    onSelectWhyRecommended?.(r);
  };

  const getFormatIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "video":
        return <Video className="h-3.5 w-3.5" />;
      case "project":
      case "lab":
        return <Code2 className="h-3.5 w-3.5" />;
      default:
        return <FileText className="h-3.5 w-3.5" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      
      {/* Top Header & Filters */}
      <div className="p-6 rounded-3xl bg-background-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-card">
        <div>
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-500" />
            <span>Curated Resource Catalog</span>
          </h2>
          <p className="text-xs text-foreground-muted mt-0.5">
            Transparent 5-factor calibration matching your target competencies and study budget.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-foreground-subtle" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search labs, courses, topics..."
              className="pl-9 pr-3.5 py-1.5 rounded-xl bg-background-subtle border border-border text-xs text-foreground placeholder:text-foreground-subtle focus:outline-none focus:border-emerald-500 w-48 sm:w-60"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-background-subtle p-1 rounded-xl border border-border text-xs">
            {["All", "Video", "Course", "Project"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  selectedType === type
                    ? "bg-background-card text-foreground shadow-xs border border-border"
                    : "text-foreground-muted hover:text-foreground"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map((res) => (
          <Card
            key={res.id}
            className="p-5 flex flex-col justify-between space-y-4 hover:border-emerald-500/50 hover:shadow-card transition-all group bg-background-card"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Badge variant="outline" size="sm" className="gap-1 flex items-center">
                  {getFormatIcon(res.type)}
                  <span>{res.type}</span>
                </Badge>
                <div className="flex items-center gap-1 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <Target className="h-3 w-3" />
                  <span>{res.recommendationScore}% Match</span>
                </div>
              </div>

              <h4 className="text-sm font-bold text-foreground group-hover:text-emerald-500 transition-colors leading-snug">
                {res.title}
              </h4>

              <p className="text-xs text-foreground-muted line-clamp-3 leading-relaxed">
                {res.shortDescription}
              </p>

              {/* Skills/Tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                {(res.skills || []).slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-lg bg-background-subtle border border-border text-[10px] font-mono text-foreground-subtle"
                  >
                    #{skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-border space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-foreground-subtle">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3 text-emerald-500" />
                  <span>{res.estimatedTime}</span>
                </span>
                <span>{res.difficulty}</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenWhy(res)}
                  className="text-xs gap-1"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Why Recommended?</span>
                </Button>

                {res.url ? (
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="text-xs text-foreground-subtle">Included in Track</span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* 5-Factor Transparent Matching Modal */}
      {selectedModalResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-background-card border border-border rounded-3xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-border pb-3">
              <div>
                <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase font-mono mb-1">
                  <Compass className="h-4 w-4" />
                  <span>5-Factor Explainability Engine</span>
                </div>
                <h3 className="text-base font-bold text-foreground">
                  {selectedModalResource.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedModalResource(null)}
                className="text-xs text-foreground-muted hover:text-foreground cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Rationale Summary */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-200 leading-relaxed">
              {selectedModalResource.whyRecommended.summary}
            </div>

            {/* 5-Factor Breakdown Grid */}
            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
              <div className="p-3 rounded-xl bg-background-subtle border border-border">
                <div className="text-foreground-subtle text-[10px] uppercase">1. Skill Match</div>
                <div className="text-emerald-500 font-bold mt-0.5">{selectedModalResource.whyRecommended.skillMatch}</div>
              </div>
              <div className="p-3 rounded-xl bg-background-subtle border border-border">
                <div className="text-foreground-subtle text-[10px] uppercase">2. Difficulty Fit</div>
                <div className="text-foreground font-bold mt-0.5">{selectedModalResource.whyRecommended.difficultyFit}</div>
              </div>
              <div className="p-3 rounded-xl bg-background-subtle border border-border">
                <div className="text-foreground-subtle text-[10px] uppercase">3. Prereq Readiness</div>
                <div className="text-emerald-500 font-bold mt-0.5">{selectedModalResource.whyRecommended.prerequisiteFit}</div>
              </div>
              <div className="p-3 rounded-xl bg-background-subtle border border-border">
                <div className="text-foreground-subtle text-[10px] uppercase">4. Time Compatibility</div>
                <div className="text-foreground font-bold mt-0.5">{selectedModalResource.whyRecommended.timeFit}</div>
              </div>
              <div className="col-span-2 p-3 rounded-xl bg-background-subtle border border-border">
                <div className="text-foreground-subtle text-[10px] uppercase">5. Quality & Benchmark Calibration</div>
                <div className="text-teal-600 dark:text-teal-400 font-bold mt-0.5">
                  4.9/5.0 Verified Student Rating • Free & Open Access
                </div>
              </div>
            </div>

            <Button
              variant="primary"
              size="md"
              onClick={() => setSelectedModalResource(null)}
              className="w-full text-xs"
            >
              Close Explainability Window
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
