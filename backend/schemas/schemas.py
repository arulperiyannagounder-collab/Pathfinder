from typing import List, Dict, Optional, Any, Union
from pydantic import BaseModel, Field
from datetime import datetime

# ==========================================
# SKILL & PROFILE SCHEMAS
# ==========================================

class SkillProficiency(BaseModel):
    skill_id: str
    skill_name: str
    category: str = "general"
    proficiency: float = Field(..., ge=0.0, le=100.0, description="Proficiency level 0-100%")
    confidence_score: float = Field(0.0, ge=0.0, le=100.0, description="Evidence-backed confidence 0-100%")
    verified: bool = False

class LearnerSkillTwin(BaseModel):
    user_id: str
    skills: List[SkillProficiency]
    last_updated: Optional[datetime] = None

class RoleRequirement(BaseModel):
    skill_id: str
    skill_name: str
    category: str
    required_proficiency: float = Field(..., ge=0.0, le=100.0)
    min_proficiency: float = Field(50.0, ge=0.0, le=100.0)
    importance_weight: float = Field(1.0, ge=0.1, le=2.0)

class TargetSkillProfile(BaseModel):
    role_id: str
    role_name: str
    category: str
    description: Optional[str] = None
    requirements: List[RoleRequirement]

# ==========================================
# GAP ANALYSIS & READINESS SCHEMAS
# ==========================================

class SkillGapItem(BaseModel):
    skill_id: str
    skill_name: str
    category: str
    current_proficiency: float
    required_proficiency: float
    gap_value: float # required - current (clamped >= 0)
    gap_severity: str # "CRITICAL" (> 40%), "MODERATE" (1-40%), "SATISFIED" (<= 0)
    importance_weight: float
    priority_rank: int
    confidence_score: float
    prerequisites: List[str] = []

class CareerReadinessScore(BaseModel):
    overall_readiness: float = Field(..., ge=0.0, le=100.0, description="Deterministic readiness score 0-100%")
    critical_gaps_count: int
    moderate_gaps_count: int
    satisfied_skills_count: int
    highest_priority_skills: List[str]
    breakdown_by_category: Dict[str, float] = {}

class GapAnalysisResponse(BaseModel):
    user_id: str
    target_role_id: str
    target_role_name: str
    readiness: CareerReadinessScore
    gaps: List[SkillGapItem]
    satisfied_skills: List[SkillProficiency]
    critical_gaps: List[SkillGapItem]
    moderate_gaps: List[SkillGapItem]

# ==========================================
# INTAKE & PROFILING SCHEMAS
# ==========================================

class ProfileIntakeRequest(BaseModel):
    user_id: Optional[str] = None
    full_name: Optional[str] = "Learner"
    raw_text: Optional[str] = None
    background_text: Optional[str] = None
    current_education_or_role: Optional[str] = None
    target_role_id: Optional[str] = None
    target_role_query: Optional[str] = None
    weekly_study_hours: float = 10.0
    target_deadline_months: int = 6
    preferred_learning_style: str = "hands_on" # visual, hands_on, reading, mixed
    current_skills: Optional[Dict[str, float]] = None # {"Python": 70, "ML": 40}

class ProfileIntakeResponse(BaseModel):
    user_id: str
    full_name: str
    extracted_background: str
    target_role_id: str
    target_role_name: str
    weekly_study_hours: float
    target_deadline_months: int
    preferred_learning_style: str
    skill_twin: LearnerSkillTwin
    clarification_needed: bool = False
    follow_up_questions: List[str] = []

# ==========================================
# RESOURCE & EXPLAINABILITY SCHEMAS
# ==========================================

class ResourceRecommendationScore(BaseModel):
    skill_match_score: float = 0.0
    prereq_readiness_score: float = 0.0
    time_compatibility_score: float = 0.0
    difficulty_fit_score: float = 0.0
    preference_fit_score: float = 0.0
    overall_score: float = 0.0

class ExplainabilityRationale(BaseModel):
    direct_skill_match: str
    prerequisite_fit: str
    difficulty_fit: str
    time_fit: str
    next_dependency: Optional[str] = None
    summary_reason: str

class ResourceItem(BaseModel):
    id: str
    title: str
    type: str # course, project, reading, assessment
    description: str
    skills: List[str]
    difficulty: str
    estimated_hours: float
    format: str
    prerequisites: List[str]
    cost: str
    quality_score: float
    url: Optional[str] = None
    tags: List[str] = []
    recommendation_score: Optional[float] = None
    scoring_breakdown: Optional[ResourceRecommendationScore] = None
    why_recommended: Optional[ExplainabilityRationale] = None

# ==========================================
# ROADMAP DAG SCHEMAS
# ==========================================

class VerificationCriterion(BaseModel):
    type: str # quiz, coding, project, assessment, self_report
    title: str
    target_score: Optional[float] = None
    description: Optional[str] = None
    completed: bool = False

