import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      message = "",
      user_id = "demo_learner",
      grounded_context = {},
      conversation_history = [],
    } = body;

    const role = grounded_context.target_role_name || "Computer Vision & Edge AI Engineer";
    const readiness = grounded_context.readiness_score ?? 54;
    const currentMilestone = grounded_context.current_milestone || "Linear Algebra & Foundations";
    const criticalGaps = grounded_context.critical_gaps || [];
    const weeklyHours = grounded_context.weekly_hours ?? 14;
    const learnerName = grounded_context.learner_name || "Learner";

    const apiKey =
      process.env.GEMINI_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
      "";

    // If Gemini API Key is available, invoke Google Gemini 2.5/1.5 Flash via REST API
    if (apiKey) {
      const systemInstruction = `You are PathFinder Copilot — an expert AI learning coach, technical mentor, and tutor for student ${learnerName}.

Active Student Context:
- Target Career Role: ${role}
- Overall Career Readiness Score: ${Math.round(readiness)}%
- Active Learning Milestone: ${currentMilestone}
- Priority Skill Gaps: ${criticalGaps.length > 0 ? criticalGaps.join(", ") : "Core Foundations"}
- Weekly Study Commitment: ${weeklyHours} hrs/week

Instructions:
1. Provide accurate, clear, and encouraging guidance for ANY technical concept (Computer Vision, Machine Learning, Deep Learning, PyTorch, Math/Linear Algebra, Web Dev, Python, DSA, etc.).
2. When answering roadmap or prerequisite questions, ground your explanation in their active role (${role}) and progress.
3. If they say a short greeting (like "hi", "hello"), greet them warmly by name, acknowledge their progress towards ${role}, and invite them to ask any question or get study tips!
4. Use neat Markdown formatting with bold text, bullet points, and code snippets when helpful.`;

      const historyFormatted = conversation_history
        .slice(-6)
        .map((h: { role: string; content: string }) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }],
        }));

      const contents = [
        ...historyFormatted,
        {
          role: "user",
          parts: [{ text: `${systemInstruction}\n\nUser Question: ${message}` }],
        },
      ];

      const modelCandidates = ["gemini-2.5-flash", "gemini-1.5-flash", "gemini-pro"];

      for (const model of modelCandidates) {
        try {
          const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ contents }),
            }
          );

          if (geminiRes.ok) {
            const data = await geminiRes.json();
            const replyText =
              data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            if (replyText.trim()) {
              return NextResponse.json({
                reply: replyText.trim(),
                grounded_context: {
                  target_role_name: role,
                  readiness_score: readiness,
                  current_milestone: currentMilestone,
                  weekly_hours: weeklyHours,
                },
                suggested_actions: [
                  { label: "Run What-If Simulation", action: "open_simulator" },
                  { label: "Inspect Active Milestone", action: "open_milestone" },
                  { label: "View Prerequisite DAG", action: "view_graph" },
                ],
              });
            }
          }
        } catch (err) {
          console.warn(`[Gemini API] Failed with model ${model}:`, err);
        }
      }
    }

    // Intelligent, context-grounded fallback when no API key or network fails
    const reply = generateContextualReply(message, {
      role,
      readiness,
      currentMilestone,
      weeklyHours,
      learnerName,
      criticalGaps,
    });

    return NextResponse.json({
      reply,
      grounded_context: {
        target_role_name: role,
        readiness_score: readiness,
        current_milestone: currentMilestone,
        weekly_hours: weeklyHours,
      },
      suggested_actions: [
        { label: "Run What-If Simulation", action: "open_simulator" },
        { label: "Inspect Current Milestone", action: "open_milestone" },
        { label: "View Prerequisite DAG", action: "view_graph" },
      ],
    });
  } catch (error: any) {
    console.error("[Assistant API Route Error]:", error);
    return NextResponse.json(
      {
        reply:
          "I'm here to assist your learning journey! Ask me about your roadmap, prerequisites, or coding concepts.",
        grounded_context: {},
        suggested_actions: [],
      },
      { status: 200 }
    );
  }
}

