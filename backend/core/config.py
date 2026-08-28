import os
from typing import List
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "PathFinder"
    PROJECT_VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    
    # API & Server
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]
    
    # Database
    DATABASE_URL: str = "sqlite:///./pathfinder.db"
    
    # AI Providers
    AI_PROVIDER: str = "gemini" # options: gemini, openai, local, mock
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    DEFAULT_MODEL_NAME: str = "gemini-2.5-flash"
    
    # Vector Engine
    VECTOR_BACKEND: str = "memory"
    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"
    
    # Recommendation Scoring Weights
    WEIGHT_SKILL_MATCH: float = 0.35
    WEIGHT_PREREQ_READINESS: float = 0.20
    WEIGHT_TIME_COMPATIBILITY: float = 0.20
    WEIGHT_DIFFICULTY_FIT: float = 0.15
    WEIGHT_PREFERENCE_FIT: float = 0.10

    class Config:
        env_file = ".env"
        extra = "allow"

settings = Settings()
