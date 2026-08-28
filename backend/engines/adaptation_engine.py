import uuid
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from backend.models.models import (
    LearningPath,
    Milestone,
    MilestoneStatus,
    AdaptationEvent,
    AdaptationEventType,
    UserSkill,
    LearnerProfile,
    Role
)
from backend.schemas.schemas import (
    AdaptationResponse,
    MilestoneNode,
    LearningPathGraph,
    GraphEdge,
    WhatIfSimulateRequest,
    WhatIfSimulateResponse,
    ExplainabilityRationale,
    ResourceItem,
    VerificationCriterion
)
from backend.services.scheduling_service import scheduling_service
from backend.engines.recommendation_engine import recommendation_engine
from backend.engines.explainability_engine import explainability_engine

class AdaptationEngine:
    """
    Event-driven Adaptive Learning Engine.
    Handles 'I'm struggling' events, diagnoses weak prerequisite root causes,
    inserts targeted remediation mini-paths, and recalculates timeline feasibility.
    """
    @staticmethod
    def handle_struggle(
        db: Session,
        user_id: str,
        path_id: str,
        milestone_id: str,
        struggle_details: Optional[str] = None
    ) -> AdaptationResponse:
        
        path = db.query(LearningPath).filter(LearningPath.id == path_id).first()
        if not path:
            # Try to get active path
            path = db.query(LearningPath).filter(LearningPath.user_id == user_id, LearningPath.is_active == True).first()
            if not path:
                raise ValueError("Active learning path not found.")

        # Find target milestone
        milestone = db.query(Milestone).filter(
            Milestone.path_id == path.id,
            (Milestone.id == milestone_id) | (Milestone.node_id == milestone_id)
        ).first()

        if not milestone:
            milestone = db.query(Milestone).filter(Milestone.path_id == path.id).first()

        # Diagnose root weakness based on milestone
        node_id = milestone.node_id
        remediation_node_id = f"m_remed_{node_id}"

        # Check if already inserted
        existing_remed = db.query(Milestone).filter(
            Milestone.path_id == path.id,
            Milestone.node_id == remediation_node_id
        ).first()

        remed_hours = 6.0
        remed_title = f"Remediation: Foundations for {milestone.title}"
        remed_desc = f"Focused deep-dive into prerequisite concepts, tensor mechanics, and array operations to resolve friction in {milestone.title}."

        if "pytorch" in node_id.lower():
            remed_title = "Diagnostic Remediation: Tensor Slicing & NumPy Array Mechanics"
            remed_desc = "Targeted hands-on exercises mastering multidimensional indexing, memory stride layouts, broadcasting rules, and GPU tensor conversions before complex neural architectures."
            remed_skills = ["skill_numpy", "skill_python"]
        elif "vision" in node_id.lower() or "cnn" in node_id.lower():
            remed_title = "Diagnostic Remediation: Convolution Arithmetic & Feature Map Visualizer"
            remed_desc = "Step-by-step interactive breakdown of kernel sizes, strides, padding calculations, receptive fields, and channel dimensions."
            remed_skills = ["skill_deep_learning", "skill_numpy"]
        else:
            remed_skills = milestone.skills

        remed_rationale = ExplainabilityRationale(
            direct_skill_match=f"Remediation generated specifically because learner reported friction in {milestone.title}.",
            prerequisite_fit="Isolates the exact prerequisite building blocks required to succeed.",
            difficulty_fit="Gentle, incremental exercises with step-by-step visual intuition.",
            time_fit=f"Compact {remed_hours} hours recovery module.",
            next_dependency=f"Unblocks {milestone.title}.",
            summary_reason=f"Adaptive remediation inserted to rebuild prerequisite confidence before re-attempting {milestone.title}."
        )

        remediation_db_node = None
        if not existing_remed:
            remediation_db_node = Milestone(
                id=f"m_{uuid.uuid4().hex[:8]}",
                path_id=path.id,
                node_id=remediation_node_id,
                title=remed_title,
                description=remed_desc,
                type="remediation",
                skills=remed_skills,
                difficulty="Beginner",
                estimated_hours=remed_hours,
                status=MilestoneStatus.IN_PROGRESS,
                order_index=milestone.order_index,
                prerequisites=milestone.prerequisites,
                verification_criteria=[
                    {
                        "type": "coding",
                        "title": "Prerequisite Concept Validation Lab",
                        "target_score": 85.0,
                        "description": "Demonstrate mastery of array slicing, stride calculation, and shape transformations.",
                        "completed": False
                    }
                ],
                reason=remed_rationale.dict(),
                is_remediation=True,
                remediation_for_node=node_id
            )
            db.add(remediation_db_node)
            
            # Update target milestone prerequisites and status
            milestone.prerequisites = list(set(milestone.prerequisites + [remediation_node_id]))
            milestone.status = MilestoneStatus.NEEDS_REVIEW

            # Increment path hours
            path.total_estimated_hours += remed_hours
            path.estimated_weeks = round(path.total_estimated_hours / max(1.0, path.weekly_hours), 1)

            # Log Adaptation Event
            event = AdaptationEvent(
                id=f"event_{uuid.uuid4().hex[:8]}",
                user_id=user_id,
                path_id=path.id,
                event_type=AdaptationEventType.STRUGGLING,
                trigger_context={"milestone_id": node_id, "struggle_details": struggle_details},
                action_taken=f"Inserted diagnostic remediation node '{remed_title}' ({remed_hours}h) into active roadmap.",
                remediation_details={"inserted_node": remediation_node_id, "for_node": node_id},
                time_delta_hours=remed_hours
            )
            db.add(event)
            db.commit()

        # Re-fetch all milestones for updated graph
        all_db_milestones = db.query(Milestone).filter(Milestone.path_id == path.id).order_by(Milestone.order_index).all()
        nodes: List[MilestoneNode] = []
        edges: List[GraphEdge] = []

        for idx, m in enumerate(all_db_milestones):
            why = m.reason if isinstance(m.reason, dict) else {}
            node_why = ExplainabilityRationale(**why) if why else None

            # Positions
            x_pos = 250
            y_pos = 100 * idx
            if m.is_remediation:
                x_pos = 80
                y_pos = 100 * idx - 30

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
                position={"x": x_pos, "y": y_pos}
            )
            nodes.append(node_obj)

            for p in (m.prerequisites or []):
                edges.append(GraphEdge(
                    id=f"e_{p}_{m.node_id}",
                    source=p,
                    target=m.node_id,
                    animated=(m.status == MilestoneStatus.IN_PROGRESS),
                    style_type="remediation" if m.is_remediation else "default"
                ))

        role = db.query(Role).filter(Role.id == path.target_role_id).first()
        target_role_name = role.name if role else "Target Role"

        updated_graph = LearningPathGraph(
            path_id=path.id,
            user_id=user_id,
            target_role_id=path.target_role_id,
            target_role_name=target_role_name,
            title=path.title,
            total_estimated_hours=path.total_estimated_hours,
            weekly_hours=path.weekly_hours,
            estimated_weeks=path.estimated_weeks,
            readiness_score_initial=path.readiness_score_initial,
            readiness_score_current=path.readiness_score_current,
            nodes=nodes,
            edges=edges
        )

        return AdaptationResponse(
            path_id=path.id,
            event_id=f"evt_{uuid.uuid4().hex[:6]}",
            event_type="STRUGGLING",
            action_taken=f"Remediation mini-path '{remed_title}' successfully inserted.",
            remediation_nodes=[n for n in nodes if n.node_id == remediation_node_id],
            updated_graph=updated_graph,
            explanation=f"PathFinder diagnosed weak prerequisite tensor/array concepts for '{milestone.title}'. A high-yield {remed_hours}-hour remediation module has been added to build confidence.",
            time_delta_hours=remed_hours
        )

    @staticmethod
    def simulate_what_if(
        db: Session,
        request: WhatIfSimulateRequest
    ) -> WhatIfSimulateResponse:
        
        path = db.query(LearningPath).filter(LearningPath.id == request.path_id).first()
        if not path:
            path = db.query(LearningPath).filter(LearningPath.user_id == request.user_id, LearningPath.is_active == True).first()
            if not path:
                raise ValueError("Active learning path not found.")

        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == request.user_id).first()
        current_weekly_hours = path.weekly_hours
        new_weekly_hours = request.new_weekly_hours or current_weekly_hours
        target_deadline_months = request.new_target_deadline_months or (profile.target_deadline_months if profile else 6)

        milestones = db.query(Milestone).filter(Milestone.path_id == path.id).order_by(Milestone.order_index).all()
        m_dicts = [{"node_id": m.node_id, "title": m.title, "estimated_hours": m.estimated_hours, "status": m.status.value} for m in milestones]

        orig_timeline = scheduling_service.calculate_timeline(
            milestones=m_dicts,
            weekly_hours=current_weekly_hours,
            target_deadline_months=profile.target_deadline_months if profile else 6
        )

        new_timeline = scheduling_service.calculate_timeline(
            milestones=m_dicts,
            weekly_hours=new_weekly_hours,
            target_deadline_months=target_deadline_months
        )

        delta_weeks = round(new_timeline["estimated_weeks"] - orig_timeline["estimated_weeks"], 1)

        explanation = f"Adjusting study time to {new_weekly_hours} hrs/week changes estimated completion time from {orig_timeline['estimated_weeks']} weeks to {new_timeline['estimated_weeks']} weeks ({abs(delta_weeks)} weeks {'faster' if delta_weeks < 0 else 'longer'})."

        return WhatIfSimulateResponse(
            path_id=path.id,
            original_weekly_hours=current_weekly_hours,
            new_weekly_hours=new_weekly_hours,
            original_estimated_weeks=orig_timeline["estimated_weeks"],
            new_estimated_weeks=new_timeline["estimated_weeks"],
            feasibility_status=new_timeline["feasibility_status"],
            delta_weeks=delta_weeks,
            explanation=explanation,
            adjusted_timeline_milestones=new_timeline["milestone_schedule"]
        )

adaptation_engine = AdaptationEngine()
