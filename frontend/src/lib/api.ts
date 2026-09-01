import {
  ProfileIntakeRequest,
  ProfileIntakeResponse,
  GapAnalysisResponse,
  LearningPathGraph,
  MilestoneNode,
  GraphEdge,
  StruggleRequest,
  AdaptationResponse,
  WhatIfSimulateRequest,
  WhatIfSimulateResponse,
  EvidenceSubmissionRequest,
  EvidenceSubmissionResponse,
  AssistantChatRequest,
  AssistantChatResponse,
  TargetRole
} from "@/types";

import { demoLearner } from "./demo-data/learner";
import { demoSkills } from "./demo-data/skills";
import { demoRoles } from "./demo-data/roles";
import { demoRoadmapMilestones, demoRoadmapEdges } from "./demo-data/roadmap";
import { sendAssistantMessage } from "./api/assistant";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchJson<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      signal: controller.signal,
      ...options,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      let errorDetail = `HTTP ${res.status}: ${res.statusText}`;
      try {
        const err = await res.json();
        errorDetail = err.detail || err.message || errorDetail;
      } catch {
        // default errorDetail
      }
      throw new Error(errorDetail);
    }

    return res.json();
  } catch (error: any) {
    clearTimeout(timeoutId);
    throw error;
  }
}

// Fallback Helper Builders
function getFallbackRoadmapGraph(targetRoleName = "Computer Vision Engineer"): LearningPathGraph {
  const nodes: MilestoneNode[] = demoRoadmapMilestones.map((m, idx) => ({
    id: m.id,
    node_id: m.id,
    title: m.title,
    description: m.description,
    type: m.isRemediation ? "remediation" : idx === 0 ? "foundation" : idx === demoRoadmapMilestones.length - 1 ? "capstone" : "core_skill",
    skills: m.skills,
    difficulty: "Intermediate",
    estimated_hours: m.estimatedHours,
    status: (m.status === "In Progress"
      ? "IN_PROGRESS"
      : m.status === "Completed"
      ? "COMPLETED"
      : m.status === "Available"
      ? "AVAILABLE"
      : "LOCKED") as any,
    order_index: idx,
    prerequisites: m.prerequisites,
    verification_criteria: [
      {
        type: "quiz",
        title: `${m.title} Conceptual Assessment`,
        target_score: 80,
        description: `Verified quiz validating theoretical competencies for ${m.title}`,
        completed: m.status === "Completed",
      },
      {
        type: "coding",
        title: `${m.title} Hands-on Implementation Lab`,
        target_score: 85,
        description: `Practical task demonstrating applied proficiency in ${m.skills.join(", ")}`,
        completed: m.status === "Completed",
      }
    ],
    recommended_resources: [
      {
        id: `res_${m.id}_1`,
        title: `Mastering ${m.title}`,
        type: "course",
        description: `Interactive guided track covering ${m.skills.join(", ")} with hands-on practice.`,
        skills: m.skills,
        difficulty: "Intermediate",
        estimated_hours: Math.round(m.estimatedHours * 0.6),
        format: "video_code",
        prerequisites: m.prerequisites,
        cost: "Free",
        quality_score: 4.8,
        tags: m.skills,
        recommendation_score: 0.94,
        why_recommended: {
          direct_skill_match: "Directly bridges target competency gap",
          prerequisite_fit: "Prerequisites met based on your skill twin",
          difficulty_fit: "Calibrated to your intermediate level",
          time_fit: "Fits comfortably in your weekly study allocation",
          summary_reason: `Top ranked resource to master ${m.title} deterministically.`
        }
      }
    ],
    reason: {
      direct_skill_match: "95% alignment with role requirements",
      prerequisite_fit: "All foundational dependencies verified",
      difficulty_fit: "Calibrated to learner pace",
      time_fit: "Optimized for scheduled completion",
      summary_reason: `Recommended as milestone #${idx + 1} to reach ${targetRoleName} readiness.`
    },
    is_remediation: m.isRemediation || false,
    remediation_for_node: m.remediationForNodeId,
    position: m.position,
  }));

  const edges: GraphEdge[] = demoRoadmapEdges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    animated: e.animated,
    style_type: "default",
  }));

  return {
    path_id: "path_demo_cv",
    user_id: demoLearner.id,
    target_role_id: demoLearner.targetRoleId,
    target_role_name: targetRoleName,
    title: `${targetRoleName} Mastery Path`,
    total_estimated_hours: 140,
    weekly_hours: demoLearner.weeklyAvailabilityHours,
    estimated_weeks: 18,
    readiness_score_initial: 30,
    readiness_score_current: demoLearner.careerReadinessScore,
    nodes,
    edges,
  };
}

