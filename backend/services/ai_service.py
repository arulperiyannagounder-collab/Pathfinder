import os
import json
import logging
from typing import Dict, Any, List, Optional
from backend.core.config import settings

logger = logging.getLogger("PathFinder.AIService")

class AIService:
    def __init__(self):
        self.provider = settings.AI_PROVIDER.lower()
        self.gemini_key = settings.GEMINI_API_KEY or os.environ.get("GEMINI_API_KEY", "")
        self.openai_key = settings.OPENAI_API_KEY or os.environ.get("OPENAI_API_KEY", "")
        self._gemini_model = None

        if self.gemini_key:
            self._init_gemini()

    def _init_gemini(self):
        try:
            import google.generativeai as genai
            genai.configure(api_key=self.gemini_key)
            
            # Try initializing with configured or available models
            model_candidates = [
                settings.DEFAULT_MODEL_NAME or "gemini-2.5-flash",
                "gemini-2.5-flash",
                "gemini-2.0-flash",
                "gemini-1.5-flash",
                "gemini-1.5-pro"
            ]
            
            for m_name in model_candidates:
                try:
                    self._gemini_model = genai.GenerativeModel(m_name)
                    logger.info(f"[AIService] Initialized Gemini model: {m_name}")
                    self.provider = "gemini"
                    break
                except Exception as e:
                    logger.debug(f"[AIService] Model {m_name} not available: {e}")

        except Exception as e:
            logger.warning(f"[AIService] Failed to initialize Gemini client: {e}. Falling back to contextual rule engine.")
            self.provider = "mock"

    def parse_profile_intake(self, user_text: str) -> Dict[str, Any]:
        """
        Parses conversational learner background into structured profile using Gemini:
        - target_role, weekly_hours, target_deadline_months, learning_style, current_skills
        """
        if self._gemini_model and self.provider == "gemini":
            try:
                prompt = f"""
                You are PathFinder's AI Profiling Assistant.
                Analyze the following learner statement:
                "{user_text}"

                Extract and return ONLY a valid JSON object matching this schema (no markdown fences, raw JSON only):
                {{
                  "extracted_background": "concise summary of learner's background and goals",
                  "target_role_query": "target career role (e.g. Computer Vision Engineer, Machine Learning Engineer, AI Engineer, Data Scientist)",
                  "weekly_study_hours": 10.0,
                  "target_deadline_months": 6,
                  "preferred_learning_style": "hands_on",
                  "extracted_skills": {{
                     "Python": 70,
                     "NumPy": 50,
                     "Machine Learning": 40
                  }},
                  "follow_up_questions": []
                }}
                """
                response = self._gemini_model.generate_content(prompt)
                text = response.text.strip()
                if text.startswith("```json"):
                    text = text[7:-3].strip()
                elif text.startswith("```"):
                    text = text[3:-3].strip()
                return json.loads(text)
            except Exception as e:
                logger.warning(f"[AIService] Gemini parsing failed: {e}. Using deterministic parser.")

        # Deterministic Rule-Based Fallback Parser
        text_lower = user_text.lower()
        
        target_role = "Computer Vision Engineer"
        if "vision" in text_lower or "cv" in text_lower or "opencv" in text_lower:
            target_role = "Computer Vision Engineer"
        elif "ml" in text_lower or "machine learning" in text_lower:
            target_role = "Machine Learning Engineer"
        elif "ai" in text_lower or "llm" in text_lower or "genai" in text_lower:
            target_role = "AI Engineer (LLMs & GenAI)"
        elif "data scientist" in text_lower or "data science" in text_lower:
            target_role = "Data Scientist"
        elif "analyst" in text_lower:
            target_role = "Data Analyst"
        elif "full stack" in text_lower or "fullstack" in text_lower:
            target_role = "Full Stack Developer"
        elif "backend" in text_lower:
            target_role = "Backend Developer"
        elif "frontend" in text_lower:
            target_role = "Frontend Developer"

        weekly_hours = 10.0
        import re
        hours_match = re.search(r"(\d+)\s*(?:hours?|hrs?)\s*(?:per|\/)?\s*(?:week)?", text_lower)
        if hours_match:
            weekly_hours = float(hours_match.group(1))

        deadline_months = 6
        months_match = re.search(r"(\d+)\s*(?:months?|mths?)", text_lower)
        if months_match:
            deadline_months = int(months_match.group(1))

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

    def generate_chat_response(
        self,
        user_message: str,
        grounded_context: Optional[Dict[str, Any]] = None,
        conversation_history: Optional[List[Dict[str, str]]] = None
    ) -> str:
        """
        Universal AI Assistant: Answers ANY user question (technical concepts, coding,
        study roadmaps, debug help, general queries, career guidance) using Gemini 2.5.
        """
        context = grounded_context or {}
        role = context.get("target_role_name", "Target Career Role")
        readiness = context.get("readiness_score", 0.0)
        current_m = context.get("current_milestone", "Foundations")
        critical_gaps = context.get("critical_gaps", [])
        weekly_hours = context.get("weekly_hours", 10.0)
        estimated_weeks = context.get("estimated_weeks", 16.0)

        if self._gemini_model:
            try:
                system_instruction = f"""
                You are PathFinder Copilot — an expert, friendly AI mentor, tutor, and full-stack technical learning guide.

                You can answer ANY question the learner asks:
                - Technical explanations & math derivations (Linear Algebra, Calculus, Deep Learning, PyTorch, CUDA, Algorithms, Python, Web Dev, MLOps, etc.)
                - Step-by-step coding examples, code reviews, and debugging assistance
                - Personalized roadmap recommendations, prerequisite explanations, and study pacing
                - Advice on how to bridge specific skill gaps or overcome roadblocks
                - Career advice, portfolio tips, and interview preparation
                - Any general curiosity or inquiry.

                Learner's Current Profile Context:
                - Target Role: {role}
                - Overall Career Readiness Score: {readiness:.1f}%
                - Current Active Milestone: {current_m}
                - Critical Skill Gaps: {', '.join(critical_gaps) if critical_gaps else 'None'}
                - Study Commitment: {weekly_hours} hrs/week (~{estimated_weeks:.1f} weeks total)

                Behavior Guidelines:
                1. Converse naturally and conversationally. If the user greets (e.g. "hi", "hello", "vanakkam"), greet them warmly and naturally, mention you are ready to help with their journey toward {role}, and invite them to explore concepts or ask questions.
                2. You can understand and reply in English, Tanglish, or Tamil if spoken to in Tanglish.
                3. Use Markdown formatting with bolding, lists, and code blocks where helpful.
                4. Be encouraging, precise, and practical.
                """

                # Build prompt with history
                history_text = ""
                if conversation_history:
                    for h in conversation_history[-8:]:
                        role_tag = "Learner" if h.get("role") == "user" else "Assistant"
                        history_text += f"{role_tag}: {h.get('content')}\n"

                prompt = f"""{system_instruction}

Conversation History:
{history_text}

Learner Question:
{user_message}

Answer:"""

                response = self._gemini_model.generate_content(prompt)
                if response and response.text:
                    return response.text.strip()
            except Exception as e:
                logger.warning(f"[AIService] Gemini generate_content failed: {e}. Using intelligent fallback.")

        # Contextual Fallback Response
        msg = user_message.lower().strip()
        if msg in ["hi", "hello", "hey", "vanakkam"] or msg.startswith("hi ") or msg.startswith("hello "):
            return f"Hello! 👋 Vanakkam! I am your AI Mission Control Copilot. I'm actively tracking your progress towards **{role}** (current readiness: **{readiness:.1f}%**). What would you like to explore today? We can dive into **{current_m}**, review coding syntax, or analyze your timeline!"
        elif "linear algebra" in msg or "math" in msg or "svd" in msg:
            return f"**Linear Algebra & SVD** are foundational for **{role}** because deep learning models, image convolutions, and neural network weights are matrices. Understanding vector spaces and matrix multiplications ensures you can diagnose tensor shape mismatches and loss divergence in PyTorch."
        elif "finish" in msg or "month" in msg or "time" in msg or "timeline" in msg:
            return f"Based on your current pace of **{weekly_hours} hours/week**, your roadmap is estimated at **{estimated_weeks:.1f} weeks (~{estimated_weeks/4.3:.1f} months)**. You can use our What-If Simulator in the dashboard to test increasing your weekly hours to accelerate your completion."
        elif "locked" in msg or "pytorch" in msg or "prereq" in msg:
            return f"Milestones remain locked until their prerequisite competencies are verified. For instance, **PyTorch** requires solid NumPy vectorization and Deep Learning backpropagation fundamentals first. Completing **'{current_m}'** will unlock the next milestone!"
        elif "easier" in msg or "struggling" in msg:
            return "If you are finding a milestone challenging, click the 'I'm Struggling' button on the milestone card. PathFinder will immediately diagnose root prerequisite gaps and insert a targeted remediation mini-path into your roadmap."
        else:
            return f"I'm here to help with all your learning and technical questions for **{role}**! Currently your readiness score is **{readiness:.1f}%** with active milestone **'{current_m}'**. Ask me any technical question, code example, or roadmap advice!"

ai_service = AIService()
