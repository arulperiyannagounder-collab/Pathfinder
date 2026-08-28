export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export async function sendAssistantMessage(message: string): Promise<string> {
  const q = message.toLowerCase();

  if (q.includes("why is pytorch locked") || q.includes("locked")) {
    return "PyTorch is currently locked because Deep Learning Foundations is a prerequisite in your roadmap. You have completed Python and NumPy, so Deep Learning is the next major milestone to finish before entering PyTorch.";
  }

  if (q.includes("what should i focus on") || q.includes("this week")) {
    return "This week, focus on finishing your Deep Learning forward propagation and backpropagation modules (estimated 7 hours remaining). Once done, PyTorch Fundamentals will automatically unlock.";
  }

  if (q.includes("4 months") || q.includes("finish") || q.includes("timeline")) {
    return "At your current pace of 8 hours/week, your 6-month goal is completely feasible. If you increase to 12 hours/week, your projected completion accelerates from 24 weeks to approximately 16 weeks (4 months).";
  }

  if (q.includes("linear algebra") || q.includes("math")) {
    return "Linear algebra is essential because image convolutions, tensor operations, and backpropagation gradients are represented as matrices in Computer Vision models.";
  }

  if (q.includes("biggest skill gap") || q.includes("gap")) {
    return "Your primary skill gap is PyTorch (70% gap) followed closely by Deep Learning (60% gap) and OpenCV (65% gap). Your current roadmap is optimized to tackle these sequentially.";
  }

  return `Based on your active roadmap towards Computer Vision Engineer, you are currently 62% through Deep Learning Foundations with 46% overall career readiness. Keep progressing to unlock PyTorch!`;
}