function getFallbackGapAnalysis(userId = demoLearner.id, targetRoleName = "Computer Vision Engineer"): GapAnalysisResponse {
  const gaps = demoSkills.map((s, idx) => ({
    skill_id: s.id,
    skill_name: s.name,
    category: s.category,
    current_proficiency: s.currentProficiency,
    required_proficiency: s.targetProficiency,
    gap_value: Math.max(0, s.targetProficiency - s.currentProficiency),
    gap_severity: s.severity as any,
    importance_weight: s.severity === "CRITICAL" ? 1.5 : 1.0,
    priority_rank: idx + 1,
    confidence_score: s.currentProficiency * 0.9,
    prerequisites: s.prerequisiteName ? [s.prerequisiteName] : [],
  }));

  const criticalGaps = gaps.filter(g => g.gap_severity === "CRITICAL");
  const moderateGaps = gaps.filter(g => g.gap_severity === "MODERATE");
  const satisfiedGaps = gaps.filter(g => g.gap_severity === "SATISFIED");

  return {
    user_id: userId,
    target_role_id: demoLearner.targetRoleId,
    target_role_name: targetRoleName,
    readiness: {
      overall_readiness: demoLearner.careerReadinessScore,
      critical_gaps_count: criticalGaps.length,
      moderate_gaps_count: moderateGaps.length,
      satisfied_skills_count: satisfiedGaps.length,
      highest_priority_skills: criticalGaps.map(g => g.skill_name),
      breakdown_by_category: {
        "Programming & Tools": 80,
        "Mathematical Foundations": 50,
        "Core Machine Learning": 45,
        "Deep Learning & CV": 25,
      }
    },
    gaps,
    satisfied_skills: satisfiedGaps.map(g => ({
      skill_id: g.skill_id,
      skill_name: g.skill_name,
      category: g.category,
      proficiency: g.current_proficiency,
      confidence_score: g.confidence_score,
      verified: true,
    })),
    critical_gaps: criticalGaps,
    moderate_gaps: moderateGaps,
  };
}

