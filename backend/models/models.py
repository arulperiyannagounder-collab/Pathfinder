import enum
from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, Text, ForeignKey, Enum, DateTime, JSON
from sqlalchemy.orm import relationship
from backend.core.database import Base

class MilestoneStatus(str, enum.Enum):
    LOCKED = "LOCKED"
    AVAILABLE = "AVAILABLE"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"
    NEEDS_REVIEW = "NEEDS_REVIEW"

class ResourceType(str, enum.Enum):
    COURSE = "course"
    PROJECT = "project"
    READING = "reading"
    ASSESSMENT = "assessment"

class EvidenceType(str, enum.Enum):
    QUIZ = "quiz"
    CODING = "coding"
    PROJECT = "project"
    ASSESSMENT = "assessment"
    SELF_REPORT = "self_report"

class AdaptationEventType(str, enum.Enum):
    MILESTONE_COMPLETED = "MILESTONE_COMPLETED"
    ASSESSMENT_FAILED = "ASSESSMENT_FAILED"
    ASSESSMENT_PASSED = "ASSESSMENT_PASSED"
    STRUGGLING = "STRUGGLING"
    TOO_EASY = "TOO_EASY"
    TIME_CONSTRAINT_CHANGED = "TIME_CONSTRAINT_CHANGED"
    TARGET_CHANGED = "TARGET_CHANGED"


class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=True)
    full_name = Column(String, nullable=False)
    password_hash = Column(String, nullable=True, default="password123")
    theme_preference = Column(String, default="light") # "light" (Emerald Green & White) or "dark"
    role_title = Column(String, nullable=True)
    avatar_initials = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    profile = relationship("LearnerProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    skills = relationship("UserSkill", back_populates="user", cascade="all, delete-orphan")
    learning_paths = relationship("LearningPath", back_populates="user", cascade="all, delete-orphan")
    evidence_records = relationship("SkillEvidence", back_populates="user", cascade="all, delete-orphan")
    adaptation_events = relationship("AdaptationEvent", back_populates="user", cascade="all, delete-orphan")


class LearnerProfile(Base):
    __tablename__ = "learner_profiles"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), unique=True, nullable=False)
    background_text = Column(Text, nullable=True)
    current_education_or_role = Column(String, nullable=True)
    target_role_id = Column(String, ForeignKey("roles.id"), nullable=True)
    weekly_study_hours = Column(Float, default=10.0)
    target_deadline_months = Column(Integer, default=6)
    preferred_learning_style = Column(String, default="hands_on") # visual, hands_on, reading, mixed
    preferred_resource_types = Column(JSON, default=list) # ["course", "project"]
    constraints = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="profile")
    target_role = relationship("Role")


class Skill(Base):
    __tablename__ = "skills"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    category = Column(String, index=True, nullable=False) # foundations, ml, vision, engineering, math
    description = Column(Text, nullable=True)
    prerequisites = Column(JSON, default=list) # list of skill_ids
    complexity_level = Column(String, default="Intermediate") # Beginner, Intermediate, Advanced
    created_at = Column(DateTime, default=datetime.utcnow)


class UserSkill(Base):
    __tablename__ = "user_skills"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False, index=True)
    skill_id = Column(String, ForeignKey("skills.id"), nullable=False, index=True)
    proficiency = Column(Float, default=0.0) # 0.0 to 100.0
    confidence_score = Column(Float, default=0.0) # 0.0 to 100.0 based on evidence
    verified = Column(Boolean, default=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="skills")
    skill = relationship("Skill")


class Role(Base):
    __tablename__ = "roles"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    category = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    icon_name = Column(String, default="Briefcase")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    role_skills = relationship("RoleSkill", back_populates="role", cascade="all, delete-orphan")


class RoleSkill(Base):
    __tablename__ = "role_skills"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    role_id = Column(String, ForeignKey("roles.id"), nullable=False, index=True)
    skill_id = Column(String, ForeignKey("skills.id"), nullable=False, index=True)
    required_proficiency = Column(Float, default=70.0) # 0.0 to 100.0
    importance_weight = Column(Float, default=1.0) # 1.0 = critical, 0.7 = high, 0.4 = moderate
    min_proficiency = Column(Float, default=50.0)
    
    role = relationship("Role", back_populates="role_skills")
    skill = relationship("Skill")


