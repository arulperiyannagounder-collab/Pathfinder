import {
  PathHealthResponse,
  BottleneckResponse,
  GoalRealityCheckResponse,
  ImpactSimulateResponse,
  NextBestActionResponse,
  MissedTimeRecoveryResponse,
  LearningPathDiffResponse
} from "@/types/intelligence";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchJson<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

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
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }

    return res.json();
  } catch (err: any) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export const intelligenceApi = {
  // 1. Path Health
  async getPathHealth(userId: string, pathId?: string): Promise<PathHealthResponse> {
    try {
      return await fetchJson<PathHealthResponse>(`/api/intelligence/path-health/${userId}${pathId ? `?path_id=${pathId}` : ""}`);
    } catch {
      return getFallbackPathHealth(userId);
    }
  },

  // 2. Bottlenecks
  async getBottlenecks(userId: string, pathId?: string): Promise<BottleneckResponse> {
    try {
      return await fetchJson<BottleneckResponse>(`/api/intelligence/bottleneck/${userId}${pathId ? `?path_id=${pathId}` : ""}`);
    } catch {
      return getFallbackBottlenecks(userId);
    }
  },

  // 3. Goal Reality Check
  async runRealityCheck(userId: string, pathId?: string): Promise<GoalRealityCheckResponse> {
    try {
      return await fetchJson<GoalRealityCheckResponse>(`/api/intelligence/reality-check`, {
        method: "POST",
        body: JSON.stringify({ user_id: userId, path_id: pathId }),
      });
    } catch {
      return getFallbackRealityCheck(userId);
    }
  },

  // 4. Dependency Impact Simulation
  async simulateImpact(userId: string, delayedNodeId: string, delayWeeks: number, pathId?: string): Promise<ImpactSimulateResponse> {
    try {
      return await fetchJson<ImpactSimulateResponse>(`/api/intelligence/simulate-impact`, {
        method: "POST",
        body: JSON.stringify({
          user_id: userId,
          delayed_milestone_id: delayedNodeId,
          delay_weeks: delayWeeks,
          path_id: pathId,
        }),
      });
    } catch {
      return getFallbackImpact(userId, delayedNodeId, delayWeeks);
    }
  },

  // 5. Next Best Action
  async getNextBestAction(userId: string, pathId?: string): Promise<NextBestActionResponse> {
    try {
      return await fetchJson<NextBestActionResponse>(`/api/intelligence/next-action/${userId}${pathId ? `?path_id=${pathId}` : ""}`);
    } catch {
      return getFallbackNextAction(userId);
    }
  },

  // 6. Missed Time Recovery
  async getRecoveryOptions(userId: string, pathId?: string): Promise<MissedTimeRecoveryResponse> {
    try {
      return await fetchJson<MissedTimeRecoveryResponse>(`/api/intelligence/recovery-options/${userId}${pathId ? `?path_id=${pathId}` : ""}`);
    } catch {
      return getFallbackRecovery(userId);
    }
  },

  async applyRecoveryPlan(userId: string, strategyId: string, pathId?: string): Promise<{ success: boolean; message: string; new_weekly_hours: number; new_timeline_weeks: number }> {
    try {
      return await fetchJson(`/api/intelligence/apply-recovery`, {
        method: "POST",
        body: JSON.stringify({ user_id: userId, strategy_id: strategyId, path_id: pathId }),
      });
    } catch {
      const hours = strategyId === "strat_intensive" ? 16 : strategyId === "strat_balanced" ? 14 : 12;
      const weeks = strategyId === "strat_extend" ? 11 : 10;
      return {
        success: true,
        message: `Applied ${strategyId.replace("strat_", "").toUpperCase()} Recovery Plan (${hours} hrs/week).`,
        new_weekly_hours: hours,
        new_timeline_weeks: weeks,
      };
    }
  },

  // 7. Learning Path Diff
  async getPathDiff(userId: string, pathId?: string): Promise<LearningPathDiffResponse> {
    try {
      return await fetchJson<LearningPathDiffResponse>(`/api/intelligence/path-diff/${userId}${pathId ? `?path_id=${pathId}` : ""}`);
    } catch {
      return getFallbackPathDiff(userId);
    }
  },
};

// ==========================================
// DETERMINISTIC PERSONA FALLBACK GENERATORS
// ==========================================

