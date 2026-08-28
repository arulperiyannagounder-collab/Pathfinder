export type PathHealthStatus = "ON_TRACK" | "AT_RISK" | "OFF_TRACK";
export type FeasibilityStatus = "ON_TRACK" | "CHALLENGING" | "INFEASIBLE";
export type RecoveryStrategyType = "BALANCED" | "INTENSIVE" | "DEADLINE_EXTENSION" | "SCOPE_ADJUSTMENT";

export interface PathHealthFactor {
  factor_name: string;
  status: "HEALTHY" | "WARNING" | "CRITICAL";
  weight: number;
  description: string;
  metric_value: string;
}

export interface PathHealthResponse {
  status: PathHealthStatus;
  health_score: number;
  headline: string;
  primary_issue?: string;
  affected_milestones_count: number;
  available_hours: number;
  required_hours: number;
  capacity_gap_hours: number;
  factors: PathHealthFactor[];
  recommendation: string;
  is_prototype: boolean;
}

export interface RealityCheckOption {
  option_type: string;
  title: string;
  recommended_value: string;
  impact_summary: string;
  feasible_completion_weeks: number;
  action_label: string;
}

export interface GoalRealityCheckResponse {
  target_role: string;
  weekly_study_hours: number;
  target_deadline_weeks: number;
  available_capacity_hours: number;
  estimated_required_hours: number;
  difference_hours: number;
  feasibility: FeasibilityStatus;
  explanation: string;
  options: RealityCheckOption[];
}

export interface BottleneckItem {
  skill_name: string;
  milestone_id: string;
  milestone_title: string;
  current_level: number;
  target_level: number;
  gap_severity: string;
  downstream_blocked_count: number;
  percentage_of_roadmap_blocked: number;
  affected_path: string[];
  bottleneck_score: number;
  why_bottleneck: string;
}

export interface BottleneckResponse {
  primary_bottleneck?: BottleneckItem;
  all_bottlenecks: BottleneckItem[];
  total_roadmap_nodes: number;
}

export interface ImpactSimulateResponse {
  delayed_milestone_id: string;
  delayed_milestone_title: string;
  simulated_delay_weeks: number;
  original_target_weeks: number;
  new_projected_weeks: number;
  direct_affected_node_ids: string[];
  indirect_affected_node_ids: string[];
  total_affected_count: number;
  timeline_slip_summary: string;
  impact_explanation: string;
}

export interface NextBestActionResponse {
  action_id: string;
  action_type: "QUIZ" | "LAB" | "CODING" | "FOUNDATION_RECOVERY";
  title: string;
  estimated_minutes: number;
  skill_name: string;
  milestone_title: string;
  action_score: number;
  impact_level: "HIGH" | "CRITICAL" | "MODERATE";
  why_reasons: string[];
  action_button_label: string;
}

export interface RecoveryStrategy {
  strategy_id: string;
  strategy_type: RecoveryStrategyType;
  title: string;
  tagline: string;
  added_weekly_hours: number;
  new_weekly_commitment: number;
  duration_weeks: number;
  new_projected_completion_weeks: number;
  feasibility: FeasibilityStatus;
  explanation: string;
  scope_change?: string;
}

export interface MissedTimeRecoveryResponse {
  user_id: string;
  weekly_target_hours: number;
  completed_hours_this_week: number;
  missed_hours: number;
  deficit_status: string;
  strategies: RecoveryStrategy[];
  recommended_strategy_id: string;
}

export interface PathDiffItem {
  change_type: "ADDED" | "REMOVED" | "MODIFIED" | "REORDERED";
  milestone_id: string;
  title: string;
  reason: string;
}

export interface LearningPathDiffResponse {
  diff_id: string;
  user_id: string;
  timestamp: string;
  original_plan_summary: string;
  updated_plan_summary: string;
  time_change_hours: number;
  timeline_change_weeks: number;
  diff_items: PathDiffItem[];
  change_reason_summary: string;
}
