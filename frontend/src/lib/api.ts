import {
  ProfileIntakeRequest,
  ProfileIntakeResponse,
  GapAnalysisResponse,
  LearningPathGraph,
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

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchJson<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let errorDetail = "API Request failed";
    try {
      const err = await res.json();
      errorDetail = err.detail || err.message || errorDetail;
    } catch {
      errorDetail = `HTTP ${res.status}: ${res.statusText}`;
    }
    throw new Error(errorDetail);
  }

  return res.json();
}

export const api = {
  // Roles & Metadata
  getRoles: async (): Promise<TargetRole[]> => {
    return fetchJson<TargetRole[]>("/api/roles");
  },

  // Learner Intake & Profile
  intakeProfile: async (data: ProfileIntakeRequest): Promise<ProfileIntakeResponse> => {
    return fetchJson<ProfileIntakeResponse>("/api/profile/intake", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  getProfile: async (userId: string): Promise<ProfileIntakeResponse> => {
    return fetchJson<ProfileIntakeResponse>(`/api/profile/${userId}`);
  },

  // Skill Gap Analysis & Readiness
  getGapAnalysis: async (userId: string, roleId?: string): Promise<GapAnalysisResponse> => {
    const params = roleId ? `?role_id=${encodeURIComponent(roleId)}` : "";
    return fetchJson<GapAnalysisResponse>(`/api/skills/gap-analysis/${userId}${params}`);
  },

  // Learning Path DAG Generation & Retrieval
  generatePath: async (userId: string, targetRoleId: string): Promise<LearningPathGraph> => {
    return fetchJson<LearningPathGraph>("/api/roadmap/generate", {
      method: "POST",
      body: JSON.stringify({ user_id: userId, target_role_id: targetRoleId }),
    });
  },

  getPath: async (userId: string): Promise<LearningPathGraph> => {
    return fetchJson<LearningPathGraph>(`/api/roadmap/${userId}`);
  },

  // Adaptive Recovery & Simulation
  reportStruggle: async (data: StruggleRequest): Promise<AdaptationResponse> => {
    return fetchJson<AdaptationResponse>("/api/roadmap/struggle", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  simulateWhatIf: async (data: WhatIfSimulateRequest): Promise<WhatIfSimulateResponse> => {
    return fetchJson<WhatIfSimulateResponse>("/api/roadmap/simulate-what-if", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Skill Evidence & Progress
  submitEvidence: async (data: EvidenceSubmissionRequest): Promise<EvidenceSubmissionResponse> => {
    return fetchJson<EvidenceSubmissionResponse>("/api/evidence/submit", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  updateMilestoneStatus: async (userId: string, milestoneId: string, status: string): Promise<{ success: boolean; new_status: string }> => {
    return fetchJson("/api/progress/update-milestone", {
      method: "POST",
      body: JSON.stringify({ user_id: userId, milestone_id: milestoneId, new_status: status }),
    });
  },

  // Grounded AI Assistant
  chatAssistant: async (data: AssistantChatRequest): Promise<AssistantChatResponse> => {
    return fetchJson<AssistantChatResponse>("/api/assistant/chat", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
};
