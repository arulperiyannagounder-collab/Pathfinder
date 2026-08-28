export interface RecommendationExplanation {
  skillMatch: "High" | "Good" | "Moderate";
  difficultyFit: "Good" | "Challenging" | "Introductory";
  prerequisiteFit: "Ready" | "In Progress" | "Needs Review";
  timeFit: string;
  summary: string;
}

export interface LearningResource {
  id: string;
  title: string;
  type: "Course" | "Video" | "Documentation" | "Project" | "Quiz";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  estimatedHours: number;
  skills: string[];
  recommendationScore: number;
  url?: string;
  shortDescription: string;
  whyRecommended: RecommendationExplanation;
}

export const demoResources: LearningResource[] = [
  {
    id: "res_torch_01",
    title: "PyTorch Beginner Guide: Tensors & Autograd",
    type: "Video",
    difficulty: "Beginner",
    estimatedTime: "2h 30m",
    estimatedHours: 2.5,
    skills: ["PyTorch", "Tensors"],
    recommendationScore: 96,
    url: "https://pytorch.org/tutorials/beginner/basics/intro.html",
    shortDescription: "Interactive introduction to tensor operations, CPU/GPU bridging, and computational graphs.",
    whyRecommended: {
      skillMatch: "High",
      difficultyFit: "Good",
      prerequisiteFit: "Ready",
      timeFit: "2.5 hours fits this week's plan.",
      summary: "This resource is recommended because PyTorch is a major missing skill in your target role pathway.",
    },
  },
  {
    id: "res_dl_01",
    title: "Deep Learning Specialization: Neural Networks",
    type: "Course",
    difficulty: "Intermediate",
    estimatedTime: "6h 00m",
    estimatedHours: 6.0,
    skills: ["Deep Learning", "Neural Networks"],
    recommendationScore: 94,
    url: "https://deeplearning.ai",
    shortDescription: "Structured video masterclass on forward propagation, vectorization, and backpropagation calculus.",
    whyRecommended: {
      skillMatch: "High",
      difficultyFit: "Good",
      prerequisiteFit: "Ready",
      timeFit: "6 hours matches active milestone budget.",
      summary: "Directly bridges your Deep Learning gap before unlocking PyTorch Fundamentals.",
    },
  },
  {
    id: "res_dl_02",
    title: "Micrograd: Neural Net & Autograd from Scratch",
    type: "Project",
    difficulty: "Intermediate",
    estimatedTime: "4h 30m",
    estimatedHours: 4.5,
    skills: ["Deep Learning", "Python"],
    recommendationScore: 98,
    url: "https://github.com/karpathy/micrograd",
    shortDescription: "Hands-on project implementing backpropagation over computational graphs in pure Python.",
    whyRecommended: {
      skillMatch: "High",
      difficultyFit: "Good",
      prerequisiteFit: "Ready",
      timeFit: "4.5 hours hands-on lab.",
      summary: "Provides strong hands-on proof of mastery for backpropagation and gradient calculation.",
    },
  },
  {
    id: "res_ocv_01",
    title: "OpenCV Core Image & Video Processing",
    type: "Course",
    difficulty: "Beginner",
    estimatedTime: "5h 00m",
    estimatedHours: 5.0,
    skills: ["OpenCV", "Image Processing"],
    recommendationScore: 91,
    url: "https://docs.opencv.org",
    shortDescription: "Transform color spaces, calculate Sobel gradients, and process live video stream feeds.",
    whyRecommended: {
      skillMatch: "High",
      difficultyFit: "Good",
      prerequisiteFit: "Ready",
      timeFit: "5 hours fits your schedule.",
      summary: "Prerequisite foundation needed prior to Object Detection and CNN vision architectures.",
    },
  },
  {
    id: "res_cnn_01",
    title: "CS231n: CNN Architectures & Feature Maps",
    type: "Course",
    difficulty: "Advanced",
    estimatedTime: "8h 00m",
    estimatedHours: 8.0,
    skills: ["Computer Vision", "CNNs"],
    recommendationScore: 95,
    url: "http://cs231n.stanford.edu/",
    shortDescription: "ResNet, receptive field arithmetic, transfer learning, and Grad-CAM visual explanations.",
    whyRecommended: {
      skillMatch: "High",
      difficultyFit: "Good",
      prerequisiteFit: "Ready",
      timeFit: "8 hours structured weekly milestone.",
      summary: "Core theoretical and practical pillar for Computer Vision Engineering.",
    },
  },
];
