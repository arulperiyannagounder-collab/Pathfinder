import { demoResources, LearningResource } from "../demo-data/resources";

export async function getRecommendations(milestoneId?: string): Promise<LearningResource[]> {
  if (!milestoneId) return demoResources;
  return demoResources;
}
