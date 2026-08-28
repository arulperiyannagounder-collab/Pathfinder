export type MilestoneStatus = "Completed" | "In Progress" | "Available" | "Locked" | "Needs Review";

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  status: MilestoneStatus;
  progressPercent: number;
  estimatedHours: number;
  remainingHours: number;
  skills: string[];
  prerequisites: string[];
  whyLockedReason?: string;
  recommendedResourceIds: string[];
  whatYouWillLearn: string[];
  isRemediation?: boolean;
  remediationForNodeId?: string;
  position: { x: number; y: number };
}

export interface RoadmapEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
}

export const demoRoadmapMilestones: RoadmapMilestone[] = [
  {
    id: "m_python",
    title: "Python Foundations",
    description: "Core syntax, data structures, and idiomatic OOP in Python.",
    status: "Completed",
    progressPercent: 100,
    estimatedHours: 12,
    remainingHours: 0,
    skills: ["Python", "Algorithms"],
    prerequisites: [],
    recommendedResourceIds: ["res_py_01"],
    whatYouWillLearn: ["Data structures (lists, dicts, sets)", "OOP & classes", "List comprehensions", "Modular script organization"],
    position: { x: 260, y: 40 },
  },
  {
    id: "m_numpy",
    title: "NumPy & Vectorization",
    description: "Array slicing, strides, matrix operations, and broadcasting math.",
    status: "Completed",
    progressPercent: 100,
    estimatedHours: 8,
    remainingHours: 0,
    skills: ["NumPy", "Vectorization"],
    prerequisites: ["Python"],
    recommendedResourceIds: ["res_num_01"],
    whatYouWillLearn: ["N-dimensional arrays", "Broadcasting rules", "Matrix dot products", "Eliminating Python loops"],
    position: { x: 260, y: 160 },
  },
  {
    id: "m_ml_foundations",
    title: "Machine Learning Foundations",
    description: "Supervised algorithms, regression, decision trees, and validation metrics.",
    status: "Completed",
    progressPercent: 100,
    estimatedHours: 14,
    remainingHours: 0,
    skills: ["Machine Learning", "Scikit-Learn"],
    prerequisites: ["NumPy"],
    recommendedResourceIds: ["res_ml_01"],
    whatYouWillLearn: ["Linear & Logistic Regression", "Decision trees & Random Forests", "Bias-Variance Tradeoff", "Cross-validation"],
    position: { x: 120, y: 280 },
  },
  {
    id: "m_statistics",
    title: "Mathematics & Statistics for AI",
    description: "Probability distributions, gradients, and multivariable calculus fundamentals.",
    status: "Completed",
    progressPercent: 100,
    estimatedHours: 10,
    remainingHours: 0,
    skills: ["Statistics", "Calculus"],
    prerequisites: ["NumPy"],
    recommendedResourceIds: ["res_math_01"],
    whatYouWillLearn: ["Partial derivatives", "Gradient descent intuition", "Probability distributions", "Loss functions"],
    position: { x: 400, y: 280 },
  },
  {
    id: "m_dl_foundations",
    title: "Deep Learning Foundations",
    description: "Neural network architectures, forward & backpropagation, and training loops.",
    status: "In Progress",
    progressPercent: 62,
    estimatedHours: 14,
    remainingHours: 7,
    skills: ["Deep Learning", "Neural Networks"],
    prerequisites: ["Machine Learning", "Mathematics & Statistics for AI"],
    recommendedResourceIds: ["res_dl_01", "res_dl_02"],
    whatYouWillLearn: ["Multi-layer perceptrons", "Forward & backward propagation", "Activation functions (ReLU, Sigmoid)", "Loss optimization (Adam, SGD)"],
    position: { x: 260, y: 400 },
  },
  {
    id: "m_pytorch",
    title: "PyTorch Fundamentals",
    description: "Custom nn.Modules, Datasets/DataLoaders, autograd, and GPU compute.",
    status: "Locked",
    progressPercent: 0,
    estimatedHours: 10,
    remainingHours: 10,
    skills: ["PyTorch", "Neural Networks"],
    prerequisites: ["Deep Learning Foundations"],
    whyLockedReason: "Complete Deep Learning Foundations first to understand gradient backpropagation before writing custom training loops in PyTorch.",
    recommendedResourceIds: ["res_torch_01", "res_torch_02"],
    whatYouWillLearn: ["Tensor operations on CUDA", "Custom nn.Module architectures", "PyTorch DataLoader pipelines", "Model saving & checkpointing"],
    position: { x: 260, y: 520 },
  },
  {
    id: "m_opencv",
    title: "OpenCV Image Processing",
    description: "Spatial filtering, edge detection, perspective warping, and camera streams.",
    status: "Available",
    progressPercent: 0,
    estimatedHours: 8,
    remainingHours: 8,
    skills: ["OpenCV", "Image Processing"],
    prerequisites: ["NumPy & Vectorization"],
    recommendedResourceIds: ["res_ocv_01"],
    whatYouWillLearn: ["Spatial filtering & blurring", "Canny edge detection", "Color spaces (HSV, BGR)", "Video stream processing"],
    position: { x: 120, y: 640 },
  },
  {
    id: "m_cnn_models",
    title: "CNN Models & Visual Architectures",
    description: "ResNet, convolutional arithmetic, transfer learning, and feature map analysis.",
    status: "Locked",
    progressPercent: 0,
    estimatedHours: 14,
    remainingHours: 14,
    skills: ["Computer Vision", "CNNs", "PyTorch"],
    prerequisites: ["PyTorch Fundamentals"],
    whyLockedReason: "Requires PyTorch Fundamentals to build and fine-tune convolutional network layers.",
    recommendedResourceIds: ["res_cnn_01"],
    whatYouWillLearn: ["Convolution & pooling arithmetic", "ResNet & skip connections", "Transfer learning with pretrained weights", "Feature map visualization"],
    position: { x: 400, y: 640 },
  },
  {
    id: "m_object_detection",
    title: "Object Detection & YOLO",
    description: "Real-time bounding box regression, YOLOv8, IoU, and non-maximum suppression.",
    status: "Locked",
    progressPercent: 0,
    estimatedHours: 16,
    remainingHours: 16,
    skills: ["Object Detection", "YOLO", "Computer Vision"],
    prerequisites: ["OpenCV Image Processing", "CNN Models & Visual Architectures"],
    whyLockedReason: "Requires both spatial image manipulation (OpenCV) and convolutional feature extraction (CNNs).",
    recommendedResourceIds: ["res_obj_01"],
    whatYouWillLearn: ["Anchor boxes & bounding box regression", "YOLOv8 pipeline & custom training", "mAP evaluation metrics", "Non-Maximum Suppression (NMS)"],
    position: { x: 260, y: 760 },
  },
  {
    id: "m_capstone",
    title: "Computer Vision Capstone Project",
    description: "End-to-end production perception pipeline from raw data to deployed microservice.",
    status: "Locked",
    progressPercent: 0,
    estimatedHours: 24,
    remainingHours: 24,
    skills: ["Applied Projects", "Deployment", "Computer Vision"],
    prerequisites: ["Object Detection & YOLO"],
    whyLockedReason: "Final portfolio project demonstrating end-to-end mastery across all required competencies.",
    recommendedResourceIds: ["res_cap_01"],
    whatYouWillLearn: ["End-to-end dataset curation & labeling", "Model training & evaluation", "ONNX quantization", "FastAPI web demo deployment"],
    position: { x: 260, y: 880 },
  },
];

export const demoRoadmapEdges: RoadmapEdge[] = [
  { id: "e1", source: "m_python", target: "m_numpy", animated: true },
  { id: "e2", source: "m_numpy", target: "m_ml_foundations", animated: true },
  { id: "e3", source: "m_numpy", target: "m_statistics", animated: true },
  { id: "e4", source: "m_ml_foundations", target: "m_dl_foundations", animated: true },
  { id: "e5", source: "m_statistics", target: "m_dl_foundations", animated: true },
  { id: "e6", source: "m_dl_foundations", target: "m_pytorch", animated: true },
  { id: "e7", source: "m_numpy", target: "m_opencv" },
  { id: "e8", source: "m_pytorch", target: "m_cnn_models" },
  { id: "e9", source: "m_opencv", target: "m_object_detection" },
  { id: "e10", source: "m_cnn_models", target: "m_object_detection" },
  { id: "e11", source: "m_object_detection", target: "m_capstone" },
];