function generateContextualReply(
  userMessage: string,
  context: {
    role: string;
    readiness: number;
    currentMilestone: string;
    weeklyHours: number;
    learnerName: string;
    criticalGaps: string[];
  }
): string {
  const q = userMessage.toLowerCase().trim();

  // Greetings
  if (
    q === "hi" ||
    q === "hello" ||
    q === "hey" ||
    q.startsWith("hi ") ||
    q.startsWith("hello ")
  ) {
    return `Hello ${context.learnerName}! 👋 I am your AI Mission Control Assistant.\n\nYou are currently targeting **${context.role}** with **${Math.round(context.readiness)}% Career Readiness**.\nYour active focus milestone is **"${context.currentMilestone}"**.\n\nHow can I help you today? You can ask me:\n- Technical explanations (e.g. *"Why do I need Linear Algebra?"* or *"Explain Backpropagation"*)\n- Milestone & roadmap guidance (e.g. *"Why is PyTorch locked?"*)\n- Pace & timeline planning (e.g. *"Can I finish in 3 months with 14 hrs/week?"*)`;
  }

  // Linear Algebra / Math
  if (q.includes("linear algebra") || q.includes("math") || q.includes("svd")) {
    return `**Linear Algebra & SVD** are foundational for **${context.role}** because:\n\n1. **Tensors & Images:** Images and video frames are multidimensional matrices. Image filtering, transformations, and embeddings rely on matrix multiplication.\n2. **Neural Network Layers:** Fully connected layers ($y = Wx + b$) and self-attention in Vision Transformers are matrix multiplications.\n3. **Decomposition:** Singular Value Decomposition (SVD) and PCA reduce feature dimensions for real-time edge inference.\n\nMastering this milestone prevents tensor shape bugs in downstream PyTorch labs!`;
  }

  // PyTorch or Locked milestones
  if (q.includes("pytorch") || q.includes("locked") || q.includes("prereq")) {
    return `Milestones in PathFinder are structured as a **topological dependency DAG**.\n\n**PyTorch** requires verified competencies in **NumPy vectorization** and **Deep Learning backpropagation fundamentals** first. Completing your current milestone (**${context.currentMilestone}**) will verify your prerequisite readiness and automatically unlock the next phase!`;
  }

  // Timeline & study hours
  if (
    q.includes("finish") ||
    q.includes("month") ||
    q.includes("week") ||
    q.includes("time") ||
    q.includes("timeline") ||
    q.includes("schedule")
  ) {
    const totalRemainingHours = 120;
    const estWeeks = Math.round(totalRemainingHours / Math.max(1, context.weeklyHours));
    return `At your current commitment of **${context.weeklyHours} hrs/week**, you are projected to reach 100% readiness in approximately **${estWeeks} weeks (~${(estWeeks / 4.3).toFixed(1)} months)**.\n\n💡 *Tip:* You can test increasing your study hours in the **What-If Simulator** modal on your dashboard to see real-time timeline acceleration!`;
  }

  // Backpropagation / Deep Learning concepts
  if (
    q.includes("backprop") ||
    q.includes("neural") ||
    q.includes("gradient") ||
    q.includes("loss")
  ) {
    return `**Backpropagation** is the core algorithm used to train neural networks via the chain rule of calculus:\n\n1. **Forward Pass:** Input data flows through network layers to generate predictions and calculate the loss function $L$.\n2. **Backward Pass:** We compute the gradient of the loss with respect to each weight matrix ($\\frac{\\partial L}{\\partial W}$) using reverse-mode differentiation.\n3. **Weight Update:** An optimizer (e.g. Adam or SGD) updates weights: $W \\leftarrow W - \\alpha \\cdot \\nabla L$.\n\nIn your upcoming PyTorch milestone, \`loss.backward()\` automates this entire gradient graph!`;
  }

  // What should I focus on
  if (q.includes("focus") || q.includes("next") || q.includes("start") || q.includes("today")) {
    return `Right now, focus on your active milestone: **${context.currentMilestone}**.\n\nKey steps to complete today:\n1. Review the conceptual knowledge check for ${context.criticalGaps[0] || "Foundations"}.\n2. Complete the hands-on verification lab.\n3. Submit your evidence in the Milestone Drawer to boost your Career Readiness score!`;
  }

  // General fallback
  return `I am actively tracking your **${context.role}** roadmap (current readiness: **${Math.round(context.readiness)}%**).\n\nRegarding your query about *"${userMessage}"*:\nFeel free to ask for coding tutorials, concept breakdowns, prerequisite walkthroughs, or timeline adjustments. I'm here to support your study goals!`;
}
