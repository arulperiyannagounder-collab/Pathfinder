import uuid
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from backend.models.models import User, LearnerProfile, UserSkill, Skill, Role
from backend.services.ai_service import ai_service
from backend.schemas.schemas import LearnerSkillTwin, SkillProficiency, ProfileIntakeResponse

class ProfilingEngine:
    """
    Constructs and manages the Learner Skill Twin.
    Converts unstructured conversational intake or structured inputs into quantitative skill proficiency values.
    """
    @staticmethod
    def parse_intake_text(raw_text: str) -> Dict[str, Any]:
        return ai_service.parse_profile_intake(raw_text)

    @staticmethod
    def process_intake(
        db: Session,
        raw_text: str = None,
        user_id: str = None,
        full_name: str = "Learner",
        target_role_id: str = None,
        weekly_study_hours: float = 10.0,
        target_deadline_months: int = 6,
        preferred_learning_style: str = "hands_on",
        current_skills: Dict[str, float] = None
    ) -> ProfileIntakeResponse:
        
        # 1. Parse text if provided
        parsed_data = {}
        if raw_text:
            parsed_data = ai_service.parse_profile_intake(raw_text)
            weekly_study_hours = parsed_data.get("weekly_study_hours", weekly_study_hours)
            target_deadline_months = parsed_data.get("target_deadline_months", target_deadline_months)
            preferred_learning_style = parsed_data.get("preferred_learning_style", preferred_learning_style)
            if not current_skills:
                current_skills = parsed_data.get("extracted_skills", {})

        # 2. Match Target Role
        if not target_role_id:
            role_query = parsed_data.get("target_role_query", "Computer Vision")
            matched_role = db.query(Role).filter(Role.name.ilike(f"%{role_query}%")).first()
            if not matched_role:
                matched_role = db.query(Role).filter(Role.id == "role_cv_engineer").first()
            target_role_id = matched_role.id if matched_role else "role_cv_engineer"

        role_obj = db.query(Role).filter(Role.id == target_role_id).first()
        target_role_name = role_obj.name if role_obj else "Target Role"

        # 3. Create or Get User
        if not user_id:
            user_id = f"user_{uuid.uuid4().hex[:8]}"
            user = User(id=user_id, full_name=full_name)
            db.add(user)
            db.flush()
        else:
            user = db.query(User).filter(User.id == user_id).first()
            if not user:
                user = User(id=user_id, full_name=full_name)
                db.add(user)
                db.flush()

        # 4. Save or Update LearnerProfile
        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
        if not profile:
            profile = LearnerProfile(
                id=f"prof_{uuid.uuid4().hex[:8]}",
                user_id=user_id,
                background_text=raw_text or "Learner Profile",
                current_education_or_role=full_name,
                target_role_id=target_role_id,
                weekly_study_hours=weekly_study_hours,
                target_deadline_months=target_deadline_months,
                preferred_learning_style=preferred_learning_style,
                preferred_resource_types=["course", "project", "assessment"]
            )
            db.add(profile)
        else:
            profile.background_text = raw_text or profile.background_text
            profile.target_role_id = target_role_id
            profile.weekly_study_hours = weekly_study_hours
            profile.target_deadline_months = target_deadline_months
            profile.preferred_learning_style = preferred_learning_style

        # 5. Populate User Skills (Skill Twin)
        all_skills = db.query(Skill).all()
        skill_name_map = {s.name.lower(): s for s in all_skills}
        skill_id_map = {s.id: s for s in all_skills}

        skill_proficiencies: List[SkillProficiency] = []

        if current_skills:
            for s_name, prof_val in current_skills.items():
                matched_skill = skill_name_map.get(s_name.lower()) or skill_id_map.get(s_name)
                if matched_skill:
                    u_skill = db.query(UserSkill).filter(
                        UserSkill.user_id == user_id,
                        UserSkill.skill_id == matched_skill.id
                    ).first()
                    
                    prof_clamped = max(0.0, min(100.0, float(prof_val)))
                    conf_score = prof_clamped * 0.85 # baseline confidence before verified evidence

                    if not u_skill:
                        u_skill = UserSkill(
                            user_id=user_id,
                            skill_id=matched_skill.id,
                            proficiency=prof_clamped,
                            confidence_score=conf_score,
                            verified=False
                        )
                        db.add(u_skill)
                    else:
                        u_skill.proficiency = prof_clamped
                        u_skill.confidence_score = conf_score

        db.commit()

        # Retrieve all user skills for skill twin
        user_skills_db = db.query(UserSkill).filter(UserSkill.user_id == user_id).all()
        for us in user_skills_db:
            s_meta = skill_id_map.get(us.skill_id)
            skill_proficiencies.append(SkillProficiency(
                skill_id=us.skill_id,
                skill_name=s_meta.name if s_meta else us.skill_id,
                category=s_meta.category if s_meta else "General",
                proficiency=us.proficiency,
                confidence_score=us.confidence_score,
                verified=us.verified
            ))

        skill_twin = LearnerSkillTwin(user_id=user_id, skills=skill_proficiencies)

        return ProfileIntakeResponse(
            user_id=user_id,
            full_name=user.full_name,
            extracted_background=raw_text or profile.background_text or "Profile analyzed",
            target_role_id=target_role_id,
            target_role_name=target_role_name,
            weekly_study_hours=weekly_study_hours,
            target_deadline_months=target_deadline_months,
            preferred_learning_style=preferred_learning_style,
            skill_twin=skill_twin,
            clarification_needed=False,
            follow_up_questions=[]
        )

profiling_engine = ProfilingEngine()
