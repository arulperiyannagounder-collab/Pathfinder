import {
  demoRoadmapMilestones,
  demoRoadmapEdges,
  RoadmapMilestone,
  RoadmapEdge
} from "../demo-data/roadmap";

export async function getRoadmap(): Promise<{ milestones: RoadmapMilestone[]; edges: RoadmapEdge[] }> {
  return {
    milestones: demoRoadmapMilestones,
    edges: demoRoadmapEdges,
  };
}

export async function reportStruggle(milestoneId: string, reason: string): Promise<{
  success: boolean;
  remediationMilestone: RoadmapMilestone;
  updatedMilestones: RoadmapMilestone[];
}> {
  const target = demoRoadmapMilestones.find((m) => m.id === milestoneId);
  const remedId = `m_remed_${milestoneId}`;

  const remedMilestone: RoadmapMilestone = {
    id: remedId,
    title: "Diagnostic Remediation: Tensor Operations & NumPy Array Shapes",
    description: "Targeted interactive lab on multidimensional indexing, stride mechanics, and GPU tensor conversions.",
    status: "In Progress",
    progressPercent: 0,
    estimatedHours: 4,
    remainingHours: 4,
    skills: ["NumPy", "Tensor Basics"],
    prerequisites: ["NumPy & Vectorization"],
    recommendedResourceIds: ["res_num_01"],
    whatYouWillLearn: ["Tensor slicing", "Strides and memory layouts", "Broadcasting across batch dimensions"],
    isRemediation: true,
    remediationForNodeId: milestoneId,
    position: { x: 120, y: target ? target.position.y - 40 : 360 },
  };

  // Add if not already present
  if (!demoRoadmapMilestones.some((m) => m.id === remedId)) {
    demoRoadmapMilestones.push(remedMilestone);
    if (target) {
      target.status = "Needs Review";
      target.prerequisites.push("Diagnostic Remediation: Tensor Operations");
    }
  }

  return {
    success: true,
    remediationMilestone: remedMilestone,
    updatedMilestones: [...demoRoadmapMilestones],
  };
}
