"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { PageContainer } from "@/components/layout/PageContainer";
import { OverviewDashboard } from "@/components/dashboard/OverviewDashboard";
import { WhatIfSimulatorModal } from "@/components/WhatIfSimulatorModal";
import { AssistantDrawer } from "@/components/AssistantDrawer";
import { OnboardingModal } from "@/components/OnboardingModal";
import { AuthModal } from "@/components/AuthModal";
import { MilestoneDrawer } from "@/components/MilestoneDrawer";
import { RoadmapGraph } from "@/components/RoadmapGraph";
import { SkillGapMatrix } from "@/components/SkillGapMatrix";
import { SkillRadarChart } from "@/components/SkillRadarChart";
import { ReadinessGauge } from "@/components/ReadinessGauge";
import { ResourceExplorer } from "@/components/ResourceExplorer";
import { LearnerProfileView } from "@/components/profile/LearnerProfileView";
import { GoalRealityModal } from "@/components/intelligence/GoalRealityModal";
import { RecoveryPlannerModal } from "@/components/intelligence/RecoveryPlannerModal";
import { PathDiffModal } from "@/components/intelligence/PathDiffModal";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import {
  Compass,
  Layers,
  BarChart2,
  BookOpen,
  TrendingUp,
  Bot,
  Sliders,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
  ShieldCheck,
  Zap,
  Target,
  UserCheck,
  RotateCcw,
  GitCompare,
  Menu,
  Sun,
  Moon,
  LogIn
} from "lucide-react";

