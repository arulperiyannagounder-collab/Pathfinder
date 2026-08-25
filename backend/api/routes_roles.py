from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from backend.core.database import get_db
from backend.models.models import Role, RoleSkill, Skill
from backend.schemas.schemas import TargetSkillProfile, RoleRequirement

router = APIRouter(prefix="/api/roles", tags=["Roles"])

@router.get("", response_model=List[TargetSkillProfile])
def get_roles(db: Session = Depends(get_db)):
    roles = db.query(Role).all()
    results = []
    
    all_skills = db.query(Skill).all()
    skill_map = {s.id: s for s in all_skills}

    for r in roles:
        reqs = db.query(RoleSkill).filter(RoleSkill.role_id == r.id).all()
        role_reqs = []
        for rq in reqs:
            s_meta = skill_map.get(rq.skill_id)
            role_reqs.append(RoleRequirement(
                skill_id=rq.skill_id,
                skill_name=s_meta.name if s_meta else rq.skill_id,
                category=s_meta.category if s_meta else "General",
                required_proficiency=rq.required_proficiency,
                min_proficiency=rq.min_proficiency,
                importance_weight=rq.importance_weight
            ))
        
        results.append(TargetSkillProfile(
            role_id=r.id,
            role_name=r.name,
            category=r.category,
            description=r.description,
            requirements=role_reqs
        ))
    return results

@router.get("/{role_id}", response_model=TargetSkillProfile)
def get_role(role_id: str, db: Session = Depends(get_db)):
    r = db.query(Role).filter(Role.id == role_id).first()
    if not r:
        raise HTTPException(status_code=404, detail="Role not found")
    
    all_skills = db.query(Skill).all()
    skill_map = {s.id: s for s in all_skills}
    reqs = db.query(RoleSkill).filter(RoleSkill.role_id == r.id).all()
    role_reqs = []
    for rq in reqs:
        s_meta = skill_map.get(rq.skill_id)
        role_reqs.append(RoleRequirement(
            skill_id=rq.skill_id,
            skill_name=s_meta.name if s_meta else rq.skill_id,
            category=s_meta.category if s_meta else "General",
            required_proficiency=rq.required_proficiency,
            min_proficiency=rq.min_proficiency,
            importance_weight=rq.importance_weight
        ))

    return TargetSkillProfile(
        role_id=r.id,
        role_name=r.name,
        category=r.category,
        description=r.description,
        requirements=role_reqs
    )
