from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from backend.core.database import get_db
from backend.models.models import LearningPath, Milestone, LearnerProfile, Role
from backend.schemas.schemas import (
    LearningPathGraph,
    MilestoneNode,
    GraphEdge,
    StruggleRequest,
    AdaptationResponse,
    WhatIfSimulateRequest,
    WhatIfSimulateResponse,
    ExplainabilityRationale,
    VerificationCriterion
)
from backend.engines.path_generator import path_generator
from backend.engines.adaptation_engine import adaptation_engine

router = APIRouter(prefix="/api/roadmap", tags=["Learning Roadmap"])

class GeneratePathRequest(BaseModel):
    user_id: str
    target_role_id: Optional[str] = "role_cv_engineer"

@router.post("/generate", response_model=LearningPathGraph)
def generate_roadmap(req: GeneratePathRequest, db: Session = Depends(get_db)):
    return path_generator.generate_path(db=db, user_id=req.user_id, target_role_id=req.target_role_id)

@router.get("/{user_id}", response_model=LearningPathGraph)
def get_user_roadmap(user_id: str, db: Session = Depends(get_db)):
    path = db.query(LearningPath).filter(LearningPath.user_id == user_id, LearningPath.is_active == True).first()
    if not path:
        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
        target_role_id = profile.target_role_id if profile and profile.target_role_id else "role_cv_engineer"
        return path_generator.generate_path(db=db, user_id=user_id, target_role_id=target_role_id)

    role = db.query(Role).filter(Role.id == path.target_role_id).first()
    milestones = db.query(Milestone).filter(Milestone.path_id == path.id).order_by(Milestone.order_index).all()

    nodes = []
    edges = []

    for idx, m in enumerate(milestones):
        why = m.reason if isinstance(m.reason, dict) else {}
        node_why = ExplainabilityRationale(**why) if why else None

        node_obj = MilestoneNode(
            id=m.id,
            node_id=m.node_id,
            title=m.title,
            description=m.description or "",
            type=m.type,
            skills=m.skills or [],
            difficulty=m.difficulty,
            estimated_hours=m.estimated_hours,
            status=m.status.value,
            order_index=m.order_index,
            prerequisites=m.prerequisites or [],
            verification_criteria=[
                VerificationCriterion(**c) for c in (m.verification_criteria or [])
            ],
            recommended_resources=[],
            reason=node_why,
            is_remediation=m.is_remediation,
            remediation_for_node=m.remediation_for_node,
            position={"x": 80 if m.is_remediation else 250, "y": 110 * idx}
        )
        nodes.append(node_obj)

        for p in (m.prerequisites or []):
            edges.append(GraphEdge(
                id=f"e_{p}_{m.node_id}",
                source=p,
                target=m.node_id,
                animated=(m.status.value == "IN_PROGRESS"),
                style_type="remediation" if m.is_remediation else "default"
            ))

    return LearningPathGraph(
        path_id=path.id,
        user_id=user_id,
        target_role_id=path.target_role_id,
        target_role_name=role.name if role else "Target Role",
        title=path.title,
        total_estimated_hours=path.total_estimated_hours,
        weekly_hours=path.weekly_hours,
        estimated_weeks=path.estimated_weeks,
        readiness_score_initial=path.readiness_score_initial,
        readiness_score_current=path.readiness_score_current,
        nodes=nodes,
        edges=edges
    )

@router.post("/struggle", response_model=AdaptationResponse)
def trigger_struggle(req: StruggleRequest, db: Session = Depends(get_db)):
    return adaptation_engine.handle_struggle(
        db=db,
        user_id=req.user_id,
        path_id=req.path_id,
        milestone_id=req.milestone_id,
        struggle_details=req.struggle_details
    )

@router.post("/simulate-what-if", response_model=WhatIfSimulateResponse)
def simulate_what_if(req: WhatIfSimulateRequest, db: Session = Depends(get_db)):
    return adaptation_engine.simulate_what_if(db=db, request=req)
