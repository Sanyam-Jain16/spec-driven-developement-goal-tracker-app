import { normalizeGoalOrderState } from "@/lib/goals-order";
import { calcDaysLeft, isUrgent } from "@/lib/date-utils";
import type { Goal, GoalOrderState, GoalViewModel } from "@/types/goal";

/** Enrich a persisted Goal with derived display fields. */
function toViewModel(goal: Goal): GoalViewModel {
  const daysLeft = calcDaysLeft(goal.endDate);
  return {
    ...goal,
    daysLeft,
    isUrgent: goal.status === "active" ? isUrgent(daysLeft) : false,
  };
}

function sortActiveByUrgency(items: GoalViewModel[]): GoalViewModel[] {
  return [...items].sort((a, b) => {
    if (a.daysLeft !== b.daysLeft) return a.daysLeft - b.daysLeft;
    return a.createdAt < b.createdAt ? -1 : 1;
  });
}

function sortCompletedByRecent(items: GoalViewModel[]): GoalViewModel[] {
  return [...items].sort((a, b) => {
    if (!a.completedAt || !b.completedAt) return 0;
    return a.completedAt > b.completedAt ? -1 : 1;
  });
}

function orderByIds(
  items: GoalViewModel[],
  orderedIds: string[],
): GoalViewModel[] {
  const byId = new Map(items.map((item) => [item.id, item]));
  const ordered = orderedIds
    .map((id) => byId.get(id))
    .filter((item): item is GoalViewModel => Boolean(item));

  const missing = items.filter((item) => !orderedIds.includes(item.id));
  return [...ordered, ...missing];
}

/**
 * Returns active goals in hybrid ordering mode:
 * - urgency order before first manual reorder
 * - stored manual order after manualActive is true
 */
export function selectActiveGoals(
  goals: Goal[],
  orderState?: GoalOrderState,
): GoalViewModel[] {
  const active = goals.filter((g) => g.status === "active").map(toViewModel);
  const normalized = normalizeGoalOrderState(goals, orderState);

  if (!normalized.manualActive) {
    return sortActiveByUrgency(active);
  }

  return orderByIds(active, normalized.active);
}

/**
 * Returns completed goals in hybrid ordering mode:
 * - default recent-completion order before manual reorder
 * - stored manual order after manualCompleted is true
 */
export function selectCompletedGoals(
  goals: Goal[],
  orderState?: GoalOrderState,
): GoalViewModel[] {
  const completed = goals
    .filter((g) => g.status === "completed")
    .map(toViewModel);
  const normalized = normalizeGoalOrderState(goals, orderState);

  if (!normalized.manualCompleted) {
    return sortCompletedByRecent(completed);
  }

  return orderByIds(completed, normalized.completed);
}
