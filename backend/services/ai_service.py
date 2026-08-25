import os
import json
import logging
from typing import Dict, Any, List, Optional
from backend.core.config import settings

logger = logging.getLogger("PathFinder.AIService")

class AIService:
    def __init__(self):
        self.provider = settings.AI_PROVIDER.lower()
        self.gemini_key = settings.GEMINI_API_KEY
        self.openai_key = settings.OPENAI_API_KEY
        self._gemini_client = None

        if self.provider == "gemini" and self.gemini_key:
            try:
                import google.generativeai as genai
                genai.configure(api_key=self.gemini_key)
                self._gemini_client = genai.GenerativeModel("gemini-1.5-flash")
                logger.info("[AIService] Initialized Gemini client.")
            except Exception as e:
                logger.warning(f"[AIService] Failed to initialize Gemini: {e}. Falling back to rule-based mock.")
                self.provider = "mock"

    def parse_profile_intake(self, user_text: str) -> Dict[str, Any]:
        """
        Parses conversational learner background into structured profile:
        - target_role, weekly_hours, target_deadline_months, learning_style, current_skills
        """
        if self._gemini_client and self.provider == "gemini":
            try:
                prompt = f"""
                You are PathFinder's AI Profiling Assistant.
                Analyze the following learner statement:
                "{user_text}"

                Extract and return ONLY a valid JSON object with the following schema:
                {{
                  "extracted_background": "concise summary of education and background",
                  "target_role_query": "target career role mentioned (e.g. Computer Vision Engineer, Machine Learning Engineer, etc.)",
                  "weekly_study_hours": 10.0 (number),
                  "target_deadline_months": 6 (integer),
                  "preferred_learning_style": "hands_on" (one of: "hands_on", "visual", "reading", "mixed"),
                  "extracted_skills": {{
                     "Python": 70,
                     "NumPy": 50,
                     "Machine Learning": 40
                  }},
                  "follow_up_questions": []
                }}
                """
                response = self._gemini_client.generate_content(prompt)
                text = response.text.strip()
                if text.startswith("```json"):
                    text = text[7:-3].strip()
                elif text.startswith("```"):
                    text = text[3:-3].strip()
                return json.loads(text)
            except Exception as e:
                logger.warning(f"[AIService] Gemini parsing failed: {e}. Using deterministic fallback.")

        # Deterministic Rule-Based Fallback Parser
        text_lower = user_text.lower()
        
        # Detect target role
        target_role = "Computer Vision Engineer"
        if "vision" in text_lower or "cv" in text_lower or "opencv" in text_lower:
            target_role = "Computer Vision Engineer"
        elif "ml" in text_lower or "machine learning" in text_lower:
            target_role = "Machine Learning Engineer"
        elif "ai" in text_lower or "llm" in text_lower or "genai" in text_lower:
            target_role = "AI Engineer (LLMs & GenAI)"
        elif "data scientist" in text_lower:
            target_role = "Data Scientist"
        elif "analyst" in text_lower:
            target_role = "Data Analyst"
        elif "full stack" in text_lower or "fullstack" in text_lower:
            target_role = "Full Stack Developer"
        elif "backend" in text_lower:
            target_role = "Backend Developer"
        elif "frontend" in text_lower:
            target_role = "Frontend Developer"

        # Detect hours
        weekly_hours = 10.0
        import re
        hours_match = re.search(r"(\d+)\s*(?:hours?|hrs?)\s*(?:per|\/)?\s*(?:week)?", text_lower)
        if hours_match:
            weekly_hours = float(hours_match.group(1))

        # Detect months
        deadline_months = 6
        months_match = re.search(r"(\d+)\s*(?:months?|mths?)", text_lower)
        if months_match:
            deadline_months = int(months_match.group(1))

        # Detect skills
        extracted_skills = {}
        if "python" in text_lower:
            extracted_skills["Python"] = 75.0 if "intermediate" in text_lower or "good" in text_lower else 60.0
        if "numpy" in text_lower:
            extracted_skills["NumPy"] = 50.0
        if "ml" in text_lower or "machine learning" in text_lower:
            extracted_skills["Machine Learning"] = 40.0
        if "deep learning" in text_lower or "neural" in text_lower:
            extracted_skills["Deep Learning"] = 30.0
        if "pytorch" in text_lower:
            extracted_skills["PyTorch"] = 20.0

        return {
            "extracted_background": user_text,
            "target_role_query": target_role,
            "weekly_study_hours": weekly_hours,
            "target_deadline_months": deadline_months,
            "preferred_learning_style": "hands_on",
            "extracted_skills": extracted_skills or {"Python": 70.0, "NumPy": 50.0, "Machine Learning": 40.0},
            "follow_up_questions": []
        }

    def generate_chat_response(self, user_message: str, grounded_context: Dict[str, Any]) -> str:
        """Generates contextual assistant responses strictly grounded in the learner's DAG and profile."""
        if self._gemini_client and self.provider == "gemini":
            try:
                context_str = json.dumps(grounded_context, indent=2)
                prompt = f"""
                You are PathFinder's Grounded Mission Control Assistant.
                Context about the learner's current journey:
                {context_str}

                Learner Question: "{user_message}"

                Rules:
                1. Answer directly, concisely, and specifically based on their active roadmap, readiness, and skill gaps.
                2. Explain reasons using their prerequisite graph (e.g. why a milestone is locked or why math is needed).
                3. Be encouraging and provide actionable guidance.
                """
                response = self._gemini_client.generate_content(prompt)
                return response.text.strip()
            except Exception as e:
                logger.warning(f"[AIService] Gemini chat error: {e}")

        # Deterministic contextual response fallback
        msg = user_message.lower()
        role = grounded_context.get("target_role_name", "Target Role")
        readiness = grounded_context.get("readiness_score", 0.0)
        current_m = grounded_context.get("current_milestone", "Core Foundations")

        if "linear algebra" in msg or "math" in msg:
            return f"Linear Algebra is foundational for {role} because deep learning models, image convolutions, and neural network weights are matrices. Understanding vector spaces and matrix multiplications ensures you can diagnose tensor shape mismatches and loss divergence in PyTorch."
        elif "finish" in msg or "month" in msg or "time" in msg or "timeline" in msg:
            weeks = grounded_context.get("estimated_weeks", 20.0)
            return f"Based on your current pace of {grounded_context.get('weekly_hours', 10.0)} hours/week, your roadmap is estimated at {weeks:.1f} weeks (~{weeks/4:.1f} months). You can use our What-If Simulator in the dashboard to test increasing your weekly hours to accelerate your completion."
        elif "locked" in msg or "pytorch" in msg:
            return "Milestones remain locked until their prerequisite competencies are verified. For instance, PyTorch requires solid NumPy vectorization and Deep Learning backpropagation fundamentals so you can focus on model architecture rather than syntax debugging."
        elif "easier" in msg or "struggling" in msg:
            return "If you are finding a milestone challenging, click the 'I'm Struggling' button on the milestone card. PathFinder will immediately diagnose root prerequisite gaps and insert a gentle remediation mini-path into your roadmap."
        else:
            return f"You are currently working on '{current_m}' targeting {role}. Your current readiness score is {readiness:.1f}%. Keep progressing through your prioritized milestones to unlock advanced hands-on projects!"

ai_service = AIService()
