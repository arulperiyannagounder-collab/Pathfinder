import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.core.database import get_db
from backend.models.models import User, LearnerProfile, Role, UserSkill
from backend.schemas.schemas import (
    LoginRequest,
    RegisterRequest,
    AuthResponse,
    UserSummary,
    ThemePreferenceRequest
)
from backend.engines.skill_gap_engine import skill_gap_engine
from backend.engines.path_generator import path_generator

router = APIRouter(prefix="/api/auth", tags=["User Authentication & Team Profiles"])

@router.post("/login", response_model=AuthResponse)
def login(req: LoginRequest, db: Session = Depends(get_db)):
    email_clean = req.email.strip().lower()
    prefix = email_clean.split('@')[0].split('.')[0]
    user = db.query(User).filter(User.email.ilike(email_clean)).first()
    
    # If user not found, try matching by id, prefix or name substring
    if not user:
        user = db.query(User).filter(
            (User.id == req.email) |
            (User.id == f"user_{prefix}") |
            (User.full_name.ilike(f"%{prefix}%")) |
            (User.full_name.ilike(f"%{req.email}%"))
        ).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials. Please check your email or use Quick Login."
        )

    profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == user.id).first()
    role_id = profile.target_role_id if profile and profile.target_role_id else "role_cv_engineer"
    role = db.query(Role).filter(Role.id == role_id).first()
    role_name = role.name if role else "Computer Vision Engineer"

    token = f"jwt_user_{uuid.uuid4().hex[:12]}"

    return AuthResponse(
        user_id=user.id,
        email=user.email or f"{user.id}@pathfinder.edu",
        full_name=user.full_name,
        target_role_id=role_id,
        target_role_name=role_name,
        theme_preference=user.theme_preference or "light",
        token=token,
        message=f"Welcome back, {user.full_name}!"
    )

@router.post("/register", response_model=AuthResponse)
def register(req: RegisterRequest, db: Session = Depends(get_db)):
    email_clean = req.email.strip().lower()
    existing = db.query(User).filter(User.email.ilike(email_clean)).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists. Please log in."
        )

    user_id = f"user_{uuid.uuid4().hex[:8]}"
    initials = "".join([part[0].upper() for part in req.full_name.split() if part])[:2] or "ST"

    user = User(
        id=user_id,
        email=email_clean,
        full_name=req.full_name,
        password_hash=req.password or "password123",
        theme_preference="light",
        avatar_initials=initials
    )
    db.add(user)
    db.flush()

    target_role_id = req.target_role_id or "role_cv_engineer"
    role = db.query(Role).filter(Role.id == target_role_id).first()
    if not role:
        role = db.query(Role).first()
        target_role_id = role.id if role else "role_cv_engineer"

    profile = LearnerProfile(
        id=f"prof_{uuid.uuid4().hex[:8]}",
        user_id=user_id,
        background_text=f"New student profile registered for {req.full_name}.",
        current_education_or_role="Computer Science Student",
        target_role_id=target_role_id,
        weekly_study_hours=req.weekly_study_hours or 10.0,
        target_deadline_months=req.target_deadline_months or 6,
        preferred_learning_style="hands_on",
        preferred_resource_types=["course", "project", "assessment"]
    )
    db.add(profile)

    # Add foundational Python skill
    u_skill = UserSkill(
        user_id=user_id,
        skill_id="skill_python",
        proficiency=60.0,
        confidence_score=50.0,
        verified=False
    )
    db.add(u_skill)
    db.commit()

    # Generate initial roadmap
    path_generator.generate_path(db=db, user_id=user_id, target_role_id=target_role_id)

    token = f"jwt_user_{uuid.uuid4().hex[:12]}"

    return AuthResponse(
        user_id=user.id,
        email=user.email,
        full_name=user.full_name,
        target_role_id=target_role_id,
        target_role_name=role.name if role else "Computer Vision Engineer",
        theme_preference="light",
        token=token,
        message=f"Student account created successfully for {user.full_name}!"
    )

@router.get("/users", response_model=List[UserSummary])
def get_all_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    results: List[UserSummary] = []

    for u in users:
        profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == u.id).first()
        role_id = profile.target_role_id if profile and profile.target_role_id else "role_cv_engineer"
        role = db.query(Role).filter(Role.id == role_id).first()
        role_name = role.name if role else "Specialist"

        # Compute readiness
        try:
            gap_res = skill_gap_engine.analyze_gaps(db=db, user_id=u.id, role_id=role_id)
            readiness = gap_res.readiness.overall_readiness
        except Exception:
            readiness = 46.0

        results.append(UserSummary(
            id=u.id,
            email=u.email or f"{u.id}@pathfinder.edu",
            full_name=u.full_name,
            role_title=u.role_title or role_name,
            target_role_id=role_id,
            target_role_name=role_name,
            avatar_initials=u.avatar_initials or (u.full_name[:2].upper()),
            theme_preference=u.theme_preference or "light",
            career_readiness=readiness
        ))

    return results

@router.post("/theme")
def set_theme_preference(req: ThemePreferenceRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == req.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    theme_clean = req.theme.lower()
    if theme_clean not in ["light", "dark"]:
        theme_clean = "light"

    user.theme_preference = theme_clean
    db.commit()

    return {
        "success": True,
        "user_id": user.id,
        "theme_preference": user.theme_preference,
        "message": f"Theme preference updated to {user.theme_preference} mode."
    }
