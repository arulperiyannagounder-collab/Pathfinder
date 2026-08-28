import { demoActivities, demoWeeklyGoals, ActivityItem, WeeklyGoalItem } from "../demo-data/activity";

export async function getActivityTimeline(): Promise<ActivityItem[]> {
  return demoActivities;
}

export async function getWeeklyGoals(): Promise<WeeklyGoalItem[]> {
  return demoWeeklyGoals;
}
