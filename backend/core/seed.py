import os
import json
from pathlib import Path
from sqlalchemy.orm import Session
from backend.core.database import Base, engine, SessionLocal
from backend.models.models import (
    Skill,
    Role,
    RoleSkill,
    Resource,
    ResourceType,
    User,
    LearnerProfile,
    UserSkill,
    LearningPath,
    Milestone,
    MilestoneStatus,
    MilestoneResource
)

DATA_DIR = Path(__file__).parent.parent.parent / "data"

def seed_skills(db: Session):
    skills_file = DATA_DIR / "skills.json"
    if not skills_file.exists():
        print(f"[SEED] Warning: {skills_file} not found.")
        return

    with open(skills_file, "r", encoding="utf-8") as f:
        skills_data = json.load(f)

    for item in skills_data:
        existing = db.query(Skill).filter(Skill.id == item["id"]).first()
        if not existing:
            skill = Skill(
                id=item["id"],
                name=item["name"],
                category=item["category"],
                description=item.get("description", ""),
                prerequisites=item.get("prerequisites", []),
                complexity_level=item.get("complexity_level", "Intermediate")
            )
            db.add(skill)
    db.commit()
    print(f"[SEED] Seeded {len(skills_data)} skills.")

def seed_roles(db: Session):
    roles_file = DATA_DIR / "roles.json"
    if not roles_file.exists():
        print(f"[SEED] Warning: {roles_file} not found.")
        return

    with open(roles_file, "r", encoding="utf-8") as f:
        roles_data = json.load(f)

    for r_item in roles_data:
        role = db.query(Role).filter(Role.id == r_item["id"]).first()
        if not role:
            role = Role(
                id=r_item["id"],
                name=r_item["name"],
                category=r_item["category"],
                description=r_item.get("description", ""),
                icon_name=r_item.get("icon_name", "Briefcase")
            )
            db.add(role)
            db.flush()

        for req in r_item.get("requirements", []):
            existing_rs = db.query(RoleSkill).filter(
                RoleSkill.role_id == role.id,
                RoleSkill.skill_id == req["skill_id"]
            ).first()
            if not existing_rs:
                rs = RoleSkill(
                    role_id=role.id,
                    skill_id=req["skill_id"],
                    required_proficiency=req.get("required_proficiency", 75.0),
                    min_proficiency=req.get("min_proficiency", 50.0),
                    importance_weight=req.get("importance_weight", 1.0)
                )
                db.add(rs)
    db.commit()
    print(f"[SEED] Seeded {len(roles_data)} roles with requirements.")

def seed_resources(db: Session):
    resources_file = DATA_DIR / "resources.json"
    if not resources_file.exists():
        print(f"[SEED] Warning: {resources_file} not found.")
        return

    with open(resources_file, "r", encoding="utf-8") as f:
        resources_data = json.load(f)

    for item in resources_data:
        existing = db.query(Resource).filter(Resource.id == item["id"]).first()
        if not existing:
            resource = Resource(
                id=item["id"],
                title=item["title"],
                type=ResourceType(item["type"]),
                description=item["description"],
                skills=item.get("skills", []),
                difficulty=item.get("difficulty", "Beginner"),
                estimated_hours=item.get("estimated_hours", 10.0),
                format=item.get("format", "video"),
                prerequisites=item.get("prerequisites", []),
                cost=item.get("cost", "free"),
                quality_score=item.get("quality_score", 0.85),
                url=item.get("url"),
                tags=item.get("tags", [])
            )
            db.add(resource)
    db.commit()
    print(f"[SEED] Seeded {len(resources_data)} resources.")

def seed_default_demo_user(db: Session):
    """Creates the primary demo learner: Second-year student targeting CV Engineer."""
    user_id = "user_demo_001"
    existing_user = db.query(User).filter(User.id == user_id).first()
    if existing_user:
        return

    user = User(
        id=user_id,
        email="alex.chen@university.edu",
        full_name="Alex Chen"
    )
    db.add(user)
    db.flush()

    profile = LearnerProfile(
        id="prof_demo_001",
        user_id=user_id,
        background_text="Second-year CS student with strong foundations in basic Python and intro ML.",
        current_education_or_role="2nd Year Computer Science Student",
        target_role_id="role_cv_engineer",
        weekly_study_hours=10.0,
        target_deadline_months=6,
        preferred_learning_style="hands_on",
        preferred_resource_types=["course", "project", "assessment"],
        constraints={"target_months": 6, "weekly_hours": 10.0}
    )
    db.add(profile)

    # Initial skill twin: Python 78%, NumPy 55%, ML 42%, Deep Learning 25%, PyTorch 0%, OpenCV 0%, Applied Projects 35%
    initial_skills = [
        {"skill_id": "skill_python", "proficiency": 78.0, "confidence": 75.0, "verified": True},
        {"skill_id": "skill_numpy", "proficiency": 55.0, "confidence": 50.0, "verified": False},
        {"skill_id": "skill_ml_foundations", "proficiency": 42.0, "confidence": 40.0, "verified": False},
        {"skill_id": "skill_deep_learning", "proficiency": 25.0, "confidence": 20.0, "verified": False},
        {"skill_id": "skill_pytorch", "proficiency": 0.0, "confidence": 0.0, "verified": False},
        {"skill_id": "skill_opencv", "proficiency": 0.0, "confidence": 0.0, "verified": False},
        {"skill_id": "skill_computer_vision", "proficiency": 0.0, "confidence": 0.0, "verified": False},
        {"skill_id": "skill_object_detection", "proficiency": 0.0, "confidence": 0.0, "verified": False},
        {"skill_id": "skill_mlops_deployment", "proficiency": 0.0, "confidence": 0.0, "verified": False},
        {"skill_id": "skill_applied_projects", "proficiency": 35.0, "confidence": 30.0, "verified": False},
    ]

    for s in initial_skills:
        us = UserSkill(
            user_id=user_id,
            skill_id=s["skill_id"],
            proficiency=s["proficiency"],
            confidence_score=s["confidence"],
            verified=s["verified"]
        )
        db.add(us)

    db.commit()
    print("[SEED] Seeded default demo user (Alex Chen -> CV Engineer).")

def init_db():
    print("[SEED] Initializing database schema...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_skills(db)
        seed_roles(db)
        seed_resources(db)
        seed_default_demo_user(db)
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
