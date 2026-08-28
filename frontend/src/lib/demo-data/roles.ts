export interface CareerRole {
  id: string;
  name: string;
  category: string;
  description: string;
  estimatedTimelineMonths: number;
  coreCompetencies: string[];
}

export const demoRoles: CareerRole[] = [
  {
    id: "role_cv_engineer",
    name: "Computer Vision Engineer",
    category: "Vision & Perception",
    description: "Designs, trains, and deploys deep visual perception systems for robotics, autonomous vehicles, and medical imaging.",
    estimatedTimelineMonths: 6,
    coreCompetencies: ["Python", "NumPy", "Deep Learning", "PyTorch", "OpenCV", "Object Detection"],
  },
  {
    id: "role_ml_engineer",
    name: "Machine Learning Engineer",
    category: "Machine Learning",
    description: "Bridges research and production by training, evaluating, optimizing, and deploying reliable ML systems at scale.",
    estimatedTimelineMonths: 6,
    coreCompetencies: ["Python", "Pandas", "Scikit-Learn", "Deep Learning", "MLOps", "Docker"],
  },
  {
    id: "role_ai_engineer",
    name: "AI Engineer (LLMs & GenAI)",
    category: "Generative AI",
    description: "Builds intelligent software leveraging foundational models, RAG architectures, and agent workflows.",
    estimatedTimelineMonths: 5,
    coreCompetencies: ["Python", "Transformers", "RAG", "FastAPI", "Vector Databases"],
  },
  {
    id: "role_data_scientist",
    name: "Data Scientist",
    category: "Analytics & Modeling",
    description: "Extracts actionable insights and develops predictive algorithms through statistical analysis and ML.",
    estimatedTimelineMonths: 5,
    coreCompetencies: ["Python", "SQL", "Statistics", "Pandas", "Machine Learning"],
  },
];
