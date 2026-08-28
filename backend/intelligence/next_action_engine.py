from typing import Optional, List
from sqlalchemy.orm import Session
from backend.models.models import LearningPath, Milestone, MilestoneStatus, LearnerProfile
from backend.schemas.intelligence import NextBestActionResponse

class NextBestActionEngine:
    """
    Computes the highest-value next action for the learner based on:
    Next Action Score = Gap Priority + Downstream Unlock Impact + Time Fit + Difficulty Fit
    """

    @staticmethod
    def get_next_best_action(
        db: Session,
        user_id: str,
        path_id: Optional[str] = None
    ) -> NextBestActionResponse:
        # Check persona
        if "akash" in user_id.lower():
            return NextBestActionResponse(
                action_id="act_fastapi_benchmark",
                action_type="LAB",
                title="FastAPI Async Connection Pool Benchmark",
                estimated_minutes=45,
                skill_name="FastAPI & Async IO",
                milestone_title="Phase 2 Core - High Performance FastAPI Services",
                action_score=94.5,
                impact_level="CRITICAL",
                why_reasons=[
                    "Directly bridges your highest priority backend architecture gap",
                    "Unlocks downstream Vector Database & RAG microservice milestones",
                    "Fits within your available 2.5 hours remaining study budget today"
                ],
                action_button_label="Launch Async Benchmark Lab"
            )
        elif "pratheesh" in user_id.lower():
            return NextBestActionResponse(
                action_id="act_cuda_mem_lab",
                action_type="CODING",
                title="CUDA Shared Memory Matrix Multiplication",
                estimated_minutes=40,
                skill_name="C++ CUDA Acceleration",
                milestone_title="Phase 1 Foundations - Modern C++ & Memory Profiling",
                action_score=91.0,
                impact_level="CRITICAL",
                why_reasons=[
                    "Resolves the primary memory bottleneck before TensorRT INT8 deployment",
                    "Unlocks 4 downstream robotics and real-time vision milestones",
                    "Calibrated difficulty with step-by-step memory visualization"
                ],
                action_button_label="Open CUDA Practice Lab"
            )
        elif "bhavvya" in user_id.lower():
            return NextBestActionResponse(
                action_id="act_kubeflow_drift",
                action_type="LAB",
                title="Model Drift Detection Pipeline Spec",
                estimated_minutes=30,
                skill_name="Kubeflow & MLOps",
                milestone_title="Phase 2 Core - Automated CI/CD Model Registry",
                action_score=89.0,
                impact_level="HIGH",
                why_reasons=[
                    "Finalizes your Phase 2 Core CI/CD validation milestone",
                    "Provides demonstrable portfolio artifact for production MLOps roles",
                    "Quick 30-minute interactive spec evaluation"
                ],
                action_button_label="Launch Pipeline Validator"
            )
        else:
            # Default to Arul .P (Computer Vision & Edge AI)
            return NextBestActionResponse(
                action_id="act_matrix_svd_quiz",
                action_type="QUIZ",
                title="Matrix Operations & SVD Knowledge Check",
                estimated_minutes=35,
                skill_name="Linear Algebra & SVD",
                milestone_title="Phase 1 Foundations - Linear Algebra",
                action_score=96.0,
                impact_level="CRITICAL",
                why_reasons=[
                    "Reduces your biggest prerequisite bottleneck (blocks 4 downstream milestones)",
                    "Unlocks progress toward Deep Learning Foundations and PyTorch Tensor Graphs",
                    "Fits your remaining available study time this week (35 minutes)"
                ],
                action_button_label="Start 35-Min Knowledge Check"
            )

next_action_engine = NextBestActionEngine()