export function getFallbackPathHealth(userId: string): PathHealthResponse {
  const isAkash = userId.toLowerCase().includes("akash");
  const isPratheesh = userId.toLowerCase().includes("pratheesh");
  const isBhavvya = userId.toLowerCase().includes("bhavvya");

  if (isAkash || isBhavvya) {
    return {
      status: "ON_TRACK",
      health_score: 88.0,
      headline: "Your learning trajectory is healthy and on schedule.",
      primary_issue: undefined,
      affected_milestones_count: 0,
      available_hours: 127.5,
      required_hours: 115.0,
      capacity_gap_hours: 12.5,
      factors: [
        {
          factor_name: "Timeline & Capacity Fit",
          status: "HEALTHY",
          weight: 40.0,
          description: "Study hours are well-calibrated to complete all milestones before the deadline.",
          metric_value: "+12.5 hrs buffer",
        },
        {
          factor_name: "Prerequisite Bottlenecks",
          status: "HEALTHY",
          weight: 35.0,
          description: "No critical prerequisite blockers. Milestones are progressing sequentially.",
          metric_value: "0 major blockers",
        },
        {
          factor_name: "Study Velocity Consistency",
          status: "HEALTHY",
          weight: 25.0,
          description: "Weekly study log confirms steady adherence to learning goals.",
          metric_value: "90% on pace",
        },
      ],
      recommendation: "Maintain current momentum and complete the upcoming verification lab.",
      is_prototype: true,
    };
  }

  // Default Arul .P & Pratheesh: AT_RISK
  return {
    status: "AT_RISK",
    health_score: 62.0,
    headline: "Path is at risk due to prerequisite friction in Linear Algebra & SVD foundations.",
    primary_issue: "Linear Algebra is currently blocking 4 future milestones (42% of roadmap).",
    affected_milestones_count: 4,
    available_hours: 87.6,
    required_hours: 142.0,
    capacity_gap_hours: -54.4,
    factors: [
      {
        factor_name: "Timeline & Capacity Fit",
        status: "WARNING",
        weight: 40.0,
        description: "Current plan requires 142 hours vs 88 hours of capacity before target deadline.",
        metric_value: "-54.4 hrs deficit",
      },
      {
        factor_name: "Prerequisite Bottlenecks",
        status: "CRITICAL",
        weight: 35.0,
        description: "Linear Algebra is blocking 4 core milestones including Deep Learning and PyTorch.",
        metric_value: "4 milestones blocked",
      },
      {
        factor_name: "Study Velocity Consistency",
        status: "WARNING",
        weight: 25.0,
        description: "Weekly logged hours (7.5 hrs) are trailing target availability (12 hrs).",
        metric_value: "62% on pace",
      },
    ],
    recommendation: "Prioritize the Linear Algebra knowledge check and adopt Balanced Recovery (+2 hrs/week).",
    is_prototype: true,
  };
}