class Resource(Base):
    __tablename__ = "resources"
    
    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False, index=True)
    type = Column(Enum(ResourceType), nullable=False, index=True)
    description = Column(Text, nullable=False)
    skills = Column(JSON, default=list) # ["PyTorch", "Deep Learning"]
    difficulty = Column(String, default="Beginner") # Beginner, Intermediate, Advanced
    estimated_hours = Column(Float, default=10.0)
    format = Column(String, default="video") # video, interactive, text, repository
    prerequisites = Column(JSON, default=list) # ["Python", "NumPy"]
    cost = Column(String, default="free") # free, paid, subscription
    quality_score = Column(Float, default=0.85) # 0.0 - 1.0
    url = Column(String, nullable=True)
    tags = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow)


class LearningPath(Base):
    __tablename__ = "learning_paths"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False, index=True)
    target_role_id = Column(String, ForeignKey("roles.id"), nullable=False)
    title = Column(String, nullable=False)
    total_estimated_hours = Column(Float, default=0.0)
    weekly_hours = Column(Float, default=10.0)
    estimated_weeks = Column(Float, default=0.0)
    readiness_score_initial = Column(Float, default=0.0)
    readiness_score_current = Column(Float, default=0.0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="learning_paths")
    target_role = relationship("Role")
    milestones = relationship("Milestone", back_populates="path", cascade="all, delete-orphan", order_by="Milestone.order_index")


class Milestone(Base):
    __tablename__ = "milestones"
    
    id = Column(String, primary_key=True, index=True)
    path_id = Column(String, ForeignKey("learning_paths.id"), nullable=False, index=True)
    node_id = Column(String, nullable=False, index=True) # Graph node identifier
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    type = Column(String, default="core_skill") # foundation, core_skill, hands_on_project, capstone, remediation
    skills = Column(JSON, default=list)
    difficulty = Column(String, default="Beginner")
    estimated_hours = Column(Float, default=10.0)
    status = Column(Enum(MilestoneStatus), default=MilestoneStatus.LOCKED)
    order_index = Column(Integer, default=0)
    prerequisites = Column(JSON, default=list) # list of prerequisite node_ids
    verification_criteria = Column(JSON, default=list) # [{type: "quiz", target_score: 75}, {type: "project", title: "..."}]
    reason = Column(JSON, default=dict) # Structured explainability rationale
    is_remediation = Column(Boolean, default=False)
    remediation_for_node = Column(String, nullable=True)
    
    path = relationship("LearningPath", back_populates="milestones")
    milestone_resources = relationship("MilestoneResource", back_populates="milestone", cascade="all, delete-orphan")


class MilestoneResource(Base):
    __tablename__ = "milestone_resources"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    milestone_id = Column(String, ForeignKey("milestones.id"), nullable=False, index=True)
    resource_id = Column(String, ForeignKey("resources.id"), nullable=False)
    recommendation_score = Column(Float, default=0.0)
    match_reasons = Column(JSON, default=dict)
    
    milestone = relationship("Milestone", back_populates="milestone_resources")
    resource = relationship("Resource")


class SkillEvidence(Base):
    __tablename__ = "skill_evidence"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False, index=True)
    skill_id = Column(String, ForeignKey("skills.id"), nullable=False)
    milestone_id = Column(String, ForeignKey("milestones.id"), nullable=True)
    evidence_type = Column(Enum(EvidenceType), nullable=False)
    title = Column(String, nullable=False)
    score = Column(Float, nullable=True) # 0 - 100 for quizzes/assessments
    completed = Column(Boolean, default=True)
    evidence_payload = Column(JSON, default=dict) # repo url, answers, verification token
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="evidence_records")
    skill = relationship("Skill")


class AdaptationEvent(Base):
    __tablename__ = "adaptation_events"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False, index=True)
    path_id = Column(String, ForeignKey("learning_paths.id"), nullable=False)
    event_type = Column(Enum(AdaptationEventType), nullable=False)
    trigger_context = Column(JSON, default=dict) # e.g. {milestone_id: "m_pytorch", struggle_reason: "tensor shapes"}
    action_taken = Column(Text, nullable=False)
    remediation_details = Column(JSON, default=dict) # e.g. {inserted_nodes: ["m_numpy_arrays", "m_tensor_ops"]}
    time_delta_hours = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="adaptation_events")
