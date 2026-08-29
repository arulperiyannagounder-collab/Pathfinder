import sys
import os
import unittest
from fastapi.testclient import TestClient

# Ensure root workspace is on python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.main import app
from backend.core.database import SessionLocal
from backend.core.seed import init_db
from backend.models.models import (
    User,
    LearnerProfile,
    Role,
    Skill,
    Resource,
    LearningPath,
    Milestone,
    MilestoneStatus
)
from backend.engines.profiling_engine import profiling_engine
from backend.engines.skill_gap_engine import skill_gap_engine
from backend.engines.recommendation_engine import recommendation_engine
from backend.engines.explainability_engine import explainability_engine
from backend.engines.path_generator import path_generator
from backend.engines.adaptation_engine import adaptation_engine

client = TestClient(app)

class TestPathFinderBackend(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.db = SessionLocal()
        cls.test_user_id = "user_demo_001"

    @classmethod
    def tearDownClass(cls):
        cls.db.close()

    def test_01_database_seeding(self):
        """Verify that roles, skills, resources, and demo user are seeded."""
        roles_count = self.db.query(Role).count()
        skills_count = self.db.query(Skill).count()
        resources_count = self.db.query(Resource).count()
        users_count = self.db.query(User).count()

        self.assertGreaterEqual(roles_count, 8, "Expected at least 8 career roles.")
        self.assertGreaterEqual(skills_count, 20, "Expected at least 20 skills.")
        self.assertGreaterEqual(resources_count, 40, "Expected at least 40 learning resources.")
        self.assertGreaterEqual(users_count, 1, "Expected at least 1 demo user.")

    def test_02_profiling_engine(self):
        """Verify conversational natural language intake parsing."""
        raw_text = "I am a second-year student knowing basic Python and some numpy. I want to become a Computer Vision Engineer in 6 months with 10 hours/week."
        extracted = profiling_engine.parse_intake_text(raw_text)

        self.assertIn("target_role_query", extracted)
        self.assertEqual(extracted["weekly_study_hours"], 10)
        self.assertEqual(extracted["target_deadline_months"], 6)
        self.assertTrue(len(extracted["extracted_skills"]) >= 2)

    def test_03_skill_gap_engine_math(self):
        """Verify deterministic readiness formula & gap severity calculations."""
        gap_res = skill_gap_engine.analyze_gaps(
            db=self.db,
            user_id=self.test_user_id,
            role_id="role_cv_engineer"
        )

        readiness = gap_res.readiness.overall_readiness
        self.assertGreater(readiness, 0.0)
        self.assertLessEqual(readiness, 100.0)
        self.assertGreaterEqual(len(gap_res.critical_gaps), 1)

        # Check gap calculations
        for gap in gap_res.gaps:
            self.assertGreaterEqual(gap.gap_value, 0.0)
            self.assertIn(gap.gap_severity, ["CRITICAL", "MODERATE", "SATISFIED"])

    def test_04_recommendation_and_xai_engines(self):
        """Verify multi-factor recommendation scoring and explainability rationales."""
        rec_resources = recommendation_engine.recommend_for_skill(
            db=self.db,
            user_id=self.test_user_id,
            skill_id="skill_pytorch",
            milestone_difficulty="Intermediate",
            max_hours=15.0,
            limit=3
        )

        self.assertGreaterEqual(len(rec_resources), 1)
        top_res = rec_resources[0]
        self.assertIsNotNone(top_res.scoring_breakdown)
        self.assertGreater(top_res.recommendation_score, 0.3)

        why_reason = explainability_engine.generate_resource_rationale(
            resource_title=top_res.title,
            scores=top_res.scoring_breakdown,
            skills=top_res.skills,
            format_type=top_res.format
        )
        self.assertTrue(len(why_reason.summary_reason) > 10)
        self.assertIsNotNone(why_reason.direct_skill_match)

    def test_05_path_generator_dag(self):
        """Verify topological DAG generation and prerequisite dependencies."""
        graph = path_generator.generate_path(
            db=self.db,
            user_id=self.test_user_id,
            target_role_id="role_cv_engineer"
        )

        self.assertGreaterEqual(len(graph.nodes), 8)
        self.assertGreaterEqual(len(graph.edges), 7)
        self.assertEqual(graph.target_role_id, "role_cv_engineer")

        # Root node should be UNLOCKED (COMPLETED or AVAILABLE or IN_PROGRESS)
        root_node = next(n for n in graph.nodes if n.node_id == "m_python_core")
        self.assertIn(root_node.status, ["COMPLETED", "AVAILABLE", "IN_PROGRESS"])

    def test_06_adaptation_engine_struggle(self):
        """Verify that 'I'm struggling' inserts diagnostic remediation without breaking DAG."""
        active_path = self.db.query(LearningPath).filter(
            LearningPath.user_id == self.test_user_id,
            LearningPath.is_active == True
        ).first()

        adapt_resp = adaptation_engine.handle_struggle(
            db=self.db,
            user_id=self.test_user_id,
            path_id=active_path.id,
            milestone_id="m_pytorch_architecture",
            struggle_details="Confused by CUDA tensors and autograd mechanics."
        )

        self.assertEqual(adapt_resp.event_type, "STRUGGLING")
        self.assertGreater(len(adapt_resp.remediation_nodes), 0)
        self.assertGreater(adapt_resp.time_delta_hours, 0)

        # Check that remediation node is in updated graph
        remed_ids = [n.node_id for n in adapt_resp.updated_graph.nodes if n.is_remediation]
        self.assertIn("m_remed_m_pytorch_architecture", remed_ids)

    def test_07_rest_api_endpoints(self):
        """Verify all FastAPI REST endpoints return status 200 and expected schemas."""
        
        # 1. GET /api/roles
        r = client.get("/api/roles")
        self.assertEqual(r.status_code, 200)
        roles = r.json()
        self.assertGreaterEqual(len(roles), 8)

        # 2. GET /api/skills/gap-analysis/{user_id}
        r = client.get(f"/api/skills/gap-analysis/{self.test_user_id}?role_id=role_cv_engineer")
        self.assertEqual(r.status_code, 200)
        data = r.json()
        self.assertIn("readiness", data)
        self.assertIn("critical_gaps", data)

        # 3. GET /api/roadmap/{user_id}
        r = client.get(f"/api/roadmap/{self.test_user_id}")
        self.assertEqual(r.status_code, 200)
        roadmap_data = r.json()
        self.assertIn("nodes", roadmap_data)
        self.assertIn("edges", roadmap_data)

        # 4. POST /api/roadmap/simulate-what-if
        sim_payload = {
            "user_id": self.test_user_id,
            "path_id": roadmap_data["path_id"],
            "new_weekly_hours": 14,
            "new_target_deadline_months": 5
        }
        r = client.post("/api/roadmap/simulate-what-if", json=sim_payload)
        self.assertEqual(r.status_code, 200)
        sim_data = r.json()
        self.assertEqual(sim_data["new_weekly_hours"], 14)
        self.assertIn("feasibility_status", sim_data)

        # 5. POST /api/evidence/submit
        ev_payload = {
            "user_id": self.test_user_id,
            "skill_id": "skill_pytorch",
            "evidence_type": "coding",
            "title": "Custom ResNet Classifier Lab",
            "score": 92.0
        }
        r = client.post("/api/evidence/submit", json=ev_payload)
        self.assertEqual(r.status_code, 200)
        ev_data = r.json()
        self.assertEqual(ev_data["skill_id"], "skill_pytorch")
        self.assertGreaterEqual(ev_data["new_skill_confidence"], 25.0)

        # 6. POST /api/assistant/chat
        chat_payload = {
            "user_id": self.test_user_id,
            "message": "Why is PyTorch locked and what should I study this week?"
        }
        r = client.post("/api/assistant/chat", json=chat_payload)
        self.assertEqual(r.status_code, 200)
        chat_data = r.json()
        self.assertIn("reply", chat_data)
        self.assertGreater(len(chat_data["reply"]), 20)

        # 7. GET /api/auth/users (Student profiles)
        r = client.get("/api/auth/users")
        self.assertEqual(r.status_code, 200)
        users = r.json()
        self.assertGreaterEqual(len(users), 4)
        names = [u["full_name"] for u in users]
        self.assertIn("ARUL .P", names)
        self.assertIn("AKASH C", names)
        self.assertIn("PRATHEESH S", names)
        self.assertIn("Bhavvya yavanthika .V", names)

        # 8. POST /api/auth/login (Quick Login)
        r = client.post("/api/auth/login", json={"email": "arul@pathfinder.edu"})
        self.assertEqual(r.status_code, 200)
        login_data = r.json()
        self.assertEqual(login_data["full_name"], "ARUL .P")
        self.assertEqual(login_data["target_role_id"], "role_cv_engineer")

        # 9. POST /api/auth/theme
        r = client.post("/api/auth/theme", json={"user_id": "user_arul", "theme": "light"})
        self.assertEqual(r.status_code, 200)
        self.assertTrue(r.json()["success"])

    def test_08_get_role_by_id_endpoint(self):
        """Verify GET /api/roles/{role_id} returns specific role details and 404 for invalid role."""
        # 1. Valid role endpoint
        r = client.get("/api/roles/role_cv_engineer")
        self.assertEqual(r.status_code, 200)
        role_data = r.json()
        self.assertEqual(role_data["role_id"], "role_cv_engineer")
        self.assertEqual(role_data["role_name"], "Computer Vision Engineer")
        self.assertGreaterEqual(len(role_data["requirements"]), 1)

        # 2. Invalid role endpoint (404 Not Found)
        r_invalid = client.get("/api/roles/invalid_role_id_999")
        self.assertEqual(r_invalid.status_code, 404)
        self.assertEqual(r_invalid.json()["detail"], "Role not found")

if __name__ == "__main__":
    unittest.main()
