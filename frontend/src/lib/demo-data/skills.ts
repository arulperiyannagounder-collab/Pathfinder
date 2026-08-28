export interface SkillComparison {
  id: string;
  name: string;
  category: string;
  currentProficiency: number;
  targetProficiency: number;
  gapValue: number;
  severity: "CRITICAL" | "HIGH" | "MODERATE" | "SATISFIED";
  priorityRank: number;
  whyItMatters: string;
  prerequisiteName: string;
  prerequisiteMet: boolean;
}

export const demoSkills: SkillComparison[] = [
  {
    id: "skill_python",
    name: "Python",
    category: "Foundations",
    currentProficiency: 70,
    targetProficiency: 80,
    gapValue: 10,
    severity: "SATISFIED",
    priorityRank: 6,
    whyItMatters: "Core language for data structures, algorithms, and AI library integrations.",
    prerequisiteName: "None",
    prerequisiteMet: true,
  },
  {
    id: "skill_numpy",
    name: "NumPy",
    category: "Foundations",
    currentProficiency: 45,
    targetProficiency: 65,
    gapValue: 20,
    severity: "MODERATE",
    priorityRank: 4,
    whyItMatters: "Array slicing and matrix operations are essential for handling raw image tensor data.",
    prerequisiteName: "Python",
    prerequisiteMet: true,
  },
  {
    id: "skill_ml_foundations",
    name: "Machine Learning",
    category: "Core ML",
    currentProficiency: 35,
    targetProficiency: 70,
    gapValue: 35,
    severity: "MODERATE",
    priorityRank: 5,
    whyItMatters: "Foundational supervised learning models, loss metrics, and regularization principles.",
    prerequisiteName: "NumPy & Statistics",
    prerequisiteMet: true,
  },
  {
    id: "skill_deep_learning",
    name: "Deep Learning",
    category: "Neural Architectures",
    currentProficiency: 15,
    targetProficiency: 75,
    gapValue: 60,
    severity: "CRITICAL",
    priorityRank: 2,
    whyItMatters: "Backpropagation, gradient descent, and multi-layer perceptron architectures.",
    prerequisiteName: "ML Foundations & Calculus",
    prerequisiteMet: true,
  },
  {
    id: "skill_pytorch",
    name: "PyTorch",
    category: "Deep Learning Framework",
    currentProficiency: 0,
    targetProficiency: 70,
    gapValue: 70,
    severity: "CRITICAL",
    priorityRank: 1,
    whyItMatters: "Required for custom neural network modeling, GPU tensor compute, and Computer Vision models.",
    prerequisiteName: "Deep Learning Foundations",
    prerequisiteMet: false,
  },
  {
    id: "skill_opencv",
    name: "OpenCV",
    category: "Vision & Processing",
    currentProficiency: 0,
    targetProficiency: 65,
    gapValue: 65,
    severity: "HIGH",
    priorityRank: 3,
    whyItMatters: "Essential for spatial image filtering, color conversions, edge detection, and video stream feeds.",
    prerequisiteName: "NumPy Arrays",
    prerequisiteMet: true,
  },
  {
    id: "skill_object_detection",
    name: "Object Detection (YOLO / CNNs)",
    category: "Perception Models",
    currentProficiency: 0,
    targetProficiency: 60,
    gapValue: 60,
    severity: "HIGH",
    priorityRank: 7,
    whyItMatters: "Bounding box regression, IoU calculation, non-maximum suppression, and real-time inference.",
    prerequisiteName: "PyTorch & OpenCV",
    prerequisiteMet: false,
  },
];

export const demoPriorityGaps = demoSkills
  .filter((s) => s.gapValue > 20)
  .sort((a, b) => a.priorityRank - b.priorityRank);
