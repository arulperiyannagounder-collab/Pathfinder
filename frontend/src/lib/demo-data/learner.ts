export interface LearnerProfile {
  id: string;
  name: string;
  college: string;
  avatarUrl?: string;
  currentRoleOrEducation: string;
  targetRole: string;
  targetRoleId: string;
  weeklyAvailabilityHours: number;
  timelineMonths: number;
  timelineWeeks: number;
  weeksRemaining: number;
  careerReadinessScore: number;
  weeklyHoursCompleted: number;
  weeklyHoursTarget: number;
  criticalGapsCount: number;
  completedMilestonesCount: number;
  totalMilestonesCount: number;
  activePhase: string;
  activeFocusTitle: string;
  activeFocusDeliverables: string[];
  priorityGaps: {
    skillName: string;
    currentLevel: number;
    targetLevel: number;
    category: string;
    severity: "CRITICAL" | "MODERATE" | "SATISFIED";
  }[];
  summary: string;
  currentMilestoneId: string;
}

export const teamAetosLearners: LearnerProfile[] = [
  {
    id: "learner_arul_01",
    name: "ARUL .P",
    college: "CS Dept",
    currentRoleOrEducation: "3rd Year Computer Science & Engineering",
    targetRole: "Computer Vision & Edge AI Engineer",
    targetRoleId: "role_cv_engineer",
    weeklyAvailabilityHours: 12,
    timelineMonths: 2.5,
    timelineWeeks: 10,
    weeksRemaining: 7.3,
    careerReadinessScore: 52,
    weeklyHoursCompleted: 7.5,
    weeklyHoursTarget: 12,
    criticalGapsCount: 3,
    completedMilestonesCount: 1,
    totalMilestonesCount: 5,
    activePhase: "Phase 1 Foundations",
    activeFocusTitle: "Phase 1 Foundations - Linear Algebra",
    activeFocusDeliverables: ["Video Labs (Essence of LA)", "SVD Deliverable", "Eigenvectors & Matrix Factorization Notebook"],
    priorityGaps: [
      { skillName: "PyTorch", currentLevel: 3, targetLevel: 5, category: "Deep Learning", severity: "CRITICAL" },
      { skillName: "YOLOv8 & Detection", currentLevel: 2, targetLevel: 4, category: "Vision Models", severity: "CRITICAL" },
      { skillName: "OpenCV & Image Proc", currentLevel: 3, targetLevel: 4, category: "Image Processing", severity: "MODERATE" },
      { skillName: "Linear Algebra & SVD", currentLevel: 4, targetLevel: 4, category: "Mathematics", severity: "SATISFIED" },
    ],
    summary: "Strong mathematics foundations. Priority gap: bridge hands-on PyTorch deep learning and real-time YOLOv8 edge inference.",
    currentMilestoneId: "node_la",
  },
  {
    id: "learner_akash_02",
    name: "AKASH C",
    college: "CS Dept",
    currentRoleOrEducation: "3rd Year Computer Science & Engineering",
    targetRole: "Full Stack AI & ML Systems Engineer",
    targetRoleId: "role_fullstack_ai",
    weeklyAvailabilityHours: 15,
    timelineMonths: 3,
    timelineWeeks: 12,
    weeksRemaining: 8.5,
    careerReadinessScore: 58,
    weeklyHoursCompleted: 9.0,
    weeklyHoursTarget: 15,
    criticalGapsCount: 2,
    completedMilestonesCount: 2,
    totalMilestonesCount: 6,
    activePhase: "Phase 2 Core",
    activeFocusTitle: "Phase 2 Core - High Performance FastAPI Services",
    activeFocusDeliverables: ["Async IO Benchmark Lab", "Docker Compose Multi-Container Setup", "JWT Auth Middleware"],
    priorityGaps: [
      { skillName: "FastAPI & Async IO", currentLevel: 3, targetLevel: 5, category: "Backend Architecture", severity: "CRITICAL" },
      { skillName: "Vector DBs & RAG", currentLevel: 2, targetLevel: 4, category: "AI Systems", severity: "CRITICAL" },
      { skillName: "React & Next.js", currentLevel: 4, targetLevel: 4, category: "Frontend", severity: "SATISFIED" },
    ],
    summary: "Solid frontend and React mastery. Primary objective: optimize asynchronous microservices and production vector indexing pipelines.",
    currentMilestoneId: "node_fastapi",
  },
  {
    id: "learner_pratheesh_03",
    name: "PRATHEESH S",
    college: "CS Dept",
    currentRoleOrEducation: "3rd Year Computer Science & Engineering",
    targetRole: "Embedded AI & Robotics Engineer",
    targetRoleId: "role_embedded_ai",
    weeklyAvailabilityHours: 14,
    timelineMonths: 3.5,
    timelineWeeks: 14,
    weeksRemaining: 10.2,
    careerReadinessScore: 48,
    weeklyHoursCompleted: 6.0,
    weeklyHoursTarget: 14,
    criticalGapsCount: 4,
    completedMilestonesCount: 1,
    totalMilestonesCount: 6,
    activePhase: "Phase 1 Foundations",
    activeFocusTitle: "Phase 1 Foundations - Modern C++ & Memory Profiling",
    activeFocusDeliverables: ["CUDA Kernel Optimization Lab", "ROS2 Node Graph Pipeline", "Valgrind Memory Profiling"],
    priorityGaps: [
      { skillName: "TensorRT & ONNX", currentLevel: 2, targetLevel: 5, category: "Model Optimization", severity: "CRITICAL" },
      { skillName: "ROS2 Middleware", currentLevel: 1, targetLevel: 4, category: "Robotics Systems", severity: "CRITICAL" },
      { skillName: "C++ CUDA", currentLevel: 2, targetLevel: 4, category: "High Performance Compute", severity: "CRITICAL" },
    ],
    summary: "Foundational C++ knowledge. Priority: acceleration with CUDA kernels, TensorRT INT8 quantization, and ROS2 middleware.",
    currentMilestoneId: "node_cpp",
  },
  {
    id: "learner_bhavvya_04",
    name: "Bhavvya yavanthika .V",
    college: "CS Dept",
    currentRoleOrEducation: "3rd Year Computer Science & Engineering",
    targetRole: "Data Intelligence & MLOps Engineer",
    targetRoleId: "role_mlops_data",
    weeklyAvailabilityHours: 16,
    timelineMonths: 3,
    timelineWeeks: 12,
    weeksRemaining: 5.5,
    careerReadinessScore: 64,
    weeklyHoursCompleted: 11.0,
    weeklyHoursTarget: 16,
    criticalGapsCount: 2,
    completedMilestonesCount: 3,
    totalMilestonesCount: 6,
    activePhase: "Phase 2 Core",
    activeFocusTitle: "Phase 2 Core - Automated CI/CD Model Registry",
    activeFocusDeliverables: ["Model Drift Monitor Lab", "Kubeflow Pipeline Spec", "DVC S3 Data Versioning"],
    priorityGaps: [
      { skillName: "Kubeflow & MLflow", currentLevel: 3, targetLevel: 5, category: "MLOps", severity: "CRITICAL" },
      { skillName: "Feature Store & DVC", currentLevel: 2, targetLevel: 4, category: "Data Ops", severity: "CRITICAL" },
      { skillName: "Python & Pandas", currentLevel: 5, targetLevel: 5, category: "Data Processing", severity: "SATISFIED" },
    ],
    summary: "Advanced analytical competencies. Focused on establishing deterministic CI/CD deployment gates and automated retraining workflows.",
    currentMilestoneId: "node_mlops",
  },
];

export const demoLearner: LearnerProfile = teamAetosLearners[0];

