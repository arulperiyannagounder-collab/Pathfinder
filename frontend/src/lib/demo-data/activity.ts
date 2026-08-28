export interface ActivityItem {
  id: string;
  timeframe: string;
  title: string;
  type: "quiz" | "milestone" | "resource" | "struggle" | "evidence";
  description?: string;
}

export interface WeeklyGoalItem {
  id: string;
  title: string;
  completed: boolean;
  estimatedHours: number;
}

export const demoActivities: ActivityItem[] = [
  {
    id: "act_01",
    timeframe: "Today",
    title: "Started Deep Learning Foundations",
    type: "milestone",
    description: "Begun forward pass & backpropagation modules.",
  },
  {
    id: "act_02",
    timeframe: "Yesterday",
    title: "Completed ML Fundamentals Quiz (Score: 84%)",
    type: "quiz",
    description: "Verified bias-variance tradeoff and evaluation metrics.",
  },
  {
    id: "act_03",
    timeframe: "2 days ago",
    title: "Finished NumPy Revision & Matrix Labs",
    type: "evidence",
    description: "Completed 25 vectorized broadcasting challenge exercises.",
  },
];

export const demoWeeklyGoals: WeeklyGoalItem[] = [
  { id: "wg_01", title: "NumPy revision & matrix operations", completed: true, estimatedHours: 2.0 },
  { id: "wg_02", title: "ML fundamentals diagnostic quiz", completed: true, estimatedHours: 2.0 },
  { id: "wg_03", title: "Deep Learning forward/backprop lesson", completed: false, estimatedHours: 2.5 },
  { id: "wg_04", title: "PyTorch tensor introduction lab", completed: false, estimatedHours: 1.5 },
];
