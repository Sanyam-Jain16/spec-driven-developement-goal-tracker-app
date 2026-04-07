"use client";

import { useEffect, useMemo, useState } from "react";
import GoalColumns from "@/components/goal/goal-columns";
import AddGoalDialog from "@/components/goal/add-goal-dialog";
import {
  appendUnique,
  moveById,
  moveItem,
  normalizeGoalOrderState,
  removeId,
} from "@/lib/goals-order";
import { selectActiveGoals, selectCompletedGoals } from "@/lib/goals-selectors";
import { loadGoalsState, saveGoalsState } from "@/lib/goals-storage";
import { Button } from "@/components/ui/button";
import type { CreateGoalPayload, Goal, GoalOrderState } from "@/types/goal";

export default function Home() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [order, setOrder] = useState<GoalOrderState>(
    normalizeGoalOrderState([]),
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const persisted = loadGoalsState();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGoals(persisted.goals);
    setOrder(persisted.order);
  }, []);

  useEffect(() => {
    saveGoalsState(goals, order);
  }, [goals, order]);

  const activeGoals = useMemo(
    () => selectActiveGoals(goals, order),
    [goals, order],
  );
  const completedGoals = useMemo(
    () => selectCompletedGoals(goals, order),
    [goals, order],
  );

  function handleCreate(payload: CreateGoalPayload) {
    const newGoal: Goal = {
      id: `goal_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: payload.title.trim(),
      endDate: payload.endDate,
      status: "active",
      createdAt: new Date().toISOString(),
      completedAt: null,
    };

    setGoals((prev) => [...prev, newGoal]);

    setOrder((prev) => ({
      ...prev,
      active: appendUnique(prev.active, newGoal.id),
      completed: removeId(prev.completed, newGoal.id),
    }));

    setDialogOpen(false);
  }

  function handleComplete(id: string) {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              status: "completed",
              completedAt: new Date().toISOString(),
            }
          : goal,
      ),
    );

    setOrder((prev) => ({
      ...prev,
      active: removeId(prev.active, id),
      completed: appendUnique(removeId(prev.completed, id), id),
    }));
  }

  function handleDelete(id: string) {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));

    setOrder((prev) => ({
      ...prev,
      active: removeId(prev.active, id),
      completed: removeId(prev.completed, id),
    }));
  }

  function handleReorderActive(from: number, to: number) {
    const baseIds = activeGoals.map((goal) => goal.id);
    const nextActive = moveItem(baseIds, from, to);

    if (nextActive === baseIds) return;

    setOrder((prev) => ({
      ...prev,
      active: nextActive,
      manualActive: true,
    }));
  }

  function handleReorderCompleted(from: number, to: number) {
    const baseIds = completedGoals.map((goal) => goal.id);
    const nextCompleted = moveItem(baseIds, from, to);

    if (nextCompleted === baseIds) return;

    setOrder((prev) => ({
      ...prev,
      completed: nextCompleted,
      manualCompleted: true,
    }));
  }

  function handleMoveActive(id: string, direction: "up" | "down") {
    const baseIds = activeGoals.map((goal) => goal.id);
    const nextActive = moveById(baseIds, id, direction);

    if (nextActive === baseIds) return;

    setOrder((prev) => ({
      ...prev,
      active: nextActive,
      manualActive: true,
    }));
  }

  function handleMoveCompleted(id: string, direction: "up" | "down") {
    const baseIds = completedGoals.map((goal) => goal.id);
    const nextCompleted = moveById(baseIds, id, direction);

    if (nextCompleted === baseIds) return;

    setOrder((prev) => ({
      ...prev,
      completed: nextCompleted,
      manualCompleted: true,
    }));
  }

  return (
    <main className="min-h-screen bg-doit-neutral-light px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-doit-text-dark sm:text-3xl">
            Doit
          </h1>
          <Button onClick={() => setDialogOpen(true)} aria-label="Add new goal">
            + Add Goal
          </Button>
        </header>

        <GoalColumns
          activeGoals={activeGoals}
          completedGoals={completedGoals}
          onComplete={handleComplete}
          onDelete={handleDelete}
          onReorderActive={handleReorderActive}
          onReorderCompleted={handleReorderCompleted}
          onMoveActive={handleMoveActive}
          onMoveCompleted={handleMoveCompleted}
        />

        <AddGoalDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          onCreate={handleCreate}
        />
      </div>
    </main>
  );
}
