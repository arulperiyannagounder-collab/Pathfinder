import { demoSkills, demoPriorityGaps, SkillComparison } from "../demo-data/skills";

export async function getSkillComparisons(): Promise<SkillComparison[]> {
  return demoSkills;
}

export async function getPriorityGaps(): Promise<SkillComparison[]> {
  return demoPriorityGaps;
}
