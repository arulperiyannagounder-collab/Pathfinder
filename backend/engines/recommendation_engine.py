from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from backend.core.config import settings
from backend.models.models import Resource, UserSkill, LearnerProfile
from backend.schemas.schemas import ResourceItem, ResourceRecommendationScore
from backend.engines.explainability_engine import explainability_engine
from backend.services.vector_service import vector_service

class RecommendationEngine:
    """
    Hybrid Deterministic & Semantic Learning Resource Recommendation Engine.
    Implements weighted scoring model:
      - Skill Match (35%)
      - Prerequisite Readiness (20%)
      - Time Compatibility (20%)
      - Difficulty Fit (15%)
      - Preference Fit (10%)
    """
    def __init__(self):
        self.w_skill = settings.WEIGHT_SKILL_MATCH
        self.w_prereq = settings.WEIGHT_PREREQ_READINESS
        self.w_time = settings.WEIGHT_TIME_COMPATIBILITY
        self.w_diff = settings.WEIGHT_DIFFICULTY_FIT
        self.w_pref = settings.WEIGHT_PREFERENCE_FIT

    def calculate_resource_score(
        self,
        resource: Resource,
        target_skills: List[str],
        user_skills_map: Dict[str, float],
        weekly_hours: float,
        preferred_style: str
    ) -> ResourceRecommendationScore:
        
        # 1. Skill Match Score (Overlap with target skills)
        res_skills = [s.lower() for s in (resource.skills or [])]
        target_skills_lower = [s.lower() for s in target_skills]
        overlap = set(res_skills).intersection(set(target_skills_lower))
        skill_match = len(overlap) / max(1, len(target_skills_lower)) if target_skills_lower else 0.5
        skill_match = min(1.0, max(0.2, skill_match * 1.2))

        # 2. Prerequisite Readiness Score
        res_prereqs = resource.prerequisites or []
        if not res_prereqs:
            prereq_readiness = 1.0
        else:
            readiness_sum = 0.0
            for p in res_prereqs:
                p_prof = user_skills_map.get(p.lower(), user_skills_map.get(p, 0.0))
                readiness_sum += min(1.0, p_prof / 60.0) # 60% proficiency satisfies prereq threshold
            prereq_readiness = readiness_sum / len(res_prereqs)

        # 3. Time Compatibility Score
        est_hours = resource.estimated_hours or 10.0
        # Ideal resource takes between 20% to 150% of a week's budget
        time_ratio = est_hours / max(1.0, weekly_hours)
        if 0.2 <= time_ratio <= 1.5:
            time_compat = 1.0
        elif time_ratio < 0.2:
            time_compat = 0.8
        else:
            time_compat = max(0.4, 1.0 - (time_ratio - 1.5) * 0.3)

        # 4. Difficulty Fit Score
        avg_target_prof = sum(user_skills_map.get(s.lower(), 0.0) for s in target_skills) / max(1, len(target_skills))
        diff_str = (resource.difficulty or "Beginner").lower()
        if avg_target_prof < 40:
            difficulty_fit = 1.0 if diff_str == "beginner" else (0.7 if diff_str == "intermediate" else 0.4)
        elif avg_target_prof < 70:
            difficulty_fit = 1.0 if diff_str == "intermediate" else (0.8 if diff_str == "beginner" else 0.7)
        else:
            difficulty_fit = 1.0 if diff_str == "advanced" else (0.8 if diff_str == "intermediate" else 0.5)

        # 5. Preference Fit Score
        res_format = (resource.format or "video").lower()
        res_type = resource.type.value if hasattr(resource.type, "value") else str(resource.type)
        
        if preferred_style == "hands_on" and (res_type == "project" or res_format == "interactive"):
            pref_fit = 1.0
        elif preferred_style == "visual" and res_format == "video":
            pref_fit = 1.0
        elif preferred_style == "reading" and (res_type == "reading" or res_format == "text"):
            pref_fit = 1.0
        else:
            pref_fit = 0.75

        # Weighted Overall Score
        overall = (
            self.w_skill * skill_match +
            self.w_prereq * prereq_readiness +
            self.w_time * time_compat +
            self.w_diff * difficulty_fit +
            self.w_pref * pref_fit
        ) * (resource.quality_score or 0.85)

        return ResourceRecommendationScore(
            skill_match_score=round(skill_match, 3),
            prereq_readiness_score=round(prereq_readiness, 3),
            time_compatibility_score=round(time_compat, 3),
            difficulty_fit_score=round(difficulty_fit, 3),
            preference_fit_score=round(pref_fit, 3),
            overall_score=round(min(1.0, overall), 3)
        )

    def recommend_for_milestone(
        self,
        db: Session,
        user_id: str,
        target_skills: List[str],
        top_k: int = 3
    ) -> List[ResourceItem]:
        
        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
        weekly_hours = profile.weekly_study_hours if profile else 10.0
        preferred_style = profile.preferred_learning_style if profile else "hands_on"

        user_skills = db.query(UserSkill).filter(UserSkill.user_id == user_id).all()
        user_skills_map = {us.skill_id.lower(): us.proficiency for us in user_skills}

        all_resources = db.query(Resource).all()
        scored_resources = []

        for r in all_resources:
            score_breakdown = self.calculate_resource_score(
                resource=r,
                target_skills=target_skills,
                user_skills_map=user_skills_map,
                weekly_hours=weekly_hours,
                preferred_style=preferred_style
            )
            
            why = explainability_engine.generate_resource_rationale(
                resource_title=r.title,
                scores=score_breakdown,
                skills=r.skills or [],
                format_type=r.format or "learning"
            )

            res_item = ResourceItem(
                id=r.id,
                title=r.title,
                type=r.type.value if hasattr(r.type, "value") else str(r.type),
                description=r.description,
                skills=r.skills or [],
                difficulty=r.difficulty or "Beginner",
                estimated_hours=r.estimated_hours or 10.0,
                format=r.format or "video",
                prerequisites=r.prerequisites or [],
                cost=r.cost or "free",
                quality_score=r.quality_score or 0.85,
                url=r.url,
                tags=r.tags or [],
                recommendation_score=score_breakdown.overall_score,
                scoring_breakdown=score_breakdown,
                why_recommended=why
            )
            scored_resources.append(res_item)

        # Sort by overall score descending
        scored_resources.sort(key=lambda x: x.recommendation_score or 0.0, reverse=True)
        return scored_resources[:top_k]

    def recommend_for_skill(
        self,
        db: Session,
        user_id: str,
        skill_id: str,
        milestone_difficulty: str = "Intermediate",
        max_hours: float = 15.0,
        limit: int = 3
    ) -> List[ResourceItem]:
        return self.recommend_for_milestone(
            db=db,
            user_id=user_id,
            target_skills=[skill_id],
            top_k=limit
        )

recommendation_engine = RecommendationEngine()

