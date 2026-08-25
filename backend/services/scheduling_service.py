from typing import List, Dict, Any

class SchedulingService:
    """
    Computes time-aware timeline milestones, weekly pace, and deadline feasibility.
    """
    @staticmethod
    def calculate_timeline(
        milestones: List[Dict[str, Any]],
        weekly_hours: float = 10.0,
        target_deadline_months: int = 6
    ) -> Dict[str, Any]:
        if weekly_hours <= 0:
            weekly_hours = 1.0

        current_cumulative_hours = 0.0
        scheduled_milestones = []

        for m in milestones:
            hours = float(m.get("estimated_hours", 10.0))
            start_week = current_cumulative_hours / weekly_hours
            end_week = (current_cumulative_hours + hours) / weekly_hours
            current_cumulative_hours += hours

            scheduled_milestones.append({
                "node_id": m.get("node_id", m.get("id")),
                "title": m.get("title"),
                "estimated_hours": hours,
                "estimated_week_start": round(start_week, 1),
                "estimated_week_end": round(end_week, 1),
                "status": m.get("status", "LOCKED")
            })

        total_weeks = current_cumulative_hours / weekly_hours
        available_weeks = target_deadline_months * 4.33

        feasibility = "ON_TRACK"
        if total_weeks > available_weeks * 1.25:
            feasibility = "INFEASIBLE"
        elif total_weeks > available_weeks:
            feasibility = "AT_RISK"
        elif total_weeks <= available_weeks * 0.75:
            feasibility = "ACCELERATED"

        return {
            "total_estimated_hours": round(current_cumulative_hours, 1),
            "weekly_hours": weekly_hours,
            "estimated_weeks": round(total_weeks, 1),
            "target_deadline_months": target_deadline_months,
            "available_weeks": round(available_weeks, 1),
            "feasibility_status": feasibility,
            "milestone_schedule": scheduled_milestones
        }

scheduling_service = SchedulingService()