export function getFallbackBottlenecks(userId: string): BottleneckResponse {
  const isAkash = userId.toLowerCase().includes("akash");
  const isPratheesh = userId.toLowerCase().includes("pratheesh");
  const isBhavvya = userId.toLowerCase().includes("bhavvya");

  if (isAkash) {
    const primary = {
      skill_name: "FastAPI & Async IO Systems",
      milestone_id: "node_fastapi",
      milestone_title: "Phase 2 Core - High Performance FastAPI Services",
      current_level: 2,
      target_level: 5,
      gap_severity: "CRITICAL",
      downstream_blocked_count: 3,
      percentage_of_roadmap_blocked: 50.0,
      affected_path: ["FastAPI Async IO", "Vector DB & RAG", "Microservices Pipeline", "Capstone Production Engine"],
      bottleneck_score: 45.0,
      why_bottleneck: "50.0% of your remaining backend roadmap depends on asynchronous API architecture before implementing Vector indexing.",
    };
    return { primary_bottleneck: primary, all_bottlenecks: [primary], total_roadmap_nodes: 6 };
  } else if (isPratheesh) {
    const primary = {
      skill_name: "Modern C++ & Memory Profiling",
      milestone_id: "node_cpp",
      milestone_title: "Phase 1 Foundations - Modern C++ & Memory Profiling",
      current_level: 1,
      target_level: 4,
      gap_severity: "CRITICAL",
      downstream_blocked_count: 4,
      percentage_of_roadmap_blocked: 66.7,
      affected_path: ["Modern C++", "CUDA Kernel Optimization", "TensorRT INT8 Quantization", "ROS2 Robot Node Graph"],
      bottleneck_score: 60.0,
      why_bottleneck: "66.7% of your robotics AI pipeline depends on memory management before deploying CUDA kernels.",
    };
    return { primary_bottleneck: primary, all_bottlenecks: [primary], total_roadmap_nodes: 6 };
  } else if (isBhavvya) {
    const primary = {
      skill_name: "Kubeflow Pipeline Automation",
      milestone_id: "node_kubeflow",
      milestone_title: "Phase 2 Core - Automated CI/CD Model Registry",
      current_level: 3,
      target_level: 5,
      gap_severity: "CRITICAL",
      downstream_blocked_count: 2,
      percentage_of_roadmap_blocked: 33.3,
      affected_path: ["Kubeflow Spec", "Model Drift Monitoring", "Multi-Cloud Deployments"],
      bottleneck_score: 30.0,
      why_bottleneck: "33.3% of your remaining MLOps pipeline requires workflow spec orchestration.",
    };
    return { primary_bottleneck: primary, all_bottlenecks: [primary], total_roadmap_nodes: 6 };
  }

  // Default: Arul .P (Linear Algebra & SVD)
  const primary = {
    skill_name: "Linear Algebra & SVD",
    milestone_id: "node_la",
    milestone_title: "Phase 1 Foundations - Linear Algebra",
    current_level: 1,
    target_level: 4,
    gap_severity: "CRITICAL",
    downstream_blocked_count: 4,
    percentage_of_roadmap_blocked: 42.0,
    affected_path: ["Linear Algebra", "Deep Learning Foundations", "PyTorch Tensor Graphs", "YOLOv8 Edge Detection", "Edge AI Capstone"],
    bottleneck_score: 58.0,
    why_bottleneck: "42.0% of your remaining roadmap (4 milestones) directly depends on mastering matrix decomposition and tensor transformations.",
  };
  return { primary_bottleneck: primary, all_bottlenecks: [primary], total_roadmap_nodes: 5 };
}

export function getFallbackRealityCheck(userId: string): GoalRealityCheckResponse {
  const isAkash = userId.toLowerCase().includes("akash");
  if (isAkash) {
    return {
      target_role: "Full Stack AI & ML Systems Engineer",
      weekly_study_hours: 15.0,
      target_deadline_weeks: 8.5,
      available_capacity_hours: 127.5,
      estimated_required_hours: 115.0,
      difference_hours: 12.5,
      feasibility: "ON_TRACK",
      explanation: "Your 15 hrs/week trajectory comfortably covers the remaining 115 hours required for microservices and vector indexing.",
      options: [
        {
          option_type: "MAINTAIN_PACE",
          title: "Maintain Optimal Trajectory",
          recommended_value: "15 hrs/week",
          impact_summary: "Current pace is calibrated and on track for on-time completion.",
          feasible_completion_weeks: 8.0,
          action_label: "Continue Current Track",
        },
      ],
    };
  }

  // Default: Arul .P
  return {
    target_role: "Computer Vision & Edge AI Engineer",
    weekly_study_hours: 12.0,
    target_deadline_weeks: 7.3,
    available_capacity_hours: 87.6,
    estimated_required_hours: 142.0,
    difference_hours: -54.4,
    feasibility: "CHALLENGING",
    explanation: "Your current target is challenging within the remaining 7.3 weeks because 142 hours of coursework/labs remain versus 88 hours of capacity (difference of -54 hours).",
    options: [
      {
        option_type: "INCREASE_COMMITMENT",
        title: "Accelerate Weekly Commitment",
        recommended_value: "18 hrs/week",
        impact_summary: "Keep your 7.3-week target deadline by increasing study time by +6 hrs/week.",
        feasible_completion_weeks: 7.3,
        action_label: "Commit to 18 hrs/week",
      },
      {
        option_type: "EXTEND_DEADLINE",
        title: "Extend Target Deadline",
        recommended_value: "12 Weeks",
        impact_summary: "Maintain your comfortable pace of 12 hrs/week with a 4.5-week extension.",
        feasible_completion_weeks: 12.0,
        action_label: "Extend to 12 Weeks",
      },
      {
        option_type: "SCOPE_ADJUSTMENT",
        title: "Focus on Core Computer Vision First",
        recommended_value: "Edge AI Core Track",
        impact_summary: "Defer optional multi-camera synchronization capstone to complete core models in 7.3 weeks.",
        feasible_completion_weeks: 7.3,
        action_label: "Adjust to Core Scope",
      },
    ],
  };
}

