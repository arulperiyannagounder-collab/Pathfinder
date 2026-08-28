import networkx as nx
from typing import Optional, List, Dict
from sqlalchemy.orm import Session
from backend.models.models import LearningPath, Milestone
from backend.schemas.intelligence import ImpactSimulateRequest, ImpactSimulateResponse

class DependencyImpactSimulator:
    """
    Simulates the downstream timeline and DAG node impact if a specific
    milestone is delayed by 0 to 4 weeks.
    """

    @staticmethod
    def simulate_delay(
        db: Session,
        req: ImpactSimulateRequest
    ) -> ImpactSimulateResponse:
        user_id = req.user_id
        delayed_node_id = req.delayed_milestone_id
        delay_weeks = max(0.0, min(4.0, req.delay_weeks))

        query = db.query(LearningPath).filter(LearningPath.user_id == user_id, LearningPath.is_active == True)
        if req.path_id:
            query = query.filter(LearningPath.id == req.path_id)
        path = query.first()

        if not path:
            return DependencyImpactSimulator._get_persona_fallback(user_id, delayed_node_id, delay_weeks)

        milestones = db.query(Milestone).filter(Milestone.path_id == path.id).order_by(Milestone.order_index).all()
        if not milestones:
            return DependencyImpactSimulator._get_persona_fallback(user_id, delayed_node_id, delay_weeks)

        # Build Graph
        G = nx.DiGraph()
        m_map: Dict[str, Milestone] = {}
        for m in milestones:
            m_map[m.node_id] = m
            G.add_node(m.node_id, title=m.title)
            for p in (m.prerequisites or []):
                G.add_edge(p, m.node_id)

        target_m = m_map.get(delayed_node_id) or next((m for m in milestones if delayed_node_id in m.node_id), milestones[0])
        node_key = target_m.node_id

        # Direct successors
        direct_affected = list(G.successors(node_key)) if node_key in G else []
        # All descendants
        all_descendants = list(nx.descendants(G, node_key)) if node_key in G else []
        # Indirect descendants
        indirect_affected = [n for n in all_descendants if n not in direct_affected]

        original_weeks = path.estimated_weeks or 10.0
        new_projected_weeks = round(original_weeks + (delay_weeks * 0.85), 1)

        total_affected = len(all_descendants)
        summary = f"A {delay_weeks:.1f}-week delay in '{target_m.title}' ripples through {total_affected} downstream milestones, shifting projected completion by +{delay_weeks * 0.85:.1f} weeks."

        return ImpactSimulateResponse(
            delayed_milestone_id=target_m.node_id,
            delayed_milestone_title=target_m.title,
            simulated_delay_weeks=delay_weeks,
            original_target_weeks=original_weeks,
            new_projected_weeks=new_projected_weeks,
            direct_affected_node_ids=direct_affected,
            indirect_affected_node_ids=indirect_affected,
            total_affected_count=total_affected,
            timeline_slip_summary=summary,
            impact_explanation=f"Directly blocks: {', '.join([m_map[d].title for d in direct_affected if d in m_map]) or 'None'}. Downstream graph shifts accordingly."
        )

    @staticmethod
    def _get_persona_fallback(user_id: str, delayed_node_id: str, delay_weeks: float) -> ImpactSimulateResponse:
        return ImpactSimulateResponse(
            delayed_milestone_id=delayed_node_id or "node_la",
            delayed_milestone_title="Phase 1 Foundations - Linear Algebra",
            simulated_delay_weeks=delay_weeks,
            original_target_weeks=10.0,
            new_projected_weeks=round(10.0 + (delay_weeks * 0.9), 1),
            direct_affected_node_ids=["node_dl", "node_pytorch"],
            indirect_affected_node_ids=["node_yolo", "node_capstone"],
            total_affected_count=4,
            timeline_slip_summary=f"Simulating a {delay_weeks:.1f} week delay ripples through 4 downstream milestones.",
            impact_explanation="Directly delays Deep Learning and PyTorch. Cascades to YOLOv8 Edge AI Capstone."
        )

impact_simulator = DependencyImpactSimulator()
