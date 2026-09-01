import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const rawText = data.raw_text || data.extracted_background || "";
    const textLower = rawText.toLowerCase();

    let targetRole = "Computer Vision Engineer";
    if (textLower.includes("vision") || textLower.includes("cv") || textLower.includes("opencv")) {
      targetRole = "Computer Vision Engineer";
    } else if (textLower.includes("ml") || textLower.includes("machine learning")) {
      targetRole = "Machine Learning Engineer";
    } else if (textLower.includes("ai") || textLower.includes("genai") || textLower.includes("llm")) {
      targetRole = "AI Engineer (LLMs & GenAI)";
    } else if (textLower.includes("data scientist") || textLower.includes("data science")) {
      targetRole = "Data Scientist";
    } else if (textLower.includes("backend") || textLower.includes("fastapi")) {
      targetRole = "Backend Developer";
    } else if (textLower.includes("frontend") || textLower.includes("react")) {
      targetRole = "Frontend Developer";
    }

    const weeklyHours = data.weekly_study_hours || 12;
    const deadlineMonths = data.target_deadline_months || 6;
    const userId = data.user_id || `learner_${Date.now()}`;
    const fullName = data.full_name || "Learner";

    return NextResponse.json({
      user_id: userId,
      full_name: fullName,
      extracted_background: rawText || "Custom student intake profile",
      target_role_id: `role_${targetRole.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
      target_role_name: targetRole,
      weekly_study_hours: weeklyHours,
      target_deadline_months: deadlineMonths,
      preferred_learning_style: data.preferred_learning_style || "hands_on",
      skill_twin: {
        user_id: userId,
        skills: [
          { skill_id: "skill_python", skill_name: "Python", category: "Core", proficiency: 75, confidence_score: 80, verified: true },
          { skill_id: "skill_math", skill_name: "Linear Algebra", category: "Math", proficiency: 40, confidence_score: 45, verified: false },
          { skill_id: "skill_dl", skill_name: "Deep Learning", category: "Vision", proficiency: 30, confidence_score: 35, verified: false },
        ]
      },
      clarification_needed: false,
      follow_up_questions: [],
    });
  } catch (error: any) {
    console.error("[Profile Intake API Error]:", error);
    return NextResponse.json(
      { error: "Failed to parse intake profile" },
      { status: 500 }
    );
  }
}
