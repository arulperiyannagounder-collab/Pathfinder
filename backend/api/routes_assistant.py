from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.core.database import get_db
from backend.models.models import LearningPath, Milestone, LearnerProfile, UserSkill, Role
from backend.schemas.schemas import AssistantChatRequest, AssistantChatResponse
from backend.services.ai_service import ai_service
from backend.engines.skill_gap_engine import skill_gap_engine

router = APIRouter(prefix="/api/assistant", tags=["Grounded AI Assistant"])

@router.post("/chat", response_model=AssistantChatResponse)
def chat_with_assistant(req: AssistantChatRequest, db: Session = Depends(get_db)):
    user_id = req.user_id
    
    # Assemble grounded context from learner's active journey
    path = db.query(LearningPath).filter(LearningPath.user_id == user_id, LearningPath.is_active == True).first()
    profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
    role_id = path.target_role_id if path else (profile.target_role_id if profile else "role_cv_engineer")
    role = db.query(Role).filter(Role.id == role_id).first()

    gap_data = skill_gap_engine.analyze_gaps(db=db, user_id=user_id, role_id=role_id)
    
    current_milestone = "Core Foundations"
    if path:
        in_progress_m = db.query(Milestone).filter(
            Milestone.path_id == path.id,
            Milestone.status == "IN_PROGRESS"
        ).first()
        if in_progress_m:
            current_milestone = in_progress_m.title

    grounded_context = {
        "target_role_name": role.name if role else "Computer Vision Engineer",
        "readiness_score": gap_data.readiness.overall_readiness,
        "critical_gaps": [g.skill_name for g in gap_data.critical_gaps],
        "current_milestone": current_milestone,
        "weekly_hours": path.weekly_hours if path else 10.0,
        "estimated_weeks": path.estimated_weeks if path else 20.0
    }

    conv_hist = [{"role": m.role, "content": m.content} for m in (req.conversation_history or [])]
    reply = ai_service.generate_chat_response(
        user_message=req.message,
        grounded_context=grounded_context,
        conversation_history=conv_hist
    )

    suggested_actions = [
        {"label": "Run What-If Simulation", "action": "open_simulator"},
        {"label": "Inspect Current Milestone", "action": "open_milestone"},
        {"label": "View Prerequisite Tree", "action": "view_graph"}
    ]

    return AssistantChatResponse(
        reply=reply,
        grounded_context=grounded_context,
        suggested_actions=suggested_actions
    )
