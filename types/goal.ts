/**
 * Goal domain types and storage schema contracts.
 * Derived fields (daysLeft, isUrgent) are computed at render time and never persisted.
 */

export type GoalStatus = "active" | "completed";

/** Persisted goal entity. `daysLeft` and `isUrgent` are derived at read time. */
export interface Goal {
  id: string;
  title: string;
  /** ISO local date string: yyyy-MM-dd */
  endDate: string;
  status: GoalStatus;
  /** ISO timestamp */
  createdAt: string;
  /** ISO timestamp – null when status is "active" */
  completedAt: string | null;
}

export interface GoalOrderState {
  active: string[];
  completed: string[];
  manualActive: boolean;
  manualCompleted: boolean;
}

/** Envelope stored in localStorage under the key `doit.goals.v1` */
export interface GoalStorageEnvelope {
  version: 1;
  goals: Goal[];
  order: GoalOrderState;
}

/** Goal enriched with derived display fields for rendering */
export interface GoalViewModel extends Goal {
  daysLeft: number;
  isUrgent: boolean;
}

/** Payload for creating a new goal */
export interface CreateGoalPayload {
  title: string;
  /** yyyy-MM-dd */
  endDate: string;
}
