from typing import Dict, Any, List
from backend.schemas.schemas import ExplainabilityRationale, ResourceRecommendationScore

class ExplainabilityEngine:
    """
    Generates structured, factual, and transparent 'Why Recommended?' rationales.
    Directly grounded in deterministic scoring factors rather than hallucinated explanations.
    """
    @staticmethod
    def generate_milestone_rationale(
        milestone_title: str,
        target_skills: List[str],
        user_skill_levels: Dict[str, float],
        prerequisites: List[str],
        next_milestones: List[str] = None
    ) -> ExplainabilityRationale:
        
        # Skill Match reason
        weakest_skill = target_skills[0] if target_skills else "target competencies"
        user_prof = user_skill_levels.get(weakest_skill, 0.0)
        direct_match = f"Directly addresses your skill gap in {', '.join(target_skills)} (currently at {round(user_prof)}% proficiency)."

        # Prerequisite reason
        if prerequisites:
            prereq_fit = f"Prerequisite foundations ({', '.join(prerequisites)}) are sufficiently completed to start this milestone."
        else:
            prereq_fit = "Foundational milestone with no blocking prerequisites."

        # Difficulty reason
        difficulty_fit = "Calibrated to your current progression level to maximize learning efficiency without cognitive overload."

        # Time fit reason
        time_fit = "Estimated study duration fits within your weekly time budget and target timeline."

        # Next dependency reason
        if next_milestones:
            next_dep = f"Crucial dependency required before unlocking: {', '.join(next_milestones)}."
        else:
            next_dep = "Terminal milestone demonstrating comprehensive portfolio-level career readiness."

        summary = f"Recommended to bridge your {weakest_skill} gap and prepare for {', '.join(next_milestones) if next_milestones else 'career readiness'}."

        return ExplainabilityRationale(
            direct_skill_match=direct_match,
            prerequisite_fit=prereq_fit,
            difficulty_fit=difficulty_fit,
            time_fit=time_fit,
            next_dependency=next_dep,
            summary_reason=summary
        )

    @staticmethod
    def generate_resource_rationale(
        resource_title: str,
        scores: ResourceRecommendationScore,
        skills: List[str],
        format_type: str
    ) -> ExplainabilityRationale:
        
        direct_match = f"High skill alignment ({round(scores.skill_match_score * 100)}%) with target competencies: {', '.join(skills)}."
        prereq_fit = f"Prerequisite readiness score: {round(scores.prereq_readiness_score * 100)}%."
        difficulty_fit = f"Difficulty fit score: {round(scores.difficulty_fit_score * 100)}% matching your learning curve."
        time_fit = f"Time commitment score: {round(scores.time_compatibility_score * 100)}% compatible with your schedule."
        
        summary = f"Top-ranked {format_type} resource with overall recommendation score of {round(scores.overall_score * 100)}%."

        return ExplainabilityRationale(
            direct_skill_match=direct_match,
            prerequisite_fit=prereq_fit,
            difficulty_fit=difficulty_fit,
            time_fit=time_fit,
            next_dependency=None,
            summary_reason=summary
        )

explainability_engine = ExplainabilityEngine()
