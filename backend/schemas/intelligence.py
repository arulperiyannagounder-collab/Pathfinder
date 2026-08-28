from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from enum import Enum

class PathHealthStatus(str, Enum):
    ON_TRACK = "ON_TRACK"
    AT_RISK = "AT_RISK"
    OFF_TRACK = "OFF_TRACK"

class FeasibilityStatus(str, Enum):
    ON_TRACK = "ON_TRACK"
    CHALLENGING = "CHALLENGING"
    INFEASIBLE = "INFEASIBLE"

class RecoveryStrategyType(str, Enum):
    BALANCED = "BALANCED"
    INTENSIVE = "INTENSIVE"
    DEADLINE_EXTENSION = "DEADLINE_EXTENSION"
    SCOPE_ADJUSTMENT = "SCOPE_ADJUSTMENT"

# ==========================================
# 1. PATH HEALTH SCHEMAS
# ==========================================
class PathHealthFactor(BaseModel):
    factor_name: str
    status: str  # "HEALTHY", "WARNING", "CRITICAL"
    weight: float
    description: str
    metric_value: str

class PathHealthResponse(BaseModel):
    status: PathHealthStatus
    health_score: float  # 0.0 to 100.0
    headline: str
    primary_issue: Optional[str] = None
    affected_milestones_count: int = 0
    available_hours: float
    required_hours: float
    capacity_gap_hours: float
    factors: List[PathHealthFactor]
    recommendation: str
    is_prototype: bool = True

# ==========================================
# 2. GOAL REALITY ENGINE SCHEMAS
# ==========================================
class RealityCheckOption(BaseModel):
    option_type: str
    title: str
    recommended_value: str
    impact_summary: str
    feasible_completion_weeks: float
    action_label: str

class GoalRealityCheckResponse(BaseModel):
    target_role: str
    weekly_study_hours: float
    target_deadline_weeks: float
    available_capacity_hours: float
    estimated_required_hours: float
    difference_hours: float
    feasibility: FeasibilityStatus
    explanation: str
    options: List[RealityCheckOption]

# ==========================================
# 3. BOTTLENECK DETECTOR SCHEMAS
# ==========================================
class BottleneckItem(BaseModel):
    skill_name: str
    milestone_id: str
    milestone_title: str
    current_level: int
    target_level: int
    gap_severity: str
    downstream_blocked_count: int
    percentage_of_roadmap_blocked: float
    affected_path: List[str]
    bottleneck_score: float
    why_bottleneck: str

class BottleneckResponse(BaseModel):
    primary_bottleneck: Optional[BottleneckItem]
    all_bottlenecks: List[BottleneckItem]
    total_roadmap_nodes: int

# ==========================================
# 4. DEPENDENCY IMPACT SIMULATOR SCHEMAS
# ==========================================
class ImpactSimulateRequest(BaseModel):
    user_id: str
    delayed_milestone_id: str
    delay_weeks: float  # 0.0 to 4.0
    path_id: Optional[str] = None

class ImpactSimulateResponse(BaseModel):
    delayed_milestone_id: str
    delayed_milestone_title: str
    simulated_delay_weeks: float
    original_target_weeks: float
    new_projected_weeks: float
    direct_affected_node_ids: List[str]
    indirect_affected_node_ids: List[str]
    total_affected_count: int
    timeline_slip_summary: str
    impact_explanation: str

# ==========================================
# 5. NEXT BEST ACTION SCHEMAS
# ==========================================
class NextBestActionResponse(BaseModel):
    action_id: str
    action_type: str  # "QUIZ", "LAB", "CODING", "FOUNDATION_RECOVERY"
    title: str
    estimated_minutes: int
    skill_name: str
    milestone_title: str
    action_score: float
    impact_level: str  # "HIGH", "CRITICAL", "MODERATE"
    why_reasons: List[str]
    action_button_label: str

# ==========================================
# 6. MISSED TIME RECOVERY SCHEMAS
# ==========================================
class RecoveryStrategy(BaseModel):
    strategy_id: str
    strategy_type: RecoveryStrategyType
    title: str
    tagline: str
    added_weekly_hours: float
    new_weekly_commitment: float
    duration_weeks: float
    new_projected_completion_weeks: float
    feasibility: FeasibilityStatus
    explanation: str
    scope_change: Optional[str] = None

class MissedTimeRecoveryResponse(BaseModel):
    user_id: str
    weekly_target_hours: float
    completed_hours_this_week: float
    missed_hours: float
    deficit_status: str
    strategies: List[RecoveryStrategy]
    recommended_strategy_id: str

class ApplyRecoveryRequest(BaseModel):
    user_id: str
    strategy_id: str
    path_id: Optional[str] = None

class ApplyRecoveryResponse(BaseModel):
    success: bool
    message: str
    new_weekly_hours: float
    new_timeline_weeks: float
    path_diff_id: Optional[str] = None

# ==========================================
# 7. LEARNING PATH DIFF SCHEMAS
# ==========================================
class PathDiffItem(BaseModel):
    change_type: str  # "ADDED", "REMOVED", "MODIFIED", "REORDERED"
    milestone_id: str
    title: str
    reason: str

class LearningPathDiffResponse(BaseModel):
    diff_id: str
    user_id: str
    timestamp: str
    original_plan_summary: str
    updated_plan_summary: str
    time_change_hours: float
    timeline_change_weeks: float
    diff_items: List[PathDiffItem]
    change_reason_summary: str
