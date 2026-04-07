import { normalizeGoalOrderState } from "@/lib/goals-order";
import type { Goal, GoalOrderState, GoalStorageEnvelope } from "@/types/goal";

const STORAGE_KEY = "doit.goals.v1";
const CURRENT_VERSION = 1;

export interface GoalsState {
  goals: Goal[];
  order: GoalOrderState;
}

/** Read goals+order from localStorage with recovery and normalization. */
export function loadGoalsState(): GoalsState {
  if (typeof window === "undefined") {
    return { goals: [], order: normalizeGoalOrderState([]) };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { goals: [], order: normalizeGoalOrderState([]) };
    }

    const envelope = JSON.parse(raw) as unknown;
    if (!isValidEnvelope(envelope)) {
      return { goals: [], order: normalizeGoalOrderState([]) };
    }

    return {
      goals: envelope.goals,
      order: normalizeGoalOrderState(envelope.goals, envelope.order),
    };
  } catch {
    return { goals: [], order: normalizeGoalOrderState([]) };
  }
}

/** Persist goals and order metadata to localStorage. */
export function saveGoalsState(goals: Goal[], order: GoalOrderState): void {
  if (typeof window === "undefined") return;

  const envelope: GoalStorageEnvelope = {
    version: CURRENT_VERSION,
    goals,
    order: normalizeGoalOrderState(goals, order),
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(envelope));
}

function isValidEnvelope(value: unknown): value is GoalStorageEnvelope {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;

  if (v.version !== CURRENT_VERSION || !Array.isArray(v.goals)) return false;

  // `order` is optional for backward compatibility and normalized on read.
  return true;
}
