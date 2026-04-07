"use client";

import { useEffect, useRef, useState } from "react";
import Sortable from "sortablejs";
import GoalCard from "@/components/goal/goal-card";
import type { GoalViewModel } from "@/types/goal";

interface GoalColumnsProps {
  activeGoals: GoalViewModel[];
  completedGoals: GoalViewModel[];
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onReorderActive: (from: number, to: number) => void;
  onReorderCompleted: (from: number, to: number) => void;
  onMoveActive: (id: string, direction: "up" | "down") => void;
  onMoveCompleted: (id: string, direction: "up" | "down") => void;
}

export default function GoalColumns({
  activeGoals,
  completedGoals,
  onComplete,
  onDelete,
  onReorderActive,
  onReorderCompleted,
  onMoveActive,
  onMoveCompleted,
}: GoalColumnsProps) {
  const activeListRef = useRef<HTMLUListElement | null>(null);
  const completedListRef = useRef<HTMLUListElement | null>(null);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (!activeListRef.current) return;

    const sortable = Sortable.create(activeListRef.current, {
      animation: 150,
      handle: ".goal-drag-handle",
      ghostClass: "goal-sortable-ghost",
      chosenClass: "goal-sortable-chosen",
      dragClass: "goal-sortable-drag",
      delayOnTouchOnly: true,
      delay: 120,
      touchStartThreshold: 8,
      onEnd(event) {
        if (
          typeof event.oldIndex !== "number" ||
          typeof event.newIndex !== "number" ||
          event.oldIndex === event.newIndex
        ) {
          return;
        }

        onReorderActive(event.oldIndex, event.newIndex);
        setAnnouncement(`Active goal moved to position ${event.newIndex + 1}.`);
      },
    });

    return () => sortable.destroy();
  }, [onReorderActive]);

  useEffect(() => {
    if (!completedListRef.current) return;

    const sortable = Sortable.create(completedListRef.current, {
      animation: 150,
      handle: ".goal-drag-handle",
      ghostClass: "goal-sortable-ghost",
      chosenClass: "goal-sortable-chosen",
      dragClass: "goal-sortable-drag",
      delayOnTouchOnly: true,
      delay: 120,
      touchStartThreshold: 8,
      onEnd(event) {
        if (
          typeof event.oldIndex !== "number" ||
          typeof event.newIndex !== "number" ||
          event.oldIndex === event.newIndex
        ) {
          return;
        }

        onReorderCompleted(event.oldIndex, event.newIndex);
        setAnnouncement(
          `Completed goal moved to position ${event.newIndex + 1}.`,
        );
      },
    });

    return () => sortable.destroy();
  }, [onReorderCompleted]);

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <section aria-labelledby="active-goals-heading">
          <h2
            id="active-goals-heading"
            className="mb-4 text-lg font-semibold text-doit-text-dark"
          >
            Active Goals
            {activeGoals.length > 0 && (
              <span className="ml-2 rounded-full bg-doit-primary px-2 py-0.5 text-xs font-bold text-doit-primary-fg">
                {activeGoals.length}
              </span>
            )}
          </h2>

          {activeGoals.length === 0 ? (
            <p className="rounded-lg border border-dashed border-doit-neutral-medium p-6 text-center text-sm text-doit-text-medium">
              No active goals. Add one to get started!
            </p>
          ) : (
            <ul ref={activeListRef} aria-label="Active goals list">
              {activeGoals.map((goal, index) => (
                <li key={goal.id} data-goal-id={goal.id}>
                  <GoalCard
                    goal={goal}
                    onComplete={onComplete}
                    onDelete={onDelete}
                    onMoveUp={
                      index > 0 ? () => onMoveActive(goal.id, "up") : undefined
                    }
                    onMoveDown={
                      index < activeGoals.length - 1
                        ? () => onMoveActive(goal.id, "down")
                        : undefined
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="completed-goals-heading">
          <h2
            id="completed-goals-heading"
            className="mb-4 text-lg font-semibold text-doit-text-dark"
          >
            Completed Goals
            {completedGoals.length > 0 && (
              <span className="ml-2 rounded-full bg-doit-success px-2 py-0.5 text-xs font-bold text-doit-success-fg">
                {completedGoals.length}
              </span>
            )}
          </h2>

          {completedGoals.length === 0 ? (
            <p className="rounded-lg border border-dashed border-doit-neutral-medium p-6 text-center text-sm text-doit-text-medium">
              No completed goals yet. Keep going!
            </p>
          ) : (
            <ul ref={completedListRef} aria-label="Completed goals list">
              {completedGoals.map((goal, index) => (
                <li key={goal.id} data-goal-id={goal.id}>
                  <GoalCard
                    goal={goal}
                    onDelete={onDelete}
                    onMoveUp={
                      index > 0
                        ? () => onMoveCompleted(goal.id, "up")
                        : undefined
                    }
                    onMoveDown={
                      index < completedGoals.length - 1
                        ? () => onMoveCompleted(goal.id, "down")
                        : undefined
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
