import uuid
import networkx as nx
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from backend.models.models import (
    Role,
    RoleSkill,
    UserSkill,
    Skill,
    LearningPath,
    Milestone,
    MilestoneStatus,
    LearnerProfile,
    MilestoneResource
)
from backend.schemas.schemas import (
    MilestoneNode,
    GraphEdge,
    LearningPathGraph,
    VerificationCriterion
)
from backend.engines.recommendation_engine import recommendation_engine
from backend.engines.explainability_engine import explainability_engine

class PathGenerator:
    """
    Constructs a prerequisite-aware Directed Acyclic Graph (DAG) for the learner's journey.
    Topologically orders milestones, supports parallel branching, sets locked/unlocked states,
    and assigns concrete verification evidence criteria.
    """
    @staticmethod
    def generate_path(db: Session, user_id: str, target_role_id: str) -> LearningPathGraph:
        role = db.query(Role).filter(Role.id == target_role_id).first()
        if not role:
            role = db.query(Role).filter(Role.id == "role_cv_engineer").first()
            target_role_id = role.id if role else "role_cv_engineer"

        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user_id).first()
        weekly_hours = profile.weekly_study_hours if profile else 10.0

        user_skills = db.query(UserSkill).filter(UserSkill.user_id == user_id).all()
        user_skills_map = {us.skill_id: us.proficiency for us in user_skills}

        # Clear existing active path for this role to regenerate
        existing_path = db.query(LearningPath).filter(
            LearningPath.user_id == user_id,
            LearningPath.target_role_id == target_role_id,
            LearningPath.is_active == True
        ).first()

        if existing_path:
            path_id = existing_path.id
            db.query(Milestone).filter(Milestone.path_id == path_id).delete()
        else:
            path_id = f"path_{uuid.uuid4().hex[:8]}"
            existing_path = LearningPath(
                id=path_id,
                user_id=user_id,
                target_role_id=target_role_id,
                title=f"{role.name} Career Pathway",
                weekly_hours=weekly_hours,
                is_active=True
            )
            db.add(existing_path)
            db.flush()

        # Build Milestone Blueprint based on target role
        milestone_defs = PathGenerator._get_role_blueprint(target_role_id)

        # Build DAG in NetworkX for topological analysis and cycle verification
        G = nx.DiGraph()
        for m in milestone_defs:
            G.add_node(m["node_id"], **m)
            for prereq in m["prerequisites"]:
                G.add_edge(prereq, m["node_id"])

        # Topological sorting
        topo_order = list(nx.topological_sort(G)) if nx.is_directed_acyclic_graph(G) else [m["node_id"] for m in milestone_defs]

        # Determine node statuses
        completed_skills = {s_id for s_id, prof in user_skills_map.items() if prof >= 70.0}
        
        milestone_nodes: List[MilestoneNode] = []
        node_status_map: Dict[str, str] = {}
        total_hours = 0.0

        for order_idx, node_id in enumerate(topo_order):
            m_def = next(m for m in milestone_defs if m["node_id"] == node_id)
            target_skills = m_def["skills"]
            prereqs = m_def["prerequisites"]
            hours = m_def["estimated_hours"]
            total_hours += hours

            # Determine if node is COMPLETED, AVAILABLE, or LOCKED
            all_target_skills_satisfied = all(user_skills_map.get(s, 0.0) >= 70.0 for s in target_skills)
            all_prereqs_cleared = all(node_status_map.get(p) in ["COMPLETED", "AVAILABLE_READY"] or any(user_skills_map.get(ps, 0.0) >= 60.0 for ps in PathGenerator._get_skills_for_node(milestone_defs, p)) for p in prereqs)

            if all_target_skills_satisfied and not m_def.get("is_capstone", False):
                status = MilestoneStatus.COMPLETED
                node_status_map[node_id] = "COMPLETED"
            elif all_prereqs_cleared:
                # If first unlocked node, make it IN_PROGRESS, else AVAILABLE
                status = MilestoneStatus.IN_PROGRESS if order_idx == 0 or not any(v == MilestoneStatus.IN_PROGRESS for v in node_status_map.values()) else MilestoneStatus.AVAILABLE
                node_status_map[node_id] = "AVAILABLE_READY"
            else:
                status = MilestoneStatus.LOCKED
                node_status_map[node_id] = "LOCKED"

            # Get structured recommendation rationale
            why_reason = explainability_engine.generate_milestone_rationale(
                milestone_title=m_def["title"],
                target_skills=target_skills,
                user_skill_levels=user_skills_map,
                prerequisites=prereqs,
                next_milestones=m_def.get("unlocks", [])
            )

            # Retrieve recommended resources
            rec_resources = recommendation_engine.recommend_for_milestone(
                db=db,
                user_id=user_id,
                target_skills=target_skills,
                top_k=2
            )

            # Verification criteria
            criteria = [
                VerificationCriterion(
                    type=c["type"],
                    title=c["title"],
                    target_score=c.get("target_score", 75.0),
                    description=c.get("description", ""),
                    completed=(status == MilestoneStatus.COMPLETED)
                )
                for c in m_def.get("verification", [])
            ]

            # Save Milestone to DB
            db_milestone = Milestone(
                id=f"m_{uuid.uuid4().hex[:8]}",
                path_id=path_id,
                node_id=node_id,
                title=m_def["title"],
                description=m_def["description"],
                type=m_def["type"],
                skills=target_skills,
                difficulty=m_def["difficulty"],
                estimated_hours=hours,
                status=status,
                order_index=order_idx,
                prerequisites=prereqs,
                verification_criteria=[c.dict() for c in criteria],
                reason=why_reason.dict()
            )
            db.add(db_milestone)
            db.flush()

            # Save resource associations
            for r_item in rec_resources:
                mr = MilestoneResource(
                    milestone_id=db_milestone.id,
                    resource_id=r_item.id,
                    recommendation_score=r_item.recommendation_score or 0.85,
                    match_reasons=r_item.scoring_breakdown.dict() if r_item.scoring_breakdown else {}
                )
                db.add(mr)

            node_schema = MilestoneNode(
                id=db_milestone.id,
                node_id=node_id,
                title=m_def["title"],
                description=m_def["description"],
                type=m_def["type"],
                skills=target_skills,
                difficulty=m_def["difficulty"],
                estimated_hours=hours,
                status=status.value,
                order_index=order_idx,
                prerequisites=prereqs,
                verification_criteria=criteria,
                recommended_resources=rec_resources,
                reason=why_reason,
                is_remediation=False,
                position=m_def.get("position", {"x": 200 * (order_idx % 3), "y": 120 * order_idx})
            )
            milestone_nodes.append(node_schema)

        # Build Graph Edges
        graph_edges: List[GraphEdge] = []
        for m in milestone_defs:
            for p in m["prerequisites"]:
                graph_edges.append(GraphEdge(
                    id=f"e_{p}_{m['node_id']}",
                    source=p,
                    target=m["node_id"],
                    animated=(node_status_map.get(p) == "COMPLETED"),
                    style_type="default"
                ))

        estimated_weeks = round(total_hours / max(1.0, weekly_hours), 1)
        existing_path.total_estimated_hours = total_hours
        existing_path.estimated_weeks = estimated_weeks
        db.commit()

        return LearningPathGraph(
            path_id=path_id,
            user_id=user_id,
            target_role_id=target_role_id,
            target_role_name=role.name,
            title=f"{role.name} Mastery Roadmap",
            total_estimated_hours=total_hours,
            weekly_hours=weekly_hours,
            estimated_weeks=estimated_weeks,
            readiness_score_initial=0.0,
            readiness_score_current=0.0,
            nodes=milestone_nodes,
            edges=graph_edges
        )

    @staticmethod
    def _get_skills_for_node(milestone_defs: List[Dict[str, Any]], node_id: str) -> List[str]:
        for m in milestone_defs:
            if m["node_id"] == node_id:
                return m.get("skills", [])
        return []

    @staticmethod
    def _get_role_blueprint(role_id: str) -> List[Dict[str, Any]]:
        """Returns structured milestone blueprints with parallel branch layouts."""
        if role_id == "role_cv_engineer":
            return [
                {
                    "node_id": "m_python_core",
                    "title": "Python & Algorithmic Foundations",
                    "description": "Master data structures, memory model, OOP, and unit testing in Python.",
                    "type": "foundation",
                    "skills": ["skill_python"],
                    "difficulty": "Beginner",
                    "estimated_hours": 12.0,
                    "prerequisites": [],
                    "unlocks": ["m_numpy_vectorization", "m_math_ml"],
                    "position": {"x": 250, "y": 50},
                    "verification": [
                        {"type": "quiz", "title": "Python Core Diagnostics", "target_score": 80.0},
                        {"type": "coding", "title": "Data Structures & Algorithmic Suite", "target_score": 75.0}
                    ]
                },
                {
                    "node_id": "m_numpy_vectorization",
                    "title": "NumPy & Vectorized Computing",
                    "description": "Array slicing, strides, broadcasting math, and loop elimination.",
                    "type": "core_skill",
                    "skills": ["skill_numpy"],
                    "difficulty": "Beginner",
                    "estimated_hours": 8.0,
                    "prerequisites": ["m_python_core"],
                    "unlocks": ["m_ml_foundations", "m_opencv_processing"],
                    "position": {"x": 100, "y": 180},
                    "verification": [
                        {"type": "coding", "title": "100 NumPy Matrix Exercises", "target_score": 80.0}
                    ]
                },
                {
                    "node_id": "m_math_ml",
                    "title": "Linear Algebra & Multivariable Calculus",
                    "description": "Eigenvectors, SVD, Jacobians, and gradient descent optimization math.",
                    "type": "foundation",
                    "skills": ["skill_linear_algebra", "skill_calculus"],
                    "difficulty": "Intermediate",
                    "estimated_hours": 16.0,
                    "prerequisites": ["m_python_core"],
                    "unlocks": ["m_dl_foundations"],
                    "position": {"x": 400, "y": 180},
                    "verification": [
                        {"type": "quiz", "title": "Matrix Calculus & Optimization Exam", "target_score": 75.0}
                    ]
                },
                {
                    "node_id": "m_ml_foundations",
                    "title": "Machine Learning Foundations",
                    "description": "Supervised learning algorithms, regression, decision trees, and validation metrics.",
                    "type": "core_skill",
                    "skills": ["skill_ml_foundations"],
                    "difficulty": "Intermediate",
                    "estimated_hours": 18.0,
                    "prerequisites": ["m_numpy_vectorization"],
                    "unlocks": ["m_dl_foundations"],
                    "position": {"x": 100, "y": 320},
                    "verification": [
                        {"type": "project", "title": "ML Pipeline & Benchmark from Scratch"}
                    ]
                },
                {
                    "node_id": "m_dl_foundations",
                    "title": "Deep Learning & Neural Architectures",
                    "description": "Multi-layer perceptrons, backpropagation dynamics, loss functions, and optimizers.",
                    "type": "core_skill",
                    "skills": ["skill_deep_learning"],
                    "difficulty": "Intermediate",
                    "estimated_hours": 16.0,
                    "prerequisites": ["m_numpy_vectorization", "m_math_ml"],
                    "unlocks": ["m_pytorch_architecture"],
                    "position": {"x": 250, "y": 450},
                    "verification": [
                        {"type": "project", "title": "Micrograd: Neural Net & Autograd from Scratch"}
                    ]
                },
                {
                    "node_id": "m_pytorch_architecture",
                    "title": "PyTorch & GPU Acceleration",
                    "description": "Custom nn.Modules, Datasets/DataLoaders, autograd, and GPU CUDA pipelines.",
                    "type": "core_skill",
                    "skills": ["skill_pytorch"],
                    "difficulty": "Intermediate",
                    "estimated_hours": 14.0,
                    "prerequisites": ["m_dl_foundations"],
                    "unlocks": ["m_cnn_vision"],
                    "position": {"x": 250, "y": 580},
                    "verification": [
                        {"type": "coding", "title": "PyTorch Modular Training Pipeline", "target_score": 80.0}
                    ]
                },
                {
                    "node_id": "m_opencv_processing",
                    "title": "OpenCV & Spatial Image Processing",
                    "description": "Filters, edge detection, perspective warping, and real-time video stream handling.",
                    "type": "core_skill",
                    "skills": ["skill_opencv"],
                    "difficulty": "Intermediate",
                    "estimated_hours": 10.0,
                    "prerequisites": ["m_numpy_vectorization"],
                    "unlocks": ["m_cnn_vision"],
                    "position": {"x": 50, "y": 580},
                    "verification": [
                        {"type": "project", "title": "Autonomous Lane Detection Pipeline"}
                    ]
                },
                {
                    "node_id": "m_cnn_vision",
                    "title": "Convolutional Neural Networks (CNNs)",
                    "description": "ResNet, transfer learning, feature extraction, receptive fields, and Grad-CAM.",
                    "type": "core_skill",
                    "skills": ["skill_computer_vision"],
                    "difficulty": "Advanced",
                    "estimated_hours": 20.0,
                    "prerequisites": ["m_pytorch_architecture", "m_opencv_processing"],
                    "unlocks": ["m_object_detection"],
                    "position": {"x": 250, "y": 710},
                    "verification": [
                        {"type": "project", "title": "Custom ResNet Classifier with Grad-CAM Visualization"}
                    ]
                },
                {
                    "node_id": "m_object_detection",
                    "title": "Object Detection & Segmentation",
                    "description": "YOLOv8, Faster R-CNN, Mask R-CNN, anchor boxes, IoU, and mAP evaluation.",
                    "type": "core_skill",
                    "skills": ["skill_object_detection"],
                    "difficulty": "Advanced",
                    "estimated_hours": 18.0,
                    "prerequisites": ["m_cnn_vision"],
                    "unlocks": ["m_mlops_serving"],
                    "position": {"x": 250, "y": 840},
                    "verification": [
                        {"type": "project", "title": "YOLOv8 Real-time Detection & Tracking Pipeline"}
                    ]
                },
                {
                    "node_id": "m_mlops_serving",
                    "title": "Production Deployment & FastAPI Serving",
                    "description": "ONNX quantization, Docker containerization, and async model serving API.",
                    "type": "core_skill",
                    "skills": ["skill_mlops_deployment", "skill_fastapi", "skill_docker"],
                    "difficulty": "Advanced",
                    "estimated_hours": 14.0,
                    "prerequisites": ["m_object_detection"],
                    "unlocks": ["m_capstone_cv"],
                    "position": {"x": 250, "y": 970},
                    "verification": [
                        {"type": "project", "title": "Containerized ONNX Vision Microservice"}
                    ]
                },
                {
                    "node_id": "m_capstone_cv",
                    "title": "Autonomous Vision Perception Capstone",
                    "description": "Full end-to-end portfolio project from training to deployed edge inference.",
                    "type": "capstone",
                    "skills": ["skill_applied_projects", "skill_computer_vision", "skill_object_detection"],
                    "difficulty": "Advanced",
                    "estimated_hours": 28.0,
                    "is_capstone": True,
                    "prerequisites": ["m_mlops_serving"],
                    "unlocks": [],
                    "position": {"x": 250, "y": 1100},
                    "verification": [
                        {"type": "project", "title": "Production Capstone System Submission & Video Demo"}
                    ]
                }
            ]

        # Default generic role blueprint fallback
        return [
            {
                "node_id": "m_foundations",
                "title": "Core Foundations",
                "description": "Core programming and computational fundamentals.",
                "type": "foundation",
                "skills": ["skill_python"],
                "difficulty": "Beginner",
                "estimated_hours": 12.0,
                "prerequisites": [],
                "unlocks": ["m_core_skills"],
                "position": {"x": 250, "y": 50},
                "verification": [{"type": "quiz", "title": "Core Foundations Quiz", "target_score": 80.0}]
            },
            {
                "node_id": "m_core_skills",
                "title": "Core Engineering Specialization",
                "description": "Deep dive into role competencies and algorithms.",
                "type": "core_skill",
                "skills": ["skill_ml_foundations"],
                "difficulty": "Intermediate",
                "estimated_hours": 20.0,
                "prerequisites": ["m_foundations"],
                "unlocks": ["m_capstone"],
                "position": {"x": 250, "y": 200},
                "verification": [{"type": "project", "title": "Specialization Project"}]
            },
            {
                "node_id": "m_capstone",
                "title": "Portfolio Capstone",
                "description": "Production portfolio project proving end-to-end readiness.",
                "type": "capstone",
                "skills": ["skill_applied_projects"],
                "difficulty": "Advanced",
                "estimated_hours": 25.0,
                "is_capstone": True,
                "prerequisites": ["m_core_skills"],
                "unlocks": [],
                "position": {"x": 250, "y": 350},
                "verification": [{"type": "project", "title": "Capstone Submission"}]
            }
        ]

path_generator = PathGenerator()
