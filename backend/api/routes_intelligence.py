from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from pydantic import BaseModel
from backend.core.database import get_db
from backend.schemas.intelligence import (
    PathHealthResponse,
    BottleneckResponse,
    GoalRealityCheckResponse,
    ImpactSimulateRequest,
    ImpactSimulateResponse,
    NextBestActionResponse,
    MissedTimeRecoveryResponse,
    ApplyRecoveryRequest,
    ApplyRecoveryResponse,
    LearningPathDiffResponse
)
from backend.intelligence import (
    path_health_engine,
    bottleneck_detector,
    reality_engine,
    impact_simulator,
    next_action_engine,
    recovery_planner,
    path_diff_engine
)

router = APIRouter(prefix="/api/intelligence", tags=["Intelligence Layer"])

class RealityCheckRequest(BaseModel):
    user_id: str
    path_id: Optional[str] = None

@router.get("/path-health/{user_id}", response_model=PathHealthResponse)
def get_path_health(
    user_id: str,
    path_id: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return path_health_engine.calculate_path_health(db=db, user_id=user_id, path_id=path_id)

@router.get("/bottleneck/{user_id}", response_model=BottleneckResponse)
def get_bottlenecks(
    user_id: str,
    path_id: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return bottleneck_detector.detect_bottlenecks(db=db, user_id=user_id, path_id=path_id)

@router.post("/reality-check", response_model=GoalRealityCheckResponse)
def run_goal_reality_check(
    req: RealityCheckRequest,
    db: Session = Depends(get_db)
):
    return reality_engine.run_reality_check(db=db, user_id=req.user_id, path_id=req.path_id)

@router.post("/simulate-impact", response_model=ImpactSimulateResponse)
def simulate_dependency_impact(
    req: ImpactSimulateRequest,
    db: Session = Depends(get_db)
):
    return impact_simulator.simulate_delay(db=db, req=req)

@router.get("/next-action/{user_id}", response_model=NextBestActionResponse)
def get_next_best_action(
    user_id: str,
    path_id: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return next_action_engine.get_next_best_action(db=db, user_id=user_id, path_id=path_id)

@router.get("/recovery-options/{user_id}", response_model=MissedTimeRecoveryResponse)
def get_recovery_options(
    user_id: str,
    path_id: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return recovery_planner.get_recovery_options(db=db, user_id=user_id, path_id=path_id)

@router.post("/apply-recovery", response_model=ApplyRecoveryResponse)
def apply_recovery_plan(
    req: ApplyRecoveryRequest,
    db: Session = Depends(get_db)
):
    return recovery_planner.apply_recovery(db=db, req=req)

@router.get("/path-diff/{user_id}", response_model=LearningPathDiffResponse)
def get_learning_path_diff(
    user_id: str,
    path_id: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return path_diff_engine.get_path_diff(db=db, user_id=user_id, path_id=path_id)
