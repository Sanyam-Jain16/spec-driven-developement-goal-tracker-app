import type { Goal, GoalOrderState, GoalStatus } from "@/types/goal";

interface GoalOrderInput {
  active?: string[];
  completed?: string[];
  manualActive?: boolean;
  manualCompleted?: boolean;
}

function uniqueIds(ids: string[]): string[] {
  return Array.from(new Set(ids));
}

function getIdsByStatus(goals: Goal[], status: GoalStatus): string[] {
  return goals.filter((goal) => goal.status === status).map((goal) => goal.id);
}

function normalizeListOrder(
  requested: string[],
  allowedIds: Set<string>,
  canonicalIds: string[],
): string[] {
  const normalized = uniqueIds(requested).filter((id) => allowedIds.has(id));
  const missing = canonicalIds.filter((id) => !normalized.includes(id));
  return [...normalized, ...missing];
}

export function normalizeGoalOrderState(
  goals: Goal[],
  input?: GoalOrderInput,
): GoalOrderState {
  const activeIds = getIdsByStatus(goals, "active");
  const completedIds = getIdsByStatus(goals, "completed");

  const requestedActive = input?.active ?? [];
  const requestedCompleted = input?.completed ?? [];

  return {
    active: normalizeListOrder(requestedActive, new Set(activeIds), activeIds),
    completed: normalizeListOrder(
      requestedCompleted,
      new Set(completedIds),
      completedIds,
    ),
    manualActive: Boolean(input?.manualActive),
    manualCompleted: Boolean(input?.manualCompleted),
  };
}

export function moveItem(ids: string[], from: number, to: number): string[] {
  if (
    from < 0 ||
    to < 0 ||
    from >= ids.length ||
    to >= ids.length ||
    from === to
  ) {
    return ids;
  }

  const next = [...ids];
  const [moved] = next.splice(from, 1);
  if (!moved) return ids;
  next.splice(to, 0, moved);
  return next;
}

export function removeId(ids: string[], id: string): string[] {
  return ids.filter((item) => item !== id);
}

export function appendUnique(ids: string[], id: string): string[] {
  if (ids.includes(id)) return ids;
  return [...ids, id];
}

export function moveById(
  ids: string[],
  id: string,
  direction: "up" | "down",
): string[] {
  const index = ids.indexOf(id);
  if (index < 0) return ids;

  const target = direction === "up" ? index - 1 : index + 1;
  return moveItem(ids, index, target);
}