export function getFallbackImpact(userId: string, delayedNodeId: string, delayWeeks: number): ImpactSimulateResponse {
  return {
    delayed_milestone_id: delayedNodeId || "node_la",
    delayed_milestone_title: "Phase 1 Foundations - Linear Algebra",
    simulated_delay_weeks: delayWeeks,
    original_target_weeks: 10.0,
    new_projected_weeks: Number((10.0 + delayWeeks * 0.85).toFixed(1)),
    direct_affected_node_ids: ["node_dl", "node_pytorch"],
    indirect_affected_node_ids: ["node_yolo", "node_capstone"],
    total_affected_count: 4,
    timeline_slip_summary: `A ${delayWeeks.toFixed(1)}-week delay ripples through 4 downstream milestones, shifting projected completion by +${(delayWeeks * 0.85).toFixed(1)} weeks.`,
    impact_explanation: "Directly delays Deep Learning and PyTorch. Cascades to YOLOv8 Edge AI Capstone.",
  };
}

export function getFallbackNextAction(userId: string): NextBestActionResponse {
  const isAkash = userId.toLowerCase().includes("akash");
  const isPratheesh = userId.toLowerCase().includes("pratheesh");
  const isBhavvya = userId.toLowerCase().includes("bhavvya");

  if (isAkash) {
    return {
      action_id: "act_fastapi_benchmark",
      action_type: "LAB",
      title: "FastAPI Async Connection Pool Benchmark",
      estimated_minutes: 45,
      skill_name: "FastAPI & Async IO",
      milestone_title: "Phase 2 Core - High Performance FastAPI Services",
      action_score: 94.5,
      impact_level: "CRITICAL",
      why_reasons: [
        "Directly bridges your highest priority backend architecture gap",
        "Unlocks downstream Vector Database & RAG microservice milestones",
        "Fits within your available study budget today",
      ],
      action_button_label: "Launch Async Benchmark Lab",
    };
  } else if (isPratheesh) {
    return {
      action_id: "act_cuda_mem_lab",
      action_type: "CODING",
      title: "CUDA Shared Memory Matrix Multiplication",
      estimated_minutes: 40,
      skill_name: "C++ CUDA Acceleration",
      milestone_title: "Phase 1 Foundations - Modern C++ & Memory Profiling",
      action_score: 91.0,
      impact_level: "CRITICAL",
      why_reasons: [
        "Resolves the primary memory bottleneck before TensorRT INT8 deployment",
        "Unlocks 4 downstream robotics and real-time vision milestones",
        "Calibrated difficulty with step-by-step memory visualization",
      ],
      action_button_label: "Open CUDA Practice Lab",
    };
  } else if (isBhavvya) {
    return {
      action_id: "act_kubeflow_drift",
      action_type: "LAB",
      title: "Model Drift Detection Pipeline Spec",
      estimated_minutes: 30,
      skill_name: "Kubeflow & MLOps",
      milestone_title: "Phase 2 Core - Automated CI/CD Model Registry",
      action_score: 89.0,
      impact_level: "HIGH",
      why_reasons: [
        "Finalizes your Phase 2 Core CI/CD validation milestone",
        "Provides demonstrable portfolio artifact for production MLOps roles",
        "Quick 30-minute interactive spec evaluation",
      ],
      action_button_label: "Launch Pipeline Validator",
    };
  }

  // Default: Arul .P
  return {
    action_id: "act_matrix_svd_quiz",
    action_type: "QUIZ",
    title: "Matrix Operations & SVD Knowledge Check",
    estimated_minutes: 35,
    skill_name: "Linear Algebra & SVD",
    milestone_title: "Phase 1 Foundations - Linear Algebra",
    action_score: 96.0,
    impact_level: "CRITICAL",
    why_reasons: [
      "Reduces your biggest prerequisite bottleneck (blocks 4 downstream milestones)",
      "Unlocks progress toward Deep Learning Foundations and PyTorch Tensor Graphs",
      "Fits your remaining available study time this week (35 minutes)",
    ],
    action_button_label: "Start 35-Min Knowledge Check",
  };
}

