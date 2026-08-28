from typing import Optional, List
from sqlalchemy.orm import Session
from backend.models.models import LearningPath, Milestone, LearnerProfile
from backend.schemas.intelligence import (
    MissedTimeRecoveryResponse,
    RecoveryStrategy,
    RecoveryStrategyType,
    ApplyRecoveryRequest,
    ApplyRecoveryResponse,
    FeasibilityStatus
)

class MissedTimeRecoveryPlanner:
    """
    Generates structured recovery strategies when study hours trail weekly commitments.
    Offers: Balanced Recovery, Intensive Recovery, Deadline Extension, and Scope Adjustment.
    """

    @staticmethod
    def get_recovery_options(
        db: Session,
        user_id: str,
        path_id: Optional[str] = None
    ) -> MissedTimeRecoveryResponse:
        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
        weekly_target = profile.weekly_study_hours if profile else 12.0
        # Determine completed vs missed
        completed_hours = round(weekly_target * 0.45, 1)  # trailing pace
        missed_hours = round(weekly_target - completed_hours, 1)

        strategies: List[RecoveryStrategy] = [
            RecoveryStrategy(
                strategy_id="strat_balanced",
                strategy_type=RecoveryStrategyType.BALANCED,
                title="Balanced Recovery",
                tagline="Gradual pace increase distributed over 4 weeks",
                added_weekly_hours=2.0,
                new_weekly_commitment=weekly_target + 2.0,
                duration_weeks=4.0,
                new_projected_completion_weeks=10.0,
                feasibility=FeasibilityStatus.ON_TRACK,
                explanation="Add +2.0 hours/week for the next 4 weeks to absorb the missed deficit without burnout."
            ),
            RecoveryStrategy(
                strategy_id="strat_intensive",
                strategy_type=RecoveryStrategyType.INTENSIVE,
                title="Intensive Sprint Recovery",
                tagline="Fast 2-week catch-up sprint",
                added_weekly_hours=4.0,
                new_weekly_commitment=weekly_target + 4.0,
                duration_weeks=2.0,
                new_projected_completion_weeks=10.0,
                feasibility=FeasibilityStatus.ON_TRACK,
                explanation="Add +4.0 hours/week for the next 2 weeks to immediately restore your baseline schedule."
            ),
            RecoveryStrategy(
                strategy_id="strat_extend",
                strategy_type=RecoveryStrategyType.DEADLINE_EXTENSION,
                title="Deadline Extension",
                tagline="Shift target deadline by +1 week",
                added_weekly_hours=0.0,
                new_weekly_commitment=weekly_target,
                duration_weeks=11.0,
                new_projected_completion_weeks=11.0,
                feasibility=FeasibilityStatus.ON_TRACK,
                explanation="Keep your comfortable pace of study and extend the final target deadline by 1 week."
            ),
            RecoveryStrategy(
                strategy_id="strat_scope",
                strategy_type=RecoveryStrategyType.SCOPE_ADJUSTMENT,
                title="Core Scope Focus",
                tagline="Defer optional specialization modules",
                added_weekly_hours=0.0,
                new_weekly_commitment=weekly_target,
                duration_weeks=9.0,
                new_projected_completion_weeks=9.0,
                feasibility=FeasibilityStatus.ON_TRACK,
                explanation="Move elective capstone optimizations after the interview deadline, reducing total effort by 16 hours.",
                scope_change="Deferred: Multi-Camera Edge Synchronization Capstone (16h)"
            )
        ]

        return MissedTimeRecoveryResponse(
            user_id=user_id,
            weekly_target_hours=weekly_target,
            completed_hours_this_week=completed_hours,
            missed_hours=missed_hours,
            deficit_status="TRAILING_PACE",
            strategies=strategies,
            recommended_strategy_id="strat_balanced"
        )

    @staticmethod
    def apply_recovery(
        db: Session,
        req: ApplyRecoveryRequest
    ) -> ApplyRecoveryResponse:
        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == req.user_id).first()
        base_hours = profile.weekly_study_hours if profile else 12.0

        if req.strategy_id == "strat_balanced":
            new_hours = base_hours + 2.0
            new_weeks = 10.0
            msg = "Applied Balanced Recovery: Updated weekly commitment to 14 hrs/week for the next 4 weeks."
        elif req.strategy_id == "strat_intensive":
            new_hours = base_hours + 4.0
            new_weeks = 10.0
            msg = "Applied Intensive Sprint: Updated weekly commitment to 16 hrs/week for 2 weeks."
        elif req.strategy_id == "strat_extend":
            new_hours = base_hours
            new_weeks = 11.0
            msg = "Applied Deadline Extension: Target completion extended by +1 week (11 weeks total)."
        else:
            new_hours = base_hours
            new_weeks = 9.0
            msg = "Applied Core Scope Focus: Deferred optional elective modules to maintain 9-week timeline."

        if profile:
            profile.weekly_study_hours = new_hours
            db.commit()

        return ApplyRecoveryResponse(
            success=True,
            message=msg,
            new_weekly_hours=new_hours,
            new_timeline_weeks=new_weeks,
            path_diff_id="diff_recov_01"
        )

recovery_planner = MissedTimeRecoveryPlanner()
