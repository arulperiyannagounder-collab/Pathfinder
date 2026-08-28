import { demoLearner, LearnerProfile } from "../demo-data/learner";
import { demoRoles, CareerRole } from "../demo-data/roles";

export async function getProfile(): Promise<LearnerProfile> {
  // Simulates instant or async retrieval
  return demoLearner;
}

export async function updateProfile(partial: Partial<LearnerProfile>): Promise<LearnerProfile> {
  Object.assign(demoLearner, partial);
  return demoLearner;
}

export async function getRoles(): Promise<CareerRole[]> {
  return demoRoles;
}