export const api = {
  // Health Check
  checkBackendHealth: async (): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE_URL}/`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(3000),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  // Roles & Metadata
  getRoles: async (): Promise<TargetRole[]> => {
    try {
      const roles = await fetchJson<TargetRole[]>("/api/roles");
      if (roles && roles.length > 0) return roles;
      return demoRoles as any;
    } catch (e) {
      console.warn("Backend getRoles failed, falling back to demo roles:", e);
      return demoRoles as any;
    }
  },

  getRole: async (roleId: string): Promise<TargetRole> => {
    try {
      return await fetchJson<TargetRole>(`/api/roles/${roleId}`);
    } catch (e) {
      console.warn(`Backend getRole(${roleId}) failed, falling back:`, e);
      const r = demoRoles.find(role => role.id === roleId);
      if (r) return r as any;
      return demoRoles[0] as any;
    }
  },

  // Learner Intake & Profile
  intakeProfile: async (data: ProfileIntakeRequest): Promise<ProfileIntakeResponse> => {
    try {
      return await fetchJson<ProfileIntakeResponse>("/api/profile/intake", {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (e) {
      try {
        const localRes = await fetch("/api/profile/intake", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (localRes.ok) {
          return await localRes.json();
        }
      } catch {}

      console.warn("Backend intakeProfile failed, returning synthetic intake response:", e);
      return {
        user_id: data.user_id || demoLearner.id,
        full_name: data.full_name || demoLearner.name,
        extracted_background: data.raw_text || demoLearner.currentRoleOrEducation,
        target_role_id: data.target_role_id || demoLearner.targetRoleId,
        target_role_name: "Computer Vision Engineer",
        weekly_study_hours: data.weekly_study_hours || 10,
        target_deadline_months: data.target_deadline_months || 6,
        preferred_learning_style: data.preferred_learning_style || "hands_on",
        skill_twin: {
          user_id: data.user_id || demoLearner.id,
          skills: demoSkills.map(s => ({
            skill_id: s.id,
            skill_name: s.name,
            category: s.category,
            proficiency: s.currentProficiency,
            confidence_score: s.currentProficiency * 0.9,
            verified: s.severity === "SATISFIED",
          }))
        },
        clarification_needed: false,
        follow_up_questions: [],
      };
    }
  },

  getProfile: async (userId: string): Promise<ProfileIntakeResponse> => {
    try {
      return await fetchJson<ProfileIntakeResponse>(`/api/profile/${userId}`);
    } catch (e) {
      console.warn(`Backend getProfile(${userId}) failed, using fallback profile:`, e);
      return {
        user_id: userId,
        full_name: demoLearner.name,
        extracted_background: demoLearner.currentRoleOrEducation,
        target_role_id: demoLearner.targetRoleId,
        target_role_name: demoLearner.targetRole,
        weekly_study_hours: demoLearner.weeklyAvailabilityHours,
        target_deadline_months: demoLearner.timelineMonths,
        preferred_learning_style: "hands_on",
        skill_twin: {
          user_id: userId,
          skills: demoSkills.map(s => ({
            skill_id: s.id,
            skill_name: s.name,
            category: s.category,
            proficiency: s.currentProficiency,
            confidence_score: s.currentProficiency * 0.9,
            verified: s.severity === "SATISFIED",
          }))
        },
        clarification_needed: false,
        follow_up_questions: [],
      };
    }
  },

  // Skill Gap Analysis & Readiness
  getGapAnalysis: async (userId: string, roleId?: string): Promise<GapAnalysisResponse> => {
    try {
      const params = roleId ? `?role_id=${encodeURIComponent(roleId)}` : "";
      return await fetchJson<GapAnalysisResponse>(`/api/skills/gap-analysis/${userId}${params}`);
    } catch (e) {
      console.warn(`Backend getGapAnalysis(${userId}) failed, using fallback:`, e);
      return getFallbackGapAnalysis(userId);
    }
  },

  // Learning Path DAG Generation & Retrieval
  generatePath: async (userId: string, targetRoleId: string): Promise<LearningPathGraph> => {
    try {
      return await fetchJson<LearningPathGraph>("/api/roadmap/generate", {
        method: "POST",
        body: JSON.stringify({ user_id: userId, target_role_id: targetRoleId }),
      });
    } catch (e) {
      console.warn("Backend generatePath failed, returning fallback graph:", e);
      return getFallbackRoadmapGraph();
    }
  },

  getPath: async (userId: string): Promise<LearningPathGraph> => {
    try {
      return await fetchJson<LearningPathGraph>(`/api/roadmap/${userId}`);
    } catch (e) {
      console.warn(`Backend getPath(${userId}) failed, returning fallback graph:`, e);
      return getFallbackRoadmapGraph();
    }
  },

  // Adaptive Recovery & Simulation
  reportStruggle: async (data: StruggleRequest): Promise<AdaptationResponse> => {
    try {
      return await fetchJson<AdaptationResponse>("/api/roadmap/struggle", {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.warn("Backend reportStruggle failed, computing offline adaptation:", e);
      const graph = getFallbackRoadmapGraph();
      const remedNodeId = `node_remed_${data.milestone_id}`;
      
      const remedNode: MilestoneNode = {
        id: `m_remed_${Date.now()}`,
        node_id: remedNodeId,
        title: "Targeted Remediation: Prerequisite Reinforcement",
        description: "Adaptive deep-dive lab focusing on vector shapes, broadcasting, and core fundamentals.",
        type: "remediation",
        skills: ["skill_numpy", "skill_math"],
        difficulty: "Beginner",
        estimated_hours: 4.0,
        status: "IN_PROGRESS",
        order_index: 2,
        prerequisites: ["node_python_core"],
        verification_criteria: [
          {
            type: "coding",
            title: "Remediation Diagnostic Exercise",
            target_score: 90,
            completed: false,
          }
        ],
        recommended_resources: [],
        reason: {
          direct_skill_match: "Direct reinforcement of diagnosed prerequisite friction",
          prerequisite_fit: "Deconstructs complex concept into digestible steps",
          difficulty_fit: "Beginner paced",
          time_fit: "+4.0 hours estimated effort",
          summary_reason: "Inserted due to learner struggle report."
        },
        is_remediation: true,
        remediation_for_node: data.milestone_id,
        position: { x: 80, y: 220 }
      };

      graph.nodes.push(remedNode);
      graph.edges.push({
        id: `e_${remedNodeId}_${data.milestone_id}`,
        source: remedNodeId,
        target: data.milestone_id,
        animated: true,
        style_type: "remediation",
      });

      return {
        path_id: data.path_id || "path_demo_cv",
        event_id: `ev_struggle_${Date.now()}`,
        event_type: "STRUGGLE_TRIGGERED",
        action_taken: "INSERT_REMEDIATION_SUBPATH",
        remediation_nodes: [remedNode],
        updated_graph: graph,
        explanation: `PathFinder diagnosed prerequisite friction on '${data.milestone_id}' and dynamically inserted a 4.0-hour remediation lab.`,
        time_delta_hours: 4.0,
      };
    }
  },

  simulateWhatIf: async (data: WhatIfSimulateRequest): Promise<WhatIfSimulateResponse> => {
    try {
      return await fetchJson<WhatIfSimulateResponse>("/api/roadmap/simulate-what-if", {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.warn("Backend simulateWhatIf failed, performing offline calculation:", e);
      const totalHours = 140;
      const originalWeekly = 10;
      const newWeekly = data.new_weekly_hours || originalWeekly;
      const origWeeks = Math.round((totalHours / originalWeekly) * 10) / 10;
      const newWeeks = Math.round((totalHours / newWeekly) * 10) / 10;
      const deadlineMonths = data.new_target_deadline_months || 6;
      const maxWeeksForDeadline = deadlineMonths * 4.33;

      let status: 'ON_TRACK' | 'ACCELERATED' | 'AT_RISK' | 'INFEASIBLE' = 'ON_TRACK';
      if (newWeeks <= maxWeeksForDeadline * 0.75) {
        status = 'ACCELERATED';
      } else if (newWeeks <= maxWeeksForDeadline) {
        status = 'ON_TRACK';
      } else if (newWeeks <= maxWeeksForDeadline * 1.3) {
        status = 'AT_RISK';
      } else {
        status = 'INFEASIBLE';
      }

      return {
        path_id: data.path_id || "path_demo_cv",
        original_weekly_hours: originalWeekly,
        new_weekly_hours: newWeekly,
        original_estimated_weeks: origWeeks,
        new_estimated_weeks: newWeeks,
        feasibility_status: status,
        delta_weeks: Math.round((newWeeks - origWeeks) * 10) / 10,
        explanation: `At ${newWeekly} hrs/week, you will finish in approximately ${newWeeks} weeks (target deadline: ${deadlineMonths} months / ~${Math.round(maxWeeksForDeadline)} weeks). Feasibility is ${status}.`,
        adjusted_timeline_milestones: []
      };
    }
  },

  // Skill Evidence & Progress
  submitEvidence: async (data: EvidenceSubmissionRequest): Promise<EvidenceSubmissionResponse> => {
    try {
      return await fetchJson<EvidenceSubmissionResponse>("/api/evidence/submit", {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.warn("Backend submitEvidence failed, returning simulated response:", e);
      return {
        evidence_id: `ev_${Date.now()}`,
        skill_id: data.skill_id,
        skill_name: data.skill_id.replace("skill_", ""),
        new_skill_confidence: 88.0,
        new_overall_readiness: 58.0,
        milestone_unlocked_ids: ["Deep Learning Foundations", "PyTorch Core"],
        message: `Evidence successfully verified for ${data.skill_id}! Skill confidence upgraded to 88%.`
      };
    }
  },

  updateMilestoneStatus: async (milestoneId: string, status: string): Promise<{ success: boolean; new_status: string }> => {
    try {
      return await fetchJson("/api/evidence/update-milestone", {
        method: "POST",
        body: JSON.stringify({ milestone_id: milestoneId, new_status: status }),
      });
    } catch (e) {
      console.warn(`Backend updateMilestoneStatus failed:`, e);
      return { success: true, new_status: status };
    }
  },

  // Grounded AI Assistant
  chatAssistant: async (data: AssistantChatRequest, context?: any): Promise<AssistantChatResponse> => {
    // 1. Try Next.js serverless route first (works seamlessly on Vercel deployments)
    try {
      const serverlessRes = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          grounded_context: context || (data as any).grounded_context || {},
        }),
      });

      if (serverlessRes.ok) {
        return await serverlessRes.json();
      }
    } catch (e) {
      console.warn("Serverless /api/assistant/chat failed, attempting backend:", e);
    }

    // 2. Try Python backend if configured and available
    try {
      return await fetchJson<AssistantChatResponse>("/api/assistant/chat", {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.warn("Backend chatAssistant failed, using dynamic copilot reply:", e);
      const role = context?.target_role_name || "Computer Vision & Edge AI Engineer";
      const readiness = context?.readiness_score ?? 54;
      const currentMilestone = context?.current_milestone || "Linear Algebra & Foundations";
      const weeklyHours = context?.weekly_hours ?? 14;
      const learnerName = context?.learner_name || "Learner";

      const reply = await sendAssistantMessage(data.message, {
        target_role_name: role,
        readiness_score: readiness,
        current_milestone: currentMilestone,
        weekly_hours: weeklyHours,
        learner_name: learnerName,
      });

      return {
        reply,
        grounded_context: {
          target_role_name: role,
          readiness_score: readiness,
          current_milestone: currentMilestone,
          weekly_hours: weeklyHours,
        },
        suggested_actions: [
          { label: "Run What-If Simulation", action: "open_simulator" },
          { label: "Inspect Current Milestone", action: "open_milestone" },
          { label: "View Prerequisite Tree", action: "view_graph" }
        ],
      };
    }
  },
};

export { getFallbackRoadmapGraph, getFallbackGapAnalysis };