class MilestoneNode(BaseModel):
    id: str
    node_id: str
    title: str
    description: str
    type: str # foundation, core_skill, hands_on_project, capstone, remediation
    skills: List[str]
    difficulty: str
    estimated_hours: float
    status: str # LOCKED, AVAILABLE, IN_PROGRESS, COMPLETED, NEEDS_REVIEW
    order_index: int
    prerequisites: List[str] # List of prerequisite node_ids
    verification_criteria: List[VerificationCriterion] = []
    recommended_resources: List[ResourceItem] = []
    reason: Optional[ExplainabilityRationale] = None
    is_remediation: bool = False
    remediation_for_node: Optional[str] = None
    # For UI Graph Layout
    position: Optional[Dict[str, float]] = None # {"x": 100, "y": 200}

class GraphEdge(BaseModel):
    id: str
    source: str
    target: str
    animated: bool = False
    style_type: str = "default" # default, remediation, completed

class LearningPathGraph(BaseModel):
    path_id: str
    user_id: str
    target_role_id: str
    target_role_name: str
    title: str
    total_estimated_hours: float
    weekly_hours: float
    estimated_weeks: float
    readiness_score_initial: float
    readiness_score_current: float
    nodes: List[MilestoneNode]
    edges: List[GraphEdge]

# ==========================================
# ADAPTATION & SIMULATION SCHEMAS
# ==========================================

class StruggleRequest(BaseModel):
    user_id: str
    path_id: str
    milestone_id: str
    struggle_details: Optional[str] = None
    weak_prerequisites: Optional[List[str]] = None

class WhatIfSimulateRequest(BaseModel):
    user_id: str
    path_id: str
    new_weekly_hours: Optional[float] = None
    new_target_deadline_months: Optional[int] = None
    new_target_role_id: Optional[str] = None
    new_learning_style: Optional[str] = None

class WhatIfSimulateResponse(BaseModel):
    path_id: str
    original_weekly_hours: float
    new_weekly_hours: float
    original_estimated_weeks: float
    new_estimated_weeks: float
    feasibility_status: str # "ON_TRACK", "ACCELERATED", "AT_RISK", "INFEASIBLE"
    delta_weeks: float
    explanation: str
    adjusted_timeline_milestones: List[Dict[str, Any]]

class AdaptationResponse(BaseModel):
    path_id: str
    event_id: str
    event_type: str
    action_taken: str
    remediation_nodes: List[MilestoneNode]
    updated_graph: LearningPathGraph
    explanation: str
    time_delta_hours: float

# ==========================================
# EVIDENCE & PROGRESS SCHEMAS
# ==========================================

class EvidenceSubmissionRequest(BaseModel):
    user_id: str
    skill_id: str
    milestone_id: Optional[str] = None
    evidence_type: str # quiz, coding, project, assessment, self_report
    title: str
    score: Optional[float] = None
    evidence_payload: Dict[str, Any] = {}

class EvidenceSubmissionResponse(BaseModel):
    evidence_id: str
    skill_id: str
    skill_name: str
    new_skill_confidence: float
    new_overall_readiness: float
    milestone_unlocked_ids: List[str] = []
    message: str

class MilestoneStatusUpdateRequest(BaseModel):
    user_id: str
    milestone_id: str
    new_status: str # AVAILABLE, IN_PROGRESS, COMPLETED, NEEDS_REVIEW
    time_spent_hours: Optional[float] = 0.0

# ==========================================
# AI ASSISTANT SCHEMAS
# ==========================================

class AssistantChatMessage(BaseModel):
    role: str # user, assistant, system
    content: str
    timestamp: Optional[datetime] = None

class AssistantChatRequest(BaseModel):
    user_id: str
    message: str
    path_id: Optional[str] = None
    conversation_history: List[AssistantChatMessage] = []

class AssistantChatResponse(BaseModel):
    reply: str
    grounded_context: Dict[str, Any]
    suggested_actions: List[Dict[str, str]] = []

# ==========================================
# AUTH & TEAM AETOS USER SCHEMAS
# ==========================================

class LoginRequest(BaseModel):
    email: str
    password: Optional[str] = "password123"

class RegisterRequest(BaseModel):
    email: str
    password: Optional[str] = "password123"
    full_name: str
    target_role_id: Optional[str] = "role_cv_engineer"
    weekly_study_hours: Optional[float] = 10.0
    target_deadline_months: Optional[int] = 6

class AuthResponse(BaseModel):
    user_id: str
    email: str
    full_name: str
    target_role_id: str
    target_role_name: str
    theme_preference: str = "light"
    token: str
    message: str

class UserSummary(BaseModel):
    id: str
    email: str
    full_name: str
    role_title: Optional[str] = None
    target_role_id: Optional[str] = None
    target_role_name: Optional[str] = None
    avatar_initials: Optional[str] = None
    theme_preference: str = "light"
    career_readiness: float = 0.0

class ThemePreferenceRequest(BaseModel):
    user_id: str
    theme: str # "light" or "dark"

