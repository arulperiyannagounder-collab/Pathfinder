from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from backend.core.database import get_db
from backend.models.models import LearnerProfile
from backend.schemas.schemas import GapAnalysisResponse
from backend.engines.skill_gap_engine import skill_gap_engine

router = APIRouter(prefix="/api/skills", tags=["Skills & Gap Analysis"])

@router.get("/gap-analysis/{user_id}", response_model=GapAnalysisResponse)
def get_gap_analysis(
    user_id: str,
    role_id: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    if not role_id:
        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
        role_id = profile.target_role_id if profile and profile.target_role_id else "role_cv_engineer"

    return skill_gap_engine.analyze_gaps(db=db, user_id=user_id, role_id=role_id)
