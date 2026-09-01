export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface AssistantGroundedContext {
  target_role_name?: string;
  readiness_score?: number;
  current_milestone?: string;
  weekly_hours?: number;
  learner_name?: string;
  critical_gaps?: string[];
}

export async function sendAssistantMessage(
  message: string,
  context?: AssistantGroundedContext
): Promise<string> {
  const role = context?.target_role_name || "Computer Vision & Edge AI Engineer";
  const readiness = context?.readiness_score ?? 54;
  const currentMilestone = context?.current_milestone || "Linear Algebra & SVD Foundations";
  const weeklyHours = context?.weekly_hours ?? 14;
  const learnerName = context?.learner_name || "Learner";

  const q = message.toLowerCase().trim();

  // Greetings
  if (
    q === "hi" ||
    q === "hello" ||
    q === "hey" ||
    q.startsWith("hi ") ||
    q.startsWith("hello ")
  ) {
    return `Hello ${learnerName}! 👋 I am your Mission Control Learning Assistant.\n\nYou are actively tracking progress towards **${role}** with **${Math.round(readiness)}% Career Readiness**.\nYour current focus milestone is **"${currentMilestone}"**.\n\nAsk me anything about your roadmap, coding syntax, math concepts, or why specific milestones were recommended!`;
  }

  // Linear algebra & math
  if (q.includes("linear algebra") || q.includes("math") || q.includes("svd")) {
    return `**Linear Algebra & SVD** are essential for **${role}** because:\n\n1. **Tensors & Images:** Image data, feature filters, and convolution kernels are represented as multidimensional matrices.\n2. **Matrix Operations:** Weight matrices ($W$), forward passes ($Wx + b$), and backpropagation gradients rely directly on matrix algebra.\n3. **Dimensionality Reduction:** Techniques like SVD and PCA compress high-dimensional feature maps for real-time edge performance.`;
  }

  // PyTorch & locked milestones
  if (q.includes("pytorch") || q.includes("locked") || q.includes("unlock")) {
    return `**PyTorch** is structured downstream in your topological DAG. It requires verified fundamentals in NumPy array vectorization and Deep Learning backpropagation before advancing. Completing **${currentMilestone}** will unlock it!`;
  }

  // Timeline & Pace
  if (
    q.includes("4 months") ||
    q.includes("finish") ||
    q.includes("timeline") ||
    q.includes("schedule") ||
    q.includes("weeks") ||
    q.includes("hours")
  ) {
    const estWeeks = Math.round(120 / Math.max(1, weeklyHours));
    return `At your scheduled pace of **${weeklyHours} hours/week**, your projected completion is approximately **${estWeeks} weeks (~${(estWeeks / 4.3).toFixed(1)} months)**. You can simulate increasing study hours in the What-If Simulator modal to accelerate completion!`;
  }

  // What to focus on
  if (q.includes("focus") || q.includes("this week") || q.includes("what should i do")) {
    return `This week, prioritize finishing your active milestone: **${currentMilestone}** (estimated 4–6 hours remaining). Completing the conceptual check and verified coding lab will advance your career readiness toward ${Math.round(readiness + 12)}%.`;
  }

  // Skill gaps
  if (q.includes("biggest skill gap") || q.includes("gap") || q.includes("weakness")) {
    return `Your primary focus areas include **${currentMilestone}** and **Hands-on Model Architecture**. Your curriculum is sequentially optimized to bridge these gaps deterministically.`;
  }

  // Default intelligent contextual reply
  return `I am actively tracking your **${role}** roadmap (current readiness: **${Math.round(readiness)}%**, active milestone: **${currentMilestone}**).\n\nRegarding *"${message}"*:\nFeel free to ask for concept explanations, code debugging, prerequisite breakdowns, or schedule calibration!`;
}
