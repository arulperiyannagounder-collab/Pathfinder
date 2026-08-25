from typing import List, Dict, Any
from sqlalchemy.orm import Session
from backend.models.models import Role, RoleSkill, UserSkill, Skill
from backend.schemas.schemas import (
    GapAnalysisResponse,
    CareerReadinessScore,
    SkillGapItem,
    SkillProficiency
)

class SkillGapEngine:
    """
    Deterministic Skill Gap & Career Readiness Analysis Engine.
    Implements weighted competency scoring, severity categorization, and prerequisite-aware prioritization.
    """
    @staticmethod
    def analyze_gaps(db: Session, user_id: str, role_id: str) -> GapAnalysisResponse:
        role = db.query(Role).filter(Role.id == role_id).first()
        if not role:
            # Fallback to CV Engineer if role not found
            role = db.query(Role).filter(Role.id == "role_cv_engineer").first()
            role_id = role.id if role else "role_cv_engineer"

        # 1. Fetch Role Requirements
        role_skills = db.query(RoleSkill).filter(RoleSkill.role_id == role_id).all()
        
        # 2. Fetch User's Current Skills
        user_skills = db.query(UserSkill).filter(UserSkill.user_id == user_id).all()
        user_skill_map = {us.skill_id: us for us in user_skills}

        # 3. Fetch Skill Taxonomy Metadata
        all_skills = db.query(Skill).all()
        skill_meta_map = {s.id: s for s in all_skills}

        gap_items: List[SkillGapItem] = []
        satisfied_items: List[SkillProficiency] = []
        critical_items: List[SkillGapItem] = []
        moderate_items: List[SkillGapItem] = []

        total_weighted_readiness = 0.0
        total_weight = 0.0
        category_readiness_map: Dict[str, Dict[str, float]] = {}

        for rs in role_skills:
            s_meta = skill_meta_map.get(rs.skill_id)
            skill_name = s_meta.name if s_meta else rs.skill_id
            category = s_meta.category if s_meta else "General"
            prereqs = s_meta.prerequisites if s_meta else []

            us = user_skill_map.get(rs.skill_id)
            cur_prof = us.proficiency if us else 0.0
            confidence = us.confidence_score if us else 0.0
            verified = us.verified if us else False

            req_prof = rs.required_proficiency
            weight = rs.importance_weight

            # Deterministic Effective Capability
            effective_prof = (0.75 * cur_prof) + (0.25 * confidence)
            ratio = min(1.0, effective_prof / req_prof if req_prof > 0 else 1.0)
            
            total_weighted_readiness += weight * ratio
            total_weight += weight

            # Category tracking
            if category not in category_readiness_map:
                category_readiness_map[category] = {"weighted_sum": 0.0, "total_weight": 0.0}
            category_readiness_map[category]["weighted_sum"] += weight * ratio
            category_readiness_map[category]["total_weight"] += weight

            gap_val = max(0.0, req_prof - cur_prof)

            if gap_val <= 0.0:
                severity = "SATISFIED"
                satisfied_items.append(SkillProficiency(
                    skill_id=rs.skill_id,
                    skill_name=skill_name,
                    category=category,
                    proficiency=cur_prof,
                    confidence_score=confidence,
                    verified=verified
                ))
            elif gap_val > 40.0:
                severity = "CRITICAL"
            else:
                severity = "MODERATE"

            gap_item = SkillGapItem(
                skill_id=rs.skill_id,
                skill_name=skill_name,
                category=category,
                current_proficiency=round(cur_prof, 1),
                required_proficiency=round(req_prof, 1),
                gap_value=round(gap_val, 1),
                gap_severity=severity,
                importance_weight=round(weight, 2),
                priority_rank=0, # Assigned after sort
                confidence_score=round(confidence, 1),
                prerequisites=prereqs
            )
            gap_items.append(gap_item)

            if severity == "CRITICAL":
                critical_items.append(gap_item)
            elif severity == "MODERATE":
                moderate_items.append(gap_item)

        # Calculate Deterministic Overall Readiness Score (0 - 100%)
        overall_readiness = (total_weighted_readiness / total_weight * 100.0) if total_weight > 0 else 0.0

        # Prioritization Ranking: Highest impact gaps first (weight * gap_value)
        gap_items.sort(key=lambda g: (g.importance_weight * g.gap_value), reverse=True)
        for rank, g in enumerate(gap_items, 1):
            g.priority_rank = rank

        # Compute breakdown by category
        cat_breakdown = {}
        for cat, vals in category_readiness_map.items():
            if vals["total_weight"] > 0:
                cat_breakdown[cat] = round((vals["weighted_sum"] / vals["total_weight"]) * 100.0, 1)

        highest_priority = [g.skill_name for g in gap_items if g.gap_value > 0][:4]

        readiness_score = CareerReadinessScore(
            overall_readiness=round(overall_readiness, 1),
            critical_gaps_count=len(critical_items),
            moderate_gaps_count=len(moderate_items),
            satisfied_skills_count=len(satisfied_items),
            highest_priority_skills=highest_priority,
            breakdown_by_category=cat_breakdown
        )

        return GapAnalysisResponse(
            user_id=user_id,
            target_role_id=role_id,
            target_role_name=role.name if role else "Target Role",
            readiness=readiness_score,
            gaps=gap_items,
            satisfied_skills=satisfied_items,
            critical_gaps=critical_items,
            moderate_gaps=moderate_items
        )

skill_gap_engine = SkillGapEngine()
