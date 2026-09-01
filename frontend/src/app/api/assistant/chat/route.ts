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

    // If Gemini API Key is available, invoke Google Gemini via REST API
    if (apiKey) {
      const systemInstruction = `You are PathFinder Copilot — an expert, friendly AI mentor, tutor, and full-stack technical learning guide for student "${learnerName}".

Active Student Context:
- Target Career Role: ${role}
- Overall Career Readiness Score: ${Math.round(readiness)}%
- Active Learning Milestone: ${currentMilestone}
- Priority Skill Gaps: ${criticalGaps.length > 0 ? criticalGaps.join(", ") : "Core Foundations"}
- Weekly Study Commitment: ${weeklyHours} hrs/week

Instructions:
1. Provide accurate, clear, engaging, and interactive guidance for ANY technical concept (Computer Vision, Machine Learning, Deep Learning, PyTorch, Math/Linear Algebra, Web Dev, Python, DSA, System Architecture, etc.).
2. You can understand and converse naturally in English, Tanglish (Tamil in English script), or Tamil if the student speaks in Tanglish.
3. Greet warmly and naturally when they say "hi" or "hello", acknowledge their role (${role}), and invite them to explore or ask any question.
4. Explain difficult math and deep learning concepts simply with clear intuition, examples, and neat Markdown formatting.
5. Ground roadmap advice directly in their DAG, explaining prerequisites clearly.`;

      // Build valid alternating conversation history for Gemini API
      const validContents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(conversation_history)) {
        for (const item of conversation_history.slice(-8)) {
          if (!item.content || typeof item.content !== "string") continue;
          const r: "user" | "model" = item.role === "assistant" || item.role === "model" ? "model" : "user";
          
          // Gemini requires first content to be user
          if (validContents.length === 0 && r === "model") {
            continue;
          }
          // Avoid consecutive same roles
          if (validContents.length > 0 && validContents[validContents.length - 1].role === r) {
            validContents[validContents.length - 1].parts[0].text += `\n${item.content}`;
          } else {
            validContents.push({ role: r, parts: [{ text: item.content }] });
          }
        }
      }

      // Ensure current message is appended as user
      if (validContents.length > 0 && validContents[validContents.length - 1].role === "user") {
        if (validContents[validContents.length - 1].parts[0].text !== message) {
          validContents[validContents.length - 1].parts[0].text += `\n${message}`;
        }
      } else {
        validContents.push({ role: "user", parts: [{ text: message }] });
      }

      const modelCandidates = [
        "gemini-2.5-flash",
        "gemini-2.0-flash",
        "gemini-1.5-flash",
        "gemini-1.5-pro",
      ];

      for (const model of modelCandidates) {
        try {
          const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                system_instruction: {
                  parts: [{ text: systemInstruction }],
                },
                contents: validContents,
              }),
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
          } else {
            const errData = await geminiRes.text();
            console.warn(`[Gemini API HTTP ${geminiRes.status}] model ${model}:`, errData);
          }
        } catch (err) {
          console.warn(`[Gemini API Error] model ${model}:`, err);
        }
      }
    }

    // Dynamic, intelligent, context-grounded fallback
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

  // Greetings & Friendly check-ins
  if (
    q === "hi" ||
    q === "hello" ||
    q === "hey" ||
    q === "vanakkam" ||
    q.startsWith("hi ") ||
    q.startsWith("hello ") ||
    q.startsWith("hey ")
  ) {
    return `Hello ${context.learnerName}! 👋 Vanakkam! I am your AI Mission Control Copilot.\n\nYou are currently preparing for **${context.role}** with **${Math.round(context.readiness)}% Career Readiness**.\nYour active focus milestone is **"${context.currentMilestone}"**.\n\nHow can I help you today? Here are some things you can ask me:\n- 💡 **Concepts & Math:** *"Why do I need Linear Algebra & SVD?"* or *"Explain Backpropagation intuitively"*\n- 🗺️ **Roadmap & Dependencies:** *"Why is PyTorch locked?"* or *"What are my biggest skill gaps?"*\n- ⏱️ **Timeline & Acceleration:** *"Can I finish in 3 months with 14 hrs/week?"*\n- 💻 **Coding & Debugging:** Ask any Python, NumPy, PyTorch, or OpenCV questions!`;
  }

  // Linear Algebra / Math
  if (q.includes("linear algebra") || q.includes("math") || q.includes("svd")) {
    return `**Linear Algebra & SVD** are fundamental pillars for **${context.role}**:\n\n1. **Tensors & Images:** Every image or video frame is treated as a multidimensional tensor ($H \\times W \\times C$). Convolutions and feature filtering are pure matrix operations.\n2. **Neural Network Forward & Backward Passes:** Fully connected layers ($y = Wx + b$) and attention mechanisms in Vision Transformers rely heavily on matrix multiplication and transpose operations.\n3. **Singular Value Decomposition (SVD):** SVD helps compress high-dimensional feature spaces and reconstruct low-rank approximations, essential for real-time edge device inference.\n\nMastering this milestone prevents tensor shape mismatch bugs in your upcoming PyTorch labs!`;
  }

  // PyTorch or Locked milestones
  if (q.includes("pytorch") || q.includes("locked") || q.includes("unlock") || q.includes("prereq")) {
    return `Milestones in PathFinder are modeled as a **topological dependency DAG**.\n\n**PyTorch** is locked because it depends on verified competencies in **NumPy vectorization** and **Deep Learning backpropagation fundamentals** first.\n\nOnce you complete and verify **${context.currentMilestone}**, the system will automatically unlock the PyTorch milestone on your roadmap!`;
  }

  // Timeline & study hours
  if (
    q.includes("finish") ||
    q.includes("month") ||
    q.includes("week") ||
    q.includes("time") ||
    q.includes("timeline") ||
    q.includes("schedule") ||
    q.includes("hours")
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
    return `**Backpropagation** is the core algorithm used to train neural networks via the calculus chain rule:\n\n1. **Forward Pass:** Input features pass through layers to produce predictions $\\hat{y}$ and compute loss $L(y, \\hat{y})$.\n2. **Backward Pass:** Gradients of the loss with respect to each weight matrix ($\\frac{\\partial L}{\\partial W}$) are computed recursively from the output layer back to the input.\n3. **Weight Update:** Optimizers (SGD, Adam) adjust weights: $W \\leftarrow W - \\alpha \\nabla_W L$.\n\nIn PyTorch, calling \`loss.backward()\` generates this computational graph automatically!`;
  }

  // What should I focus on / skill gaps
  if (q.includes("focus") || q.includes("next") || q.includes("gap") || q.includes("start") || q.includes("today")) {
    return `Right now, your priority milestone is: **${context.currentMilestone}**.\n\nRecommended next steps:\n1. 📖 Review the curated resources in the Resource Explorer for ${context.criticalGaps[0] || "Foundations"}.\n2. 🧪 Complete the hands-on coding lab.\n3. 📤 Submit evidence in the Milestone Drawer to elevate your Career Readiness from **${Math.round(context.readiness)}%**!`;
  }

  // General fallback
  return `I am actively tracking your journey toward **${context.role}** (current readiness: **${Math.round(context.readiness)}%**).\n\nRegarding *"${userMessage}"*:\nFeel free to ask for deep technical explanations, code walkthroughs, prerequisite explanations, or schedule simulations. What specific topic would you like to explore?`;
}
