"use client";

import React, { useState, useEffect } from "react";
import {
  GapAnalysisResponse,
  LearningPathGraph,
  MilestoneNode,
  ProfileIntakeResponse,
  TargetRole,
  WhatIfSimulateResponse,
  SkillGapItem
} from "@/types";
import { api } from "@/lib/api";
import { Navigation } from "@/components/Navigation";
import { ReadinessGauge } from "@/components/ReadinessGauge";
import { SkillRadarChart } from "@/components/SkillRadarChart";
import { SkillGapMatrix } from "@/components/SkillGapMatrix";
import { RoadmapGraph } from "@/components/RoadmapGraph";
import { MilestoneDrawer } from "@/components/MilestoneDrawer";
import { WhatIfSimulatorModal } from "@/components/WhatIfSimulatorModal";
import { AssistantDrawer } from "@/components/AssistantDrawer";
import { OnboardingModal } from "@/components/OnboardingModal";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Compass,
  Sparkles,
  Layers,
  Activity,
  AlertTriangle,
  CheckCircle2,
  PlayCircle,
  Clock,
  Sliders,
  TrendingUp,
  ShieldCheck,
  Zap,
  ArrowRight,
  RefreshCw
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [userId, setUserId] = useState<string>("user_demo_001");
  const [targetRoleId, setTargetRoleId] = useState<string>("role_cv_engineer");
  const [roles, setRoles] = useState<TargetRole[]>([]);
  
  // Data states
  const [gapData, setGapData] = useState<GapAnalysisResponse | null>(null);
  const [pathGraph, setPathGraph] = useState<LearningPathGraph | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [adaptationAlert, setAdaptationAlert] = useState<string | null>(null);

  // Modals & Drawers
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneNode | null>(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isStruggleLoading, setIsStruggleLoading] = useState<boolean>(false);

  // Initial Data Fetch
  const loadData = async (targetUser = userId, targetRole = targetRoleId) => {
    try {
      setLoading(true);
      const [rolesData, gapResult, graphResult] = await Promise.all([
        api.getRoles(),
        api.getGapAnalysis(targetUser, targetRole),
        api.getPath(targetUser),
      ]);
      setRoles(rolesData);
      setGapData(gapResult);
      setPathGraph(graphResult);
    } catch (err) {
      console.error("Failed to load initial PathFinder data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handlers
  const handleIntakeComplete = (profile: ProfileIntakeResponse) => {
    setUserId(profile.user_id);
    setTargetRoleId(profile.target_role_id);
    loadData(profile.user_id, profile.target_role_id);
    setAdaptationAlert(`Skill Twin initialized! Target role set to ${profile.target_role_name}.`);
  };

  const handleTriggerStruggle = async (milestone: MilestoneNode) => {
    if (!pathGraph) return;
    setIsStruggleLoading(true);
    try {
      const result = await api.reportStruggle({
        user_id: userId,
        path_id: pathGraph.path_id,
        milestone_id: milestone.node_id,
        struggle_details: "Learner reported prerequisite difficulty with tensor operations.",
      });

      setPathGraph(result.updated_graph);
      setAdaptationAlert(result.explanation);

      // Select the newly inserted remediation node
      if (result.remediation_nodes && result.remediation_nodes.length > 0) {
        setSelectedMilestone(result.remediation_nodes[0]);
      } else {
        setSelectedMilestone(null);
      }
    } catch (err: any) {
      alert(`Adaptation error: ${err.message}`);
    } finally {
      setIsStruggleLoading(false);
    }
  };

  const handleSubmitEvidence = async (milestone: MilestoneNode, skillId: string, type: string, score = 88.0) => {
    try {
      const res = await api.submitEvidence({
        user_id: userId,
        skill_id: skillId,
        milestone_id: milestone.id,
        evidence_type: type as any,
        title: `Mastery Verification Lab (${type})`,
        score: score,
      });

      await loadData();
      setAdaptationAlert(`Evidence verified: ${res.message} Readiness increased to ${Math.round(res.new_overall_readiness)}%.`);
    } catch (err: any) {
      alert(`Evidence submission error: ${err.message}`);
    }
  };

  const handleCompleteMilestone = async (milestone: MilestoneNode) => {
    try {
      await api.updateMilestoneStatus(userId, milestone.id, "COMPLETED");
      await loadData();
      setSelectedMilestone(null);
      setAdaptationAlert(`Milestone '${milestone.title}' marked as completed! Downstream nodes unlocked.`);
    } catch (err: any) {
      alert(`Error updating milestone: ${err.message}`);
    }
  };

  const currentMilestone = pathGraph?.nodes.find((n) => n.status === "IN_PROGRESS") || pathGraph?.nodes[0];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      
      {/* Top Mission Control Navigation */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        readinessScore={gapData?.readiness.overall_readiness || 0}
        targetRoleName={gapData?.target_role_name || "Computer Vision Engineer"}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Adaptation & System Alert Banner */}
        {adaptationAlert && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm backdrop-blur-md flex items-center justify-between gap-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4 text-emerald-700" />
              </div>
              <p className="text-xs text-emerald-950 leading-relaxed font-sans font-medium">
                {adaptationAlert}
              </p>
            </div>
            <button
              onClick={() => setAdaptationAlert(null)}
              className="text-xs text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Hero Concept Statement */}
        <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 border border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-teal-50 shadow-sm">
          <div className="relative z-10 max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-xs font-mono text-emerald-800 font-semibold">
              <Compass className="h-3.5 w-3.5" />
              <span>AI-POWERED PERSONALIZED LEARNING PATH RECOMMENDER</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              “Your career doesn't need another course. <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">It needs a path.”</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              Deterministic skill-gap mapping, prerequisite DAG sequencing, verified evidence confidence, and automated recovery paths when you struggle.
            </p>
          </div>

          <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-3">
            <div className="p-4 rounded-2xl bg-white border border-emerald-200 shadow-sm text-right">
              <div className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Estimated Pace</div>
              <div className="text-xl font-bold font-mono text-emerald-700">
                {pathGraph?.weekly_hours || 10} hrs/wk
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                ~{pathGraph?.estimated_weeks || 20} Weeks to Goal
              </div>
            </div>
          </div>
        </div>

        {/* TAB 1: MISSION CONTROL OVERVIEW */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            
            {/* Top Grid: Next Milestone & Career Readiness Gauge */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Active Milestone Hero Card */}
              <div className="lg:col-span-2">
                <Card glow className="h-full flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <PlayCircle className="h-4 w-4 text-emerald-600 animate-pulse" />
                        <span className="text-xs font-mono uppercase text-emerald-700 font-bold tracking-wider">
                          Active Mission Target
                        </span>
                      </div>
                      <Badge variant={currentMilestone?.is_remediation ? "remediation" : "primary"} size="sm">
                        {currentMilestone?.status.replace("_", " ") || "IN PROGRESS"}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl mt-2 text-slate-900 font-bold">
                      {currentMilestone?.title || "Python & Algorithmic Foundations"}
                    </CardTitle>
                    <CardDescription className="text-slate-600">
                      {currentMilestone?.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-2">
                      <div className="text-[11px] uppercase font-mono text-emerald-800 font-bold flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Why This Milestone Now?</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {currentMilestone?.reason?.summary_reason || "Directly addresses your primary competency gap and prepares for downstream neural network architectures."}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-2">
                      <div className="flex items-center gap-4 font-mono text-slate-500">
                        <span>Duration: <strong className="text-slate-800">{currentMilestone?.estimated_hours}h</strong></span>
                        <span>Level: <strong className="text-slate-800">{currentMilestone?.difficulty}</strong></span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => currentMilestone && handleTriggerStruggle(currentMilestone)}
                          loading={isStruggleLoading}
                          className="text-xs"
                        >
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>I'm Struggling</span>
                        </Button>

                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => currentMilestone && setSelectedMilestone(currentMilestone)}
                          className="text-xs"
                        >
                          <span>Open Mission Card</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Career Readiness Meter Card */}
              <div>
                <Card className="h-full flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-emerald-600" />
                        <span>Career Readiness</span>
                      </CardTitle>
                      <Badge variant="outline" size="sm">Deterministic</Badge>
                    </div>
                    <CardDescription>
                      Target: {gapData?.target_role_name}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    {gapData ? (
                      <ReadinessGauge readiness={gapData.readiness} />
                    ) : (
                      <div className="h-44 flex items-center justify-center text-xs text-slate-400">
                        Calculating readiness...
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Middle Grid: Radar Analysis & Top Priority Gaps */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Radar Chart Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Activity className="h-4 w-4 text-teal-600" />
                    <span>Skill Twin vs Target Profile</span>
                  </CardTitle>
                  <CardDescription>
                    Multi-dimensional comparison of current proficiency against role requirements.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {gapData && <SkillRadarChart gaps={gapData.gaps} />}
                </CardContent>
              </Card>

              {/* Priority Gaps List */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Compass className="h-4 w-4 text-emerald-600" />
                        <span>High-Impact Priority Gaps</span>
                      </CardTitle>
                      <CardDescription>
                        Ranked by importance weight × gap severity.
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab("skills")}
                      className="text-xs"
                    >
                      View Matrix
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {gapData?.gaps.slice(0, 4).map((g) => (
                    <div
                      key={g.skill_id}
                      onClick={() => setActiveTab("skills")}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between cursor-pointer hover:border-emerald-500 hover:bg-white hover:shadow-xs transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-md bg-emerald-100 text-[10px] font-mono font-bold flex items-center justify-center text-emerald-800">
                          #{g.priority_rank}
                        </span>
                        <div>
                          <h5 className="text-xs font-semibold text-slate-900">{g.skill_name}</h5>
                          <span className="text-[10px] text-slate-500">{g.category}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="text-right font-mono text-xs">
                          <span className="text-emerald-700 font-bold">{Math.round(g.current_proficiency)}%</span>
                          <span className="text-slate-400"> / {Math.round(g.required_proficiency)}%</span>
                        </div>
                        <Badge
                          variant={g.gap_severity === "CRITICAL" ? "danger" : "warning"}
                          size="sm"
                        >
                          {g.gap_severity}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE ROADMAP DAG GRAPH */}
        {activeTab === "roadmap" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-emerald-600" />
                  <span>Prerequisite Dependency Graph (DAG)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Interactive topological roadmap. Click on any milestone node to view prerequisites, explainability rationales, or trigger adaptive recovery.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSimulatorOpen(true)}
                  className="text-xs gap-1.5"
                >
                  <Sliders className="h-3.5 w-3.5" />
                  <span>What-If Simulator</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => loadData()}
                  className="text-xs gap-1.5"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Refresh DAG</span>
                </Button>
              </div>
            </div>

            {pathGraph && (
              <RoadmapGraph
                nodes={pathGraph.nodes}
                edges={pathGraph.edges}
                selectedMilestoneId={selectedMilestone?.id}
                onSelectMilestone={(m) => setSelectedMilestone(m)}
              />
            )}
          </div>
        )}

        {/* TAB 3: SKILL GAP MATRIX */}
        {activeTab === "skills" && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Compass className="h-4 w-4 text-emerald-600" />
                <span>Deterministic Skill Gap Analysis Matrix</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Full transparent inventory of role competencies, current proficiencies, and evidence confidence levels.
              </p>
            </div>

            {gapData && (
              <SkillGapMatrix
                gaps={gapData.gaps}
                onSelectSkill={(s) => {
                  const matchedMilestone = pathGraph?.nodes.find((n) => n.skills.includes(s.skill_id));
                  if (matchedMilestone) {
                    setSelectedMilestone(matchedMilestone);
                  }
                }}
              />
            )}
          </div>
        )}

        {/* TAB 4: WHAT-IF SIMULATOR */}
        {activeTab === "simulator" && (
          <div className="p-8 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-sm">
            <div className="h-12 w-12 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-700">
              <Sliders className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">What-If Constraint Simulator</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Simulate weekly effort changes, study schedules, and deadline constraints with deterministic timeline re-computation.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => setIsSimulatorOpen(true)}
              className="text-xs mt-2"
            >
              Launch What-If Simulator Modal
            </Button>
          </div>
        )}
      </main>

      {/* Slide-over Drawers & Modals */}
      <MilestoneDrawer
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
        onTriggerStruggle={handleTriggerStruggle}
        onSubmitEvidence={handleSubmitEvidence}
        onCompleteMilestone={handleCompleteMilestone}
        isStrugglingLoading={isStruggleLoading}
      />

      <WhatIfSimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        currentWeeklyHours={pathGraph?.weekly_hours || 10}
        currentEstimatedWeeks={pathGraph?.estimated_weeks || 20}
        onSimulate={async (hours, months) => {
          if (!pathGraph) return null;
          return api.simulateWhatIf({
            user_id: userId,
            path_id: pathGraph.path_id,
            new_weekly_hours: hours,
            new_target_deadline_months: months,
          });
        }}
      />

      <AssistantDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        targetRoleName={gapData?.target_role_name || "Computer Vision Engineer"}
        readinessScore={gapData?.readiness.overall_readiness || 0}
        onSendMessage={async (msg) => {
          return api.chatAssistant({
            user_id: userId,
            path_id: pathGraph?.path_id,
            message: msg,
          });
        }}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        roles={roles}
        onIntakeComplete={handleIntakeComplete}
        onRunIntake={async (req) => api.intakeProfile(req)}
      />
    </div>
  );
}
