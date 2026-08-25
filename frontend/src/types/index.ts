// ==========================================
// PATHFINDER CORE TYPES
// ==========================================

export interface SkillProficiency {
  skill_id: string;
  skill_name: string;
  category: string;
  proficiency: number; // 0 - 100
  confidence_score: number; // 0 - 100
  verified: boolean;
}

export interface LearnerSkillTwin {
  user_id: string;
  skills: SkillProficiency[];
  last_updated?: string;
}

export interface RoleRequirement {
  skill_id: string;
  skill_name: string;
  category: string;
  required_proficiency: number;
  min_proficiency: number;
  importance_weight: number;
}

export interface TargetRole {
  id: string;
  name: string;
  category: string;
  description?: string;
  icon_name?: string;
  requirements: RoleRequirement[];
}

export interface SkillGapItem {
  skill_id: string;
  skill_name: string;
  category: string;
  current_proficiency: number;
  required_proficiency: number;
  gap_value: number;
  gap_severity: 'CRITICAL' | 'MODERATE' | 'SATISFIED';
  importance_weight: number;
  priority_rank: number;
  confidence_score: number;
  prerequisites: string[];
}

export interface CareerReadinessScore {
  overall_readiness: number; // 0 - 100
  critical_gaps_count: number;
  moderate_gaps_count: number;
  satisfied_skills_count: number;
  highest_priority_skills: string[];
  breakdown_by_category: Record<string, number>;
}

export interface GapAnalysisResponse {
  user_id: string;
  target_role_id: string;
  target_role_name: string;
  readiness: CareerReadinessScore;
  gaps: SkillGapItem[];
  satisfied_skills: SkillProficiency[];
  critical_gaps: SkillGapItem[];
  moderate_gaps: SkillGapItem[];
}

export interface ExplainabilityRationale {
  direct_skill_match: string;
  prerequisite_fit: string;
  difficulty_fit: string;
  time_fit: string;
  next_dependency?: string;
  summary_reason: string;
}

export interface ResourceRecommendationScore {
  skill_match_score: number;
  prereq_readiness_score: number;
  time_compatibility_score: number;
  difficulty_fit_score: number;
  preference_fit_score: number;
  overall_score: number;
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'course' | 'project' | 'reading' | 'assessment';
  description: string;
  skills: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimated_hours: number;
  format: string;
  prerequisites: string[];
  cost: string;
  quality_score: number;
  url?: string;
  tags: string[];
  recommendation_score?: number;
  scoring_breakdown?: ResourceRecommendationScore;
  why_recommended?: ExplainabilityRationale;
}

export interface VerificationCriterion {
  type: 'quiz' | 'coding' | 'project' | 'assessment' | 'self_report';
  title: string;
  target_score?: number;
  description?: string;
  completed: boolean;
}

export type MilestoneStatusType = 'LOCKED' | 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED' | 'NEEDS_REVIEW';

export interface MilestoneNode {
  id: string;
  node_id: string;
  title: string;
  description: string;
  type: 'foundation' | 'core_skill' | 'hands_on_project' | 'capstone' | 'remediation';
  skills: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimated_hours: number;
  status: MilestoneStatusType;
  order_index: number;
  prerequisites: string[];
  verification_criteria: VerificationCriterion[];
  recommended_resources: ResourceItem[];
  reason?: ExplainabilityRationale;
  is_remediation: boolean;
  remediation_for_node?: string;
  position?: { x: number; y: number };
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
  style_type?: 'default' | 'remediation' | 'completed';
}

export interface LearningPathGraph {
  path_id: string;
  user_id: string;
  target_role_id: string;
  target_role_name: string;
  title: string;
  total_estimated_hours: number;
  weekly_hours: number;
  estimated_weeks: number;
  readiness_score_initial: number;
  readiness_score_current: number;
  nodes: MilestoneNode[];
  edges: GraphEdge[];
}

export interface ProfileIntakeRequest {
  user_id?: string;
  full_name?: string;
  raw_text?: string;
  background_text?: string;
  current_education_or_role?: string;
  target_role_id?: string;
  target_role_query?: string;
  weekly_study_hours: number;
  target_deadline_months: number;
  preferred_learning_style: string;
  current_skills?: Record<string, number>;
}

export interface ProfileIntakeResponse {
  user_id: string;
  full_name: string;
  extracted_background: string;
  target_role_id: string;
  target_role_name: string;
  weekly_study_hours: number;
  target_deadline_months: number;
  preferred_learning_style: string;
  skill_twin: LearnerSkillTwin;
  clarification_needed: boolean;
  follow_up_questions: string[];
}

export interface StruggleRequest {
  user_id: string;
  path_id: string;
  milestone_id: string;
  struggle_details?: string;
  weak_prerequisites?: string[];
}

export interface AdaptationResponse {
  path_id: string;
  event_id: string;
  event_type: string;
  action_taken: string;
  remediation_nodes: MilestoneNode[];
  updated_graph: LearningPathGraph;
  explanation: string;
  time_delta_hours: number;
}

export interface WhatIfSimulateRequest {
  user_id: string;
  path_id: string;
  new_weekly_hours?: number;
  new_target_deadline_months?: number;
  new_target_role_id?: string;
  new_learning_style?: string;
}

export interface WhatIfSimulateResponse {
  path_id: string;
  original_weekly_hours: number;
  new_weekly_hours: number;
  original_estimated_weeks: number;
  new_estimated_weeks: number;
  feasibility_status: 'ON_TRACK' | 'ACCELERATED' | 'AT_RISK' | 'INFEASIBLE';
  delta_weeks: number;
  explanation: string;
  adjusted_timeline_milestones: Array<{
    node_id: string;
    title: string;
    estimated_week_start: number;
    estimated_week_end: number;
  }>;
}

export interface EvidenceSubmissionRequest {
  user_id: string;
  skill_id: string;
  milestone_id?: string;
  evidence_type: 'quiz' | 'coding' | 'project' | 'assessment' | 'self_report';
  title: string;
  score?: number;
  evidence_payload?: Record<string, any>;
}

export interface EvidenceSubmissionResponse {
  evidence_id: string;
  skill_id: string;
  skill_name: string;
  new_skill_confidence: number;
  new_overall_readiness: number;
  milestone_unlocked_ids: string[];
  message: string;
}

export interface AssistantChatMessage {
  role: string;
  content: string;
  timestamp?: string;
}

export interface AssistantChatRequest {
  user_id: string;
  message: string;
  path_id?: string;
  conversation_history?: AssistantChatMessage[];
}

export interface AssistantChatResponse {
  reply: string;
  grounded_context: Record<string, any>;
  suggested_actions: Array<{ label: string; action: string; payload?: any }>;
}