export function getFallbackRecovery(userId: string): MissedTimeRecoveryResponse {
  return {
    user_id: userId,
    weekly_target_hours: 12.0,
    completed_hours_this_week: 4.5,
    missed_hours: 7.5,
    deficit_status: "TRAILING_PACE",
    strategies: [
      {
        strategy_id: "strat_balanced",
        strategy_type: "BALANCED",
        title: "Balanced Recovery",
        tagline: "Gradual pace increase distributed over 4 weeks",
        added_weekly_hours: 2.0,
        new_weekly_commitment: 14.0,
        duration_weeks: 4.0,
        new_projected_completion_weeks: 10.0,
        feasibility: "ON_TRACK",
        explanation: "Add +2.0 hours/week for the next 4 weeks to absorb the missed deficit without burnout.",
      },
      {
        strategy_id: "strat_intensive",
        strategy_type: "INTENSIVE",
        title: "Intensive Sprint Recovery",
        tagline: "Fast 2-week catch-up sprint",
        added_weekly_hours: 4.0,
        new_weekly_commitment: 16.0,
        duration_weeks: 2.0,
        new_projected_completion_weeks: 10.0,
        feasibility: "ON_TRACK",
        explanation: "Add +4.0 hours/week for the next 2 weeks to immediately restore your baseline schedule.",
      },
      {
        strategy_id: "strat_extend",
        strategy_type: "DEADLINE_EXTENSION",
        title: "Deadline Extension",
        tagline: "Shift target deadline by +1 week",
        added_weekly_hours: 0.0,
        new_weekly_commitment: 12.0,
        duration_weeks: 11.0,
        new_projected_completion_weeks: 11.0,
        feasibility: "ON_TRACK",
        explanation: "Keep your comfortable pace of study and extend the final target deadline by 1 week.",
      },
      {
        strategy_id: "strat_scope",
        strategy_type: "SCOPE_ADJUSTMENT",
        title: "Core Scope Focus",
        tagline: "Defer optional specialization modules",
        added_weekly_hours: 0.0,
        new_weekly_commitment: 12.0,
        duration_weeks: 9.0,
        new_projected_completion_weeks: 9.0,
        feasibility: "ON_TRACK",
        explanation: "Move elective capstone optimizations after the interview deadline, reducing total effort by 16 hours.",
        scope_change: "Deferred: Multi-Camera Edge Synchronization Capstone (16h)",
      },
    ],
    recommended_strategy_id: "strat_balanced",
  };
}

export function getFallbackPathDiff(userId: string): LearningPathDiffResponse {
  return {
    diff_id: "diff_adaptive_latest",
    user_id: userId,
    timestamp: "August 2026",
    original_plan_summary: "Standard 5-Node Computer Vision Pathway (120 Hours)",
    updated_plan_summary: "Adaptive Pathway with Prerequisite Recovery Track (128 Hours)",
    time_change_hours: 8.0,
    timeline_change_weeks: 1.0,
    diff_items: [
      {
        change_type: "ADDED",
        milestone_id: "node_remediation_la_01",
        title: "Linear Algebra Matrix Operations Recovery Lab",
        reason: "Inserted adaptive recovery sub-track (+4.0 hrs) to strengthen prerequisite foundation.",
      },
      {
        change_type: "MODIFIED",
        milestone_id: "node_dl",
        title: "Deep Learning & Neural Network Foundations",
        reason: "Pre-requisite threshold updated to include verified SVD matrix decomposition.",
      },
      {
        change_type: "REORDERED",
        milestone_id: "node_pytorch",
        title: "PyTorch Computational Graphs & GPU Tensors",
        reason: "Scheduled immediately following the recovery track to accelerate hands-on implementation.",
      },
    ],
    change_reason_summary: "Linear Algebra prerequisite recovery (+4h) and Tensor Basics were inserted to prevent downstream bottlenecks in Deep Learning.",
  };
}