import { api, getFallbackRoadmapGraph, getFallbackGapAnalysis } from "@/lib/api";
import { intelligenceApi, getFallbackPathHealth, getFallbackBottlenecks, getFallbackRealityCheck, getFallbackNextAction, getFallbackRecovery, getFallbackPathDiff } from "@/lib/api/intelligence";
import { teamAetosLearners, demoLearner, LearnerProfile } from "@/lib/demo-data/learner";
import { demoSkills } from "@/lib/demo-data/skills";
import { demoActivities, demoWeeklyGoals } from "@/lib/demo-data/activity";
import { demoRoles } from "@/lib/demo-data/roles";
import { StudyAuthPortal, CustomRegistrationData } from "@/components/StudyAuthPortal";
import CinematicBookIntro from "@/components/CinematicBookIntro";
import {
  LearningPathGraph,
  GapAnalysisResponse,
  ProfileIntakeResponse,
  MilestoneNode,
  TargetRole
} from "@/types";
import {
  PathHealthResponse,
  BottleneckResponse,
  BottleneckItem,
  GoalRealityCheckResponse,
  RealityCheckOption,
  NextBestActionResponse,
  MissedTimeRecoveryResponse,
  RecoveryStrategy,
  LearningPathDiffResponse
} from "@/types/intelligence";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showCinematicIntro, setShowCinematicIntro] = useState<boolean>(true);
  const [activeView, setActiveView] = useState<string>("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneNode | null>(null);
  const [selectedWhyResource, setSelectedWhyResource] = useState<any | null>(null);
  const [resourceFilter, setResourceFilter] = useState<string>("All");

  // Master State - Initialized to Team Aetos Lead (ARUL .P)
  const defaultLearner = teamAetosLearners[0] || demoLearner;
  const [activeLearner, setActiveLearner] = useState<LearnerProfile>(defaultLearner);
  const [userId, setUserId] = useState<string>(defaultLearner.id);
  const [learnerName, setLearnerName] = useState<string>(defaultLearner.name);
  const [targetRoleId, setTargetRoleId] = useState<string>(defaultLearner.targetRoleId);
  const [targetRoleName, setTargetRoleName] = useState<string>(defaultLearner.targetRole);
  const [weeklyHours, setWeeklyHours] = useState<number>(defaultLearner.weeklyAvailabilityHours);
  const [deadlineMonths, setDeadlineMonths] = useState<number>(Math.round(defaultLearner.timelineMonths));
  const [deadlineWeeks, setDeadlineWeeks] = useState<number>(defaultLearner.timelineWeeks || 10);

  const [roles, setRoles] = useState<TargetRole[]>(demoRoles as any);
  const [roadmap, setRoadmap] = useState<LearningPathGraph | null>(null);
  const [gapAnalysis, setGapAnalysis] = useState<GapAnalysisResponse | null>(null);

  // 🧭 Intelligence Layer State
  const [pathHealth, setPathHealth] = useState<PathHealthResponse | null>(null);
  const [bottleneck, setBottleneck] = useState<BottleneckItem | null>(null);
  const [nextAction, setNextAction] = useState<NextBestActionResponse | null>(null);
  const [realityCheck, setRealityCheck] = useState<GoalRealityCheckResponse | null>(null);
  const [recoveryData, setRecoveryData] = useState<MissedTimeRecoveryResponse | null>(null);
  const [pathDiffData, setPathDiffData] = useState<LearningPathDiffResponse | null>(null);

  // Modals for Intelligence Layer
  const [isRealityModalOpen, setIsRealityModalOpen] = useState<boolean>(false);
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState<boolean>(false);
  const [isDiffModalOpen, setIsDiffModalOpen] = useState<boolean>(false);

  // In-Canvas Delay Simulation State
  const [isSimulatingDelay, setIsSimulatingDelay] = useState<boolean>(false);
  const [simulatedDelayWeeks, setSimulatedDelayWeeks] = useState<number>(1.5);
  const [simulatedDirectIds, setSimulatedDirectIds] = useState<string[]>([]);
  const [simulatedIndirectIds, setSimulatedIndirectIds] = useState<string[]>([]);

  const [isLiveBackend, setIsLiveBackend] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isStrugglingLoading, setIsStrugglingLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "warning" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "warning" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 6000);
  };

  // Synchronize theme on mount from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("pathfinder-theme") as "light" | "dark" | null;
    if (savedTheme === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else if (savedTheme === "light") {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Theme Toggle Function (Monochrome Dark <-> Emerald Light)
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("pathfinder-theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Fetch Intelligence Layer Data
  const refreshIntelligenceData = useCallback(async (currentUserId: string, pathId?: string) => {
    try {
      const [h, b, r, na, rec, diff] = await Promise.all([
        intelligenceApi.getPathHealth(currentUserId, pathId),
        intelligenceApi.getBottlenecks(currentUserId, pathId),
        intelligenceApi.runRealityCheck(currentUserId, pathId),
        intelligenceApi.getNextBestAction(currentUserId, pathId),
        intelligenceApi.getRecoveryOptions(currentUserId, pathId),
        intelligenceApi.getPathDiff(currentUserId, pathId),
      ]);

      setPathHealth(h);
      setBottleneck(b.primary_bottleneck || null);
      setRealityCheck(r);
      setNextAction(na);
      setRecoveryData(rec);
      setPathDiffData(diff);
    } catch {
      setPathHealth(getFallbackPathHealth(currentUserId));
      setBottleneck(getFallbackBottlenecks(currentUserId).primary_bottleneck || null);
      setRealityCheck(getFallbackRealityCheck(currentUserId));
      setNextAction(getFallbackNextAction(currentUserId));
      setRecoveryData(getFallbackRecovery(currentUserId));
      setPathDiffData(getFallbackPathDiff(currentUserId));
    }
  }, []);

  // 🔐 Session Persistence: Restore authenticated session on page refresh
  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem("pathfinder-authenticated");
      if (savedAuth === "true") {
        setIsAuthenticated(true);
        setShowCinematicIntro(false);

        const savedLearnerStr = localStorage.getItem("pathfinder-active-learner");
        if (savedLearnerStr) {
          const parsed = JSON.parse(savedLearnerStr);
          if (parsed && parsed.id) {
            setActiveLearner(parsed);
            setUserId(parsed.id);
            setLearnerName(parsed.name);
            setTargetRoleId(parsed.targetRoleId);
            setTargetRoleName(parsed.targetRole);
            setWeeklyHours(parsed.weeklyAvailabilityHours || 14);
            setDeadlineMonths(Math.round(parsed.timelineMonths || 3));
            setDeadlineWeeks(parsed.timelineWeeks || 10);
            setRoadmap(getFallbackRoadmapGraph(parsed.targetRole));
            setGapAnalysis(getFallbackGapAnalysis(parsed.id, parsed.targetRole));
            refreshIntelligenceData(parsed.id);
          }
        }
      }
    } catch (err) {
      console.error("Session restore error:", err);
    }
  }, [refreshIntelligenceData]);

  // Handle Student Learner Switch / Login
  const handleSelectLearner = async (learner: LearnerProfile, shouldAuthenticate = false) => {
    setActiveLearner(learner);
    setUserId(learner.id);
    setLearnerName(learner.name);
    setTargetRoleId(learner.targetRoleId);
    setTargetRoleName(learner.targetRole);
    setWeeklyHours(learner.weeklyAvailabilityHours);
    setDeadlineMonths(Math.round(learner.timelineMonths));
    setDeadlineWeeks(learner.timelineWeeks);

    // Refresh dynamic data for selected persona
    setRoadmap(getFallbackRoadmapGraph(learner.targetRole));
    setGapAnalysis(getFallbackGapAnalysis(learner.id, learner.targetRole));
    await refreshIntelligenceData(learner.id);

    // Reset any ongoing simulation
    setIsSimulatingDelay(false);
    setSimulatedDirectIds([]);
    setSimulatedIndirectIds([]);

    if (shouldAuthenticate) {
      setIsAuthenticated(true);
      setShowCinematicIntro(false);
      try {
        localStorage.setItem("pathfinder-authenticated", "true");
        localStorage.setItem("pathfinder-active-learner", JSON.stringify(learner));
      } catch (e) {}
      showToast(`Welcome back, ${learner.name}! Launching ${learner.targetRole} DAG.`);
    } else {
      try {
        localStorage.setItem("pathfinder-active-learner", JSON.stringify(learner));
      } catch (e) {}
      showToast(`Switched active learner to ${learner.name} (${learner.college})`);
    }
  };

  // Sign Out Handler (Explicitly clears persistent auth session)
  const handleSignOut = () => {
    try {
      localStorage.removeItem("pathfinder-authenticated");
      localStorage.removeItem("pathfinder-active-learner");
    } catch (e) {}
    setIsAuthenticated(false);
    setShowCinematicIntro(true);
    showToast("Signed out successfully. Return anytime!", "info");
  };

  // Enhanced Custom student registration with Course Details & Skill Level
  const handleRegisterCustomEnhanced = (data: CustomRegistrationData) => {
    const baseReadiness =
      data.level === "Beginner" ? 32 : data.level === "Intermediate" ? 54 : 76;

    const newLearner: LearnerProfile = {
      id: `learner_${Date.now()}`,
      name: data.name,
      college: data.college,
      currentRoleOrEducation: `${data.level} Learner • ${data.college}`,
      targetRole: data.targetRole,
      targetRoleId: `role_${data.targetRole.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
      weeklyAvailabilityHours: data.weeklyHours,
      timelineMonths: Math.round(data.timelineWeeks / 4),
      timelineWeeks: data.timelineWeeks,
      weeksRemaining: data.timelineWeeks * 0.75,
      careerReadinessScore: baseReadiness,
      weeklyHoursCompleted: 0,
      weeklyHoursTarget: data.weeklyHours,
      criticalGapsCount: data.level === "Beginner" ? 4 : data.level === "Intermediate" ? 3 : 2,
      completedMilestonesCount: data.level === "Advanced" ? 2 : data.level === "Intermediate" ? 1 : 0,
      totalMilestonesCount: 6,
      activePhase: "Phase 1 Foundations",
      activeFocusTitle: `Phase 1 Foundations - ${data.targetRole} Core`,
      activeFocusDeliverables: [
        `${data.level} Diagnostic Assessment`,
        `Hands-on Scaffolded Lab: ${data.targetRole.split(" ")[0]} Fundamentals`,
      ],
      priorityGaps: [
        {
          skillName: data.priorSkills[0] || "Foundations",
          currentLevel: data.level === "Beginner" ? 1 : data.level === "Intermediate" ? 2 : 4,
          targetLevel: 5,
          category: "Core",
          severity: "CRITICAL",
        },
        {
          skillName: data.priorSkills[1] || "Applied Architecture",
          currentLevel: data.level === "Beginner" ? 1 : data.level === "Intermediate" ? 3 : 4,
          targetLevel: 5,
          category: "Engineering",
          severity: "CRITICAL",
        },
      ],
      summary: `${data.level} learning twin initialized for ${data.name} targeting ${data.targetRole} with ${data.weeklyHours}h/week study pace.`,
      currentMilestoneId: "node_custom_init",
    };

    handleSelectLearner(newLearner, true);
  };

  // Initial Data Fetching
  const loadInitialData = useCallback(async () => {
    setIsLoading(true);
    try {
      // 1. Health check
      const healthy = await api.checkBackendHealth();
      setIsLiveBackend(healthy);

      // 2. Fetch roles
      const fetchedRoles = await api.getRoles();
      if (fetchedRoles && fetchedRoles.length > 0) {
        setRoles(fetchedRoles);
      }

      // 3. Fetch profile
      const profile = await api.getProfile(userId);
      if (profile) {
        setLearnerName(profile.full_name || activeLearner.name);
        setTargetRoleId(profile.target_role_id || activeLearner.targetRoleId);
        setTargetRoleName(profile.target_role_name || activeLearner.targetRole);
        setWeeklyHours(profile.weekly_study_hours || activeLearner.weeklyAvailabilityHours);
      }

      // 4. Fetch roadmap DAG
      const pathGraph = await api.getPath(userId);
      setRoadmap(pathGraph);

      // 5. Fetch gap analysis
      const gaps = await api.getGapAnalysis(userId, profile?.target_role_id || targetRoleId);
      setGapAnalysis(gaps);

      // 6. Refresh Intelligence Layer
      await refreshIntelligenceData(userId, pathGraph?.path_id);
    } catch (err: any) {
      console.warn("Using graceful fallback data:", err);
      setRoadmap(getFallbackRoadmapGraph(targetRoleName));
      setGapAnalysis(getFallbackGapAnalysis(userId, targetRoleName));
      await refreshIntelligenceData(userId);
    } finally {
      setIsLoading(false);
    }
  }, [userId, targetRoleId, targetRoleName, activeLearner, refreshIntelligenceData]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  // Handler 1: Onboarding Intake Submit
  const handleRunIntake = async (req: any): Promise<ProfileIntakeResponse | null> => {
    try {
      const intakeRes = await api.intakeProfile({
        ...req,
        user_id: userId,
        full_name: learnerName,
      });

      if (intakeRes) {
        setLearnerName(intakeRes.full_name);
        setTargetRoleId(intakeRes.target_role_id);
        setTargetRoleName(intakeRes.target_role_name);
        setWeeklyHours(intakeRes.weekly_study_hours);

        const newGraph = await api.generatePath(userId, intakeRes.target_role_id);
        setRoadmap(newGraph);

        const newGaps = await api.getGapAnalysis(userId, intakeRes.target_role_id);
        setGapAnalysis(newGaps);

        await refreshIntelligenceData(userId, newGraph.path_id);
        showToast(`Intake complete! Personalized learning path for ${intakeRes.target_role_name} generated.`);
        return intakeRes;
      }
      return null;
    } catch (err: any) {
      showToast(`Intake: ${err.message}`, "warning");
      return null;
    }
  };

  // Handler 2: Struggle / Adaptive Recovery
  const handleTriggerStruggle = async (milestone: MilestoneNode, reason?: string) => {
    setIsStrugglingLoading(true);
    try {
      const struggleReason = reason || "Prerequisites friction and difficulty";
      const res = await api.reportStruggle({
        user_id: userId,
        path_id: roadmap?.path_id || "path_active",
        milestone_id: milestone.node_id || milestone.id,
        struggle_details: struggleReason,
      });

      if (res && res.updated_graph) {
        setRoadmap(res.updated_graph);
        await refreshIntelligenceData(userId, res.updated_graph.path_id);
        showToast(res.explanation || `Adaptive recovery track inserted for ${milestone.title} (+4.0 hrs).`);
      }
    } catch (err: any) {
      showToast(`Adaptive recovery note: ${err.message}`, "info");
    } finally {
      setIsStrugglingLoading(false);
      setSelectedMilestone(null);
    }
  };

  // Handler 3: Evidence Submission
  const handleSubmitEvidence = async (milestone: MilestoneNode, skillId: string, type: string, score = 88.0) => {
    try {
      const res = await api.submitEvidence({
        user_id: userId,
        skill_id: skillId,
        milestone_id: milestone.node_id || milestone.id,
        evidence_type: (type as any) || "quiz",
        title: `${milestone.title} Verified Assessment`,
        score,
      });

      if (res) {
        showToast(res.message || `Evidence verified! Skill confidence upgraded to ${res.new_skill_confidence}%.`);
        
        // Optimistic local update
        setRoadmap(prev => {
          if (!prev) return prev;
          const updatedNodes = prev.nodes.map(n => {
            if (n.id === milestone.id || n.node_id === milestone.node_id) {
              return { ...n, status: "COMPLETED" as any };
            }
            return n;
          });
          return { ...prev, nodes: updatedNodes };
        });

        // Update learner profile completed counts
        setActiveLearner(prev => ({
          ...prev,
          completedMilestonesCount: Math.min(prev.totalMilestonesCount, prev.completedMilestonesCount + 1),
          careerReadinessScore: Math.min(100, prev.careerReadinessScore + 12),
        }));

        await refreshIntelligenceData(userId);
      }
    } catch (err: any) {
      showToast(`Evidence: ${err.message}`, "info");
    } finally {
      setSelectedMilestone(null);
    }
  };

  // Handler 4: Milestone Completion
  const handleCompleteMilestone = (milestone: MilestoneNode) => {
    setRoadmap(prev => {
      if (!prev) return prev;
      const updatedNodes = prev.nodes.map(n => {
        if (n.id === milestone.id || n.node_id === milestone.node_id) {
          return { ...n, status: "COMPLETED" as any };
        }
        return n;
      });
      return { ...prev, nodes: updatedNodes };
    });

    setActiveLearner(prev => ({
      ...prev,
      completedMilestonesCount: Math.min(prev.totalMilestonesCount, prev.completedMilestonesCount + 1),
      careerReadinessScore: Math.min(100, prev.careerReadinessScore + 10),
    }));

    showToast(`Mastered milestone: ${milestone.title}!`);
    setSelectedMilestone(null);
  };

  // 🧭 Handler 5: Simulate Delay in DAG Roadmap
  const handleSimulateDelay = async (bItem: BottleneckItem) => {
    setActiveView("roadmap");
    setIsSimulatingDelay(true);
    try {
      const res = await intelligenceApi.simulateImpact(userId, bItem.milestone_id, simulatedDelayWeeks, roadmap?.path_id);
      setSimulatedDirectIds(res.direct_affected_node_ids);
      setSimulatedIndirectIds(res.indirect_affected_node_ids);
      showToast(`Simulating ${simulatedDelayWeeks}w delay on ${bItem.skill_name}: highlighted affected nodes.`);
    } catch {
      setSimulatedDirectIds(["node_dl", "node_pytorch"]);
      setSimulatedIndirectIds(["node_yolo", "node_capstone"]);
    }
  };

  const handleDelayWeeksChange = async (weeks: number) => {
    setSimulatedDelayWeeks(weeks);
    if (!bottleneck) return;
    try {
      const res = await intelligenceApi.simulateImpact(userId, bottleneck.milestone_id, weeks, roadmap?.path_id);
      setSimulatedDirectIds(res.direct_affected_node_ids);
      setSimulatedIndirectIds(res.indirect_affected_node_ids);
    } catch {
      // fallback
    }
  };

  const handleResetSimulation = () => {
    setIsSimulatingDelay(false);
    setSimulatedDirectIds([]);
    setSimulatedIndirectIds([]);
    showToast("Reset simulation. Restored original roadmap DAG.");
  };

  // 🧭 Handler 6: Apply Recovery Plan
  const handleApplyRecoveryStrategy = async (strat: RecoveryStrategy) => {
    try {
      const res = await intelligenceApi.applyRecoveryPlan(userId, strat.strategy_id, roadmap?.path_id);
      setWeeklyHours(res.new_weekly_hours);
      setActiveLearner(prev => ({
        ...prev,
        weeklyAvailabilityHours: res.new_weekly_hours,
        timelineWeeks: res.new_timeline_weeks,
      }));
      showToast(res.message, "success");
      await refreshIntelligenceData(userId);
    } catch (err: any) {
      showToast(`Recovery update: ${err.message}`, "info");
    }
  };

  // 🧭 Handler 7: Execute Next Best Action
  const handleExecuteNextAction = (action: NextBestActionResponse) => {
    showToast(`Launching ${action.title} (${action.estimated_minutes} min)...`);
    const targetM = roadmap?.nodes.find(n => n.title.includes(action.skill_name) || n.node_id === "node_la") || null;
    if (targetM) {
      setSelectedMilestone(targetM);
    }
  };

  // 🎬 Cinematic Book Opening Experience Gatekeeper
  if (showCinematicIntro && !isAuthenticated) {
    return (
      <CinematicBookIntro
        onComplete={() => setShowCinematicIntro(false)}
        onLoginDemo={() => handleSelectLearner(defaultLearner, true)}
      />
    );
  }

  // 🚪 Full Auth Portal Gatekeeper: When user is not authenticated, show StudyAuthPortal first!
  if (!isAuthenticated) {
    return (
      <StudyAuthPortal
        onLoginLearner={(learner) => handleSelectLearner(learner, true)}
        onRegisterCustom={(data) => handleRegisterCustomEnhanced(data)}
        isLiveBackend={isLiveBackend}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCinematicIntro={() => setShowCinematicIntro(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-emerald-500 dark:selection:bg-white dark:selection:text-black selection:text-white transition-colors duration-300">
      
      {/* 🧭 Fixed Left Navigation Sidebar (Stays fixed when page scrolls) */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeView={activeView}
        onNavigate={(view) => setActiveView(view)}
        activeLearner={activeLearner}
        onSelectLearner={(learner) => handleSelectLearner(learner)}
        onOpenWhatIf={() => setIsSimulatorOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSignOut={handleSignOut}
        isLiveBackend={isLiveBackend}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Area (Offset by fixed sidebar on large screens) */}
      <div className="flex-1 lg:pl-64 xl:pl-72 flex flex-col min-w-0 transition-all duration-300">
        
        {/* Mobile Topbar (Shown only on small screens < lg) */}
        <header className="lg:hidden sticky top-0 z-30 w-full border-b border-border bg-background-card/90 backdrop-blur-md px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-2xl border border-border bg-background-subtle text-foreground hover:bg-background-card transition-colors cursor-pointer"
              aria-label="Open Navigation Sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-white border border-emerald-200/80 flex items-center justify-center p-1 shadow-xs">
                <img src="/logo.png" alt="PathFinder Logo" className="h-full w-full object-contain" />
              </div>
              <span className="font-extrabold text-sm tracking-tight text-foreground font-mono">
                PathFinder
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-2xl border border-border bg-background-subtle text-foreground cursor-pointer hover:bg-background-card"
              title="Toggle theme"
            >
              {theme === "light" ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-white" />}
            </button>
            
            {/* Auth Button */}
            <button
              onClick={() => setIsAuthOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-emerald-600 dark:bg-white text-white dark:text-black text-xs font-semibold shadow-xs cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Log In</span>
            </button>
          </div>
        </header>

      {/* Floating Status Toast */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 animate-in slide-in-from-top-4 fade-in duration-200">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border backdrop-blur-md text-xs font-medium ${
            toast.type === "warning"
              ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-300"
              : toast.type === "info"
              ? "bg-teal-500/15 border-teal-500/40 text-teal-600 dark:text-teal-300"
              : "bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-300"
          }`}>
            <span className="h-2 w-2 rounded-full bg-current animate-ping shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Dynamic View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* VIEW 1: OVERVIEW DASHBOARD */}
        {activeView === "overview" && (
          <OverviewDashboard
            learner={activeLearner}
            gapAnalysis={gapAnalysis}
            currentMilestone={
              (roadmap?.nodes || []).find((n) => n.status === "IN_PROGRESS") ||
              (roadmap?.nodes || [])[0] ||
              null
            }
            pathHealth={pathHealth || getFallbackPathHealth(userId)}
            bottleneck={bottleneck || getFallbackBottlenecks(userId).primary_bottleneck}
            nextAction={nextAction || getFallbackNextAction(userId)}
            onNavigateToRoadmap={() => setActiveView("roadmap")}
            onNavigateToSkills={() => setActiveView("skills")}
            onSelectMilestone={(id) => {
              const m = roadmap?.nodes.find((n) => n.id === id || n.node_id === id);
              if (m) setSelectedMilestone(m);
            }}
            onTriggerStruggle={(m, reason) => handleTriggerStruggle(m, reason)}
            onSubmitEvidenceOpen={(m) => setSelectedMilestone(m)}
            onOpenAuth={() => setIsAuthOpen(true)}
            onOpenRealityCheck={() => setIsRealityModalOpen(true)}
            onOpenRecoveryPlanner={() => setIsRecoveryModalOpen(true)}
            onOpenPathDiff={() => setIsDiffModalOpen(true)}
            onFixBottleneck={(b) => {
              const targetM = roadmap?.nodes.find(n => n.node_id === b.milestone_id || n.id === b.milestone_id) || null;
              if (targetM) setSelectedMilestone(targetM);
            }}
            onSimulateDelay={(b) => handleSimulateDelay(b)}
            onExecuteNextAction={(na) => handleExecuteNextAction(na)}
            isStrugglingLoading={isStrugglingLoading}
          />
        )}

        {/* VIEW 2: DAG LEARNING ROADMAP */}
        {activeView === "roadmap" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-6 rounded-3xl bg-background-card border border-border shadow-card">
              <div>
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Layers className="h-5 w-5 text-emerald-500" />
                  <span>{targetRoleName} Dependency Graph (DAG)</span>
                </h2>
                <p className="text-xs text-foreground-muted mt-0.5">
                  Topological prerequisite DAG. Click on any milestone node to view learning outcomes, required evidence, or trigger adaptive recovery.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSimulatorOpen(true)}
                  className="text-xs gap-1.5"
                >
                  <Zap className="h-3.5 w-3.5 text-emerald-500" />
                  <span>What-If Simulator</span>
                </Button>
              </div>
            </div>

            <RoadmapGraph
              nodes={roadmap?.nodes || getFallbackRoadmapGraph(targetRoleName).nodes}
              edges={roadmap?.edges || getFallbackRoadmapGraph(targetRoleName).edges}
              selectedMilestoneId={selectedMilestone?.node_id || selectedMilestone?.id}
              onSelectMilestone={(m) => setSelectedMilestone(m)}
              primaryBottleneckId={bottleneck?.milestone_id || "node_la"}
              highlightedDirectIds={simulatedDirectIds}
              highlightedIndirectIds={simulatedIndirectIds}
              isSimulatingDelay={isSimulatingDelay}
              simulatedDelayWeeks={simulatedDelayWeeks}
              onDelayChange={(w) => handleDelayWeeksChange(w)}
              onResetSimulation={handleResetSimulation}
            />
          </div>
        )}

        {/* VIEW 3: SKILL GAP MATRIX & RADAR */}
        {activeView === "skills" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="p-6 rounded-3xl bg-background-card border border-border space-y-1 shadow-card">
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-emerald-500" />
                <span>Skill Gap & Competency Analysis Matrix</span>
              </h2>
              <p className="text-xs text-foreground-muted">
                Comparing current verified proficiencies (Level 1–5) against target benchmarks for <strong>{targetRoleName}</strong>.
              </p>
            </div>

            {/* Gauge + Radar Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="p-5 flex flex-col justify-center items-center">
                <CardTitle className="text-sm self-start mb-2 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>Readiness Breakdown</span>
                </CardTitle>
                <ReadinessGauge
                  readiness={
                    gapAnalysis?.readiness || {
                      overall_readiness: activeLearner.careerReadinessScore,
                      critical_gaps_count: activeLearner.criticalGapsCount,
                      moderate_gaps_count: 2,
                      satisfied_skills_count: 2,
                      highest_priority_skills: ["PyTorch", "YOLOv8", "OpenCV"],
                      breakdown_by_category: { "Core": 80, "Math": 60, "Vision": 45 },
                    }
                  }
                />
              </Card>

              <Card className="lg:col-span-2 p-5">
                <CardTitle className="text-sm mb-3 flex items-center gap-2">
                  <BarChart2 className="h-4 w-4 text-teal-500" />
                  <span>Skill Twin vs Target Profile Radar</span>
                </CardTitle>
                <SkillRadarChart gaps={gapAnalysis?.gaps || getFallbackGapAnalysis(userId, targetRoleName).gaps} />
              </Card>
            </div>

            {/* Matrix Table */}
            <Card className="p-6 space-y-4 shadow-card">
              <CardTitle className="text-sm">Competency Comparison Table (Level 1–5)</CardTitle>
              <CardDescription className="text-xs">
                Ranked by deterministic gap severity, prerequisite dependencies, and role importance weighting.
              </CardDescription>
              <SkillGapMatrix
                gaps={gapAnalysis?.gaps || getFallbackGapAnalysis(userId, targetRoleName).gaps}
                onSelectSkill={(gap) => {
                  showToast(`Selected competency: ${gap.skill_name} (${gap.gap_severity} gap)`);
                }}
              />
            </Card>
          </div>
        )}

        {/* VIEW 4: CURATED RESOURCE CATALOG */}
        {activeView === "resources" && (
          <ResourceExplorer onSelectWhyRecommended={(r) => setSelectedWhyResource(r)} />
        )}

        {/* VIEW 5: COMPREHENSIVE LEARNER SKILL PASSPORT & PROFILE */}
        {activeView === "passport" && (
          <LearnerProfileView
            learner={activeLearner}
            gapAnalysis={gapAnalysis}
            completedMilestones={(roadmap?.nodes || []).filter(n => n.status === "COMPLETED")}
            onNavigateToRoadmap={() => setActiveView("roadmap")}
            onNavigateToSkills={() => setActiveView("skills")}
          />
        )}
      </main>
    </div>

      {/* Drawers & Modals */}
      <MilestoneDrawer
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
        onTriggerStruggle={(m) => handleTriggerStruggle(m)}
        onSubmitEvidence={(m, sId, type, score) => handleSubmitEvidence(m, sId, type, score)}
        onCompleteMilestone={(m) => handleCompleteMilestone(m)}
        isStrugglingLoading={isStrugglingLoading}
      />

      <WhatIfSimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        currentWeeklyHours={weeklyHours}
        currentEstimatedWeeks={deadlineWeeks}
        onSimulate={async (hours, months) => {
          try {
            return await api.simulateWhatIf({
              user_id: userId,
              path_id: roadmap?.path_id || "path_active",
              new_weekly_hours: hours,
              new_target_deadline_months: months,
            });
          } catch {
            const calculatedWeeks = Math.round(120 / Math.max(1, hours));
            return {
              path_id: roadmap?.path_id || "path_active",
              original_weekly_hours: weeklyHours,
              new_weekly_hours: hours,
              original_estimated_weeks: 10,
              new_estimated_weeks: calculatedWeeks,
              feasibility_status: hours * months * 4 >= 120 ? "ON_TRACK" : "AT_RISK",
              delta_weeks: calculatedWeeks - 10,
              explanation: `At ${hours} hrs/week over ${months} months, you will have ${hours * months * 4} total study hours.`,
              adjusted_timeline_milestones: [],
            };
          }
        }}
      />

      {/* 🧭 Goal Reality Modal */}
      {realityCheck && (
        <GoalRealityModal
          isOpen={isRealityModalOpen}
          onClose={() => setIsRealityModalOpen(false)}
          realityCheck={realityCheck}
          onApplyOption={(opt) => {
            if (opt.option_type === "INCREASE_COMMITMENT") {
              setWeeklyHours(16);
              setActiveLearner(prev => ({ ...prev, weeklyAvailabilityHours: 16 }));
              showToast("Accelerated weekly study commitment to 16 hrs/week.");
            } else if (opt.option_type === "EXTEND_DEADLINE") {
              setDeadlineWeeks(12);
              setActiveLearner(prev => ({ ...prev, timelineWeeks: 12 }));
              showToast("Target deadline extended to 12 weeks.");
            } else {
              showToast("Calibrated to Core Competency scope.");
            }
          }}
        />
      )}

      {/* 🧭 Missed Time Recovery Planner Modal */}
      {recoveryData && (
        <RecoveryPlannerModal
          isOpen={isRecoveryModalOpen}
          onClose={() => setIsRecoveryModalOpen(false)}
          recoveryData={recoveryData}
          onApplyStrategy={(strat) => handleApplyRecoveryStrategy(strat)}
        />
      )}

      {/* 🧭 Learning Path Diff Modal */}
      {pathDiffData && (
        <PathDiffModal
          isOpen={isDiffModalOpen}
          onClose={() => setIsDiffModalOpen(false)}
          diffData={pathDiffData}
        />
      )}

      <AssistantDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        targetRoleName={targetRoleName}
        readinessScore={activeLearner.careerReadinessScore}
        learnerName={learnerName}
        onSendMessage={async (message, history) => {
          const groundedContext = {
            target_role_name: targetRoleName,
            readiness_score: activeLearner.careerReadinessScore,
            current_milestone: activeLearner.activeFocusTitle || (roadmap?.nodes?.[0]?.title ?? "Linear Algebra Foundations"),
            weekly_hours: weeklyHours,
            learner_name: learnerName,
            critical_gaps: activeLearner.priorityGaps?.map((g) => g.skillName) || [],
          };

          try {
            return await api.chatAssistant(
              {
                user_id: userId,
                message,
                conversation_history: history?.map((h) => ({ role: h.role, content: h.content })),
              },
              groundedContext
            );
          } catch {
            return {
              reply: `Hello ${learnerName}! As your learning navigator for **${targetRoleName}**, I recommend focusing on **${activeLearner.activeFocusTitle || "Linear Algebra"}** to unlock downstream milestones.`,
              suggested_actions: [
                { label: "Inspect Active Milestone", action: "open_milestone" },
                { label: "Run What-If Simulation", action: "open_simulator" },
                { label: "Inspect Dependency DAG", action: "view_graph" }
              ],
              grounded_context: groundedContext,
            };
          }
        }}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        roles={roles}
        onRunIntake={(req) => handleRunIntake(req)}
        onIntakeComplete={(res) => {
          showToast(`Intake saved for ${res.full_name}!`);
          setIsOnboardingOpen(false);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSelectLearner={(l) => handleSelectLearner(l, true)}
        onRegisterCustom={(d) => handleRegisterCustomEnhanced(d)}
      />
    </div>
  );
}
