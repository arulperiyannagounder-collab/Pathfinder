import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.core.config import settings
from backend.core.database import engine, Base
from backend.core.seed import init_db
from backend.api.routes_roles import router as roles_router
from backend.api.routes_profile import router as profile_router
from backend.api.routes_skills import router as skills_router
from backend.api.routes_roadmap import router as roadmap_router
from backend.api.routes_evidence import router as evidence_router
from backend.api.routes_assistant import router as assistant_router
from backend.api.routes_auth import router as auth_router
from backend.api.routes_intelligence import router as intelligence_router

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("PathFinder.Main")

app = FastAPI(
    title="PathFinder API",
    description="AI-Powered Personalized Learning Path Recommender & Readiness Engine",
    version=settings.PROJECT_VERSION,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(auth_router)
app.include_router(roles_router)
app.include_router(profile_router)
app.include_router(skills_router)
app.include_router(roadmap_router)
app.include_router(evidence_router)
app.include_router(assistant_router)
app.include_router(intelligence_router)

@app.on_event("startup")
def on_startup():
    logger.info("Initializing PathFinder database schema & seed data...")
    init_db()
    logger.info("PathFinder API initialized successfully.")

@app.get("/")
def root():
    return {
        "app": "PathFinder API",
        "version": settings.PROJECT_VERSION,
        "status": "operational",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
