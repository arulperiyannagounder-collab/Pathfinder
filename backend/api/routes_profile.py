from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.core.database import get_db
from backend.models.models import User, LearnerProfile, UserSkill, Skill, Role
from backend.schemas.schemas import ProfileIntakeRequest, ProfileIntakeResponse, LearnerSkillTwin, SkillProficiency
from backend.engines.profiling_engine import profiling_engine

router = APIRouter(prefix="/api/profile", tags=["Learner Profile"])

@router.post("/intake", response_model=ProfileIntakeResponse)
def intake_profile(req: ProfileIntakeRequest, db: Session = Depends(get_db)):
    return profiling_engine.process_intake(
        db=db,
        raw_text=req.raw_text or req.background_text,
        user_id=req.user_id,
        full_name=req.full_name or "Learner",
        target_role_id=req.target_role_id,
        weekly_study_hours=req.weekly_study_hours,
        target_deadline_months=req.target_deadline_months,
        preferred_learning_style=req.preferred_learning_style,
        current_skills=req.current_skills
    )

@router.get("/{user_id}", response_model=ProfileIntakeResponse)
def get_user_profile(user_id: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
    target_role_id = profile.target_role_id if profile and profile.target_role_id else "role_cv_engineer"
    role = db.query(Role).filter(Role.id == target_role_id).first()

    all_skills = db.query(Skill).all()
    skill_map = {s.id: s for s in all_skills}

    user_skills = db.query(UserSkill).filter(UserSkill.user_id == user_id).all()
    skill_profs = []
    for us in user_skills:
        s_meta = skill_map.get(us.skill_id)
        skill_profs.append(SkillProficiency(
            skill_id=us.skill_id,
            skill_name=s_meta.name if s_meta else us.skill_id,
            category=s_meta.category if s_meta else "General",
            proficiency=us.proficiency,
            confidence_score=us.confidence_score,
            verified=us.verified
        ))

    skill_twin = LearnerSkillTwin(user_id=user_id, skills=skill_profs)

    return ProfileIntakeResponse(
        user_id=user.id,
        full_name=user.full_name,
        extracted_background=profile.background_text if profile else "Learner Profile",
        target_role_id=target_role_id,
        target_role_name=role.name if role else "Target Role",
        weekly_study_hours=profile.weekly_study_hours if profile else 10.0,
        target_deadline_months=profile.target_deadline_months if profile else 6,
        preferred_learning_style=profile.preferred_learning_style if profile else "hands_on",
        skill_twin=skill_twin,
        clarification_needed=False,
        follow_up_questions=[]
    )
