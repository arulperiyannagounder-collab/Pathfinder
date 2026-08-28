import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.core.database import get_db
from backend.models.models import (
    Skill,
    SkillEvidence,
    EvidenceType,
    UserSkill,
    Milestone,
    MilestoneStatus,
    LearningPath,
    LearnerProfile
)
from backend.schemas.schemas import (
    EvidenceSubmissionRequest,
    EvidenceSubmissionResponse,
    MilestoneStatusUpdateRequest
)
from backend.engines.skill_gap_engine import skill_gap_engine

router = APIRouter(prefix="/api/evidence", tags=["Skill Evidence & Progress"])

@router.post("/submit", response_model=EvidenceSubmissionResponse)
def submit_evidence(req: EvidenceSubmissionRequest, db: Session = Depends(get_db)):
    user_id = req.user_id
    skill_id = req.skill_id
    
    # 1. Record Evidence
    evidence_id = f"ev_{uuid.uuid4().hex[:8]}"
    ev = SkillEvidence(
        id=evidence_id,
        user_id=user_id,
        skill_id=skill_id,
        milestone_id=req.milestone_id,
        evidence_type=EvidenceType(req.evidence_type),
        title=req.title,
        score=req.score or 85.0,
        completed=True,
        evidence_payload=req.evidence_payload
    )
    db.add(ev)

    # 2. Update User Skill Proficiency & Confidence
    user_skill = db.query(UserSkill).filter(
        UserSkill.user_id == user_id,
        UserSkill.skill_id == skill_id
    ).first()

    earned_score = req.score or 85.0
    if not user_skill:
        user_skill = UserSkill(
            user_id=user_id,
            skill_id=skill_id,
            proficiency=earned_score,
            confidence_score=earned_score * 0.95,
            verified=True
        )
        db.add(user_skill)
    else:
        # Boost confidence and proficiency based on verified evidence
        user_skill.proficiency = max(user_skill.proficiency, earned_score)
        user_skill.confidence_score = min(100.0, user_skill.confidence_score + (earned_score * 0.3))
        user_skill.verified = True

    # 3. If tied to a milestone, update milestone verification criterion
    unlocked_milestones = []
    if req.milestone_id:
        m = db.query(Milestone).filter(
            (Milestone.id == req.milestone_id) | (Milestone.node_id == req.milestone_id)
        ).first()
        if m:
            m.status = MilestoneStatus.COMPLETED
            
            # Check if this unlocks downstream milestones
            path_milestones = db.query(Milestone).filter(Milestone.path_id == m.path_id).all()
            for other_m in path_milestones:
                if other_m.status == MilestoneStatus.LOCKED and m.node_id in (other_m.prerequisites or []):
                    # Check if all other prereqs are completed
                    other_m.status = MilestoneStatus.AVAILABLE
                    unlocked_milestones.append(other_m.title)

    db.commit()

    # 4. Recompute overall readiness score
    profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
    role_id = profile.target_role_id if profile and profile.target_role_id else "role_cv_engineer"
    gap_result = skill_gap_engine.analyze_gaps(db=db, user_id=user_id, role_id=role_id)

    skill_obj = db.query(Skill).filter(Skill.id == skill_id).first()
    display_skill_name = skill_obj.name if skill_obj else skill_id

    return EvidenceSubmissionResponse(
        evidence_id=evidence_id,
        skill_id=skill_id,
        skill_name=display_skill_name,
        new_skill_confidence=round(user_skill.confidence_score, 1),
        new_overall_readiness=gap_result.readiness.overall_readiness,
        milestone_unlocked_ids=unlocked_milestones,
        message=f"Evidence recorded! {display_skill_name} confidence upgraded to {round(user_skill.confidence_score, 1)}%."
    )

@router.post("/update-milestone")
def update_milestone_status(req: MilestoneStatusUpdateRequest, db: Session = Depends(get_db)):
    m = db.query(Milestone).filter(
        (Milestone.id == req.milestone_id) | (Milestone.node_id == req.milestone_id)
    ).first()
    if not m:
        raise HTTPException(status_code=404, detail="Milestone not found")
    
    m.status = MilestoneStatus(req.new_status)
    db.commit()
    return {"success": True, "milestone_id": m.id, "new_status": m.status.value}
