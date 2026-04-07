import { formatDaysLeft } from "@/lib/date-utils";
import { REORDER_LABELS } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import type { GoalViewModel } from "@/types/goal";

interface GoalCardProps {
  goal: GoalViewModel;
  /** Only active goals show a checkbox */
  onComplete?: (id: string) => void;
  onDelete: (id: string) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

export default function GoalCard({
  goal,
  onComplete,
  onDelete,
  onMoveUp,
  onMoveDown,
}: GoalCardProps) {
  const isActive = goal.status === "active";

  return (
    <Card
      className={[
        "mb-3 transition-colors",
        goal.isUrgent && isActive
          ? "border-doit-warning bg-doit-warning/30"
          : "border-doit-neutral-medium bg-white",
      ].join(" ")}
    >
      <CardContent className="flex items-start gap-3 p-4">
        <button
          type="button"
          className="goal-drag-handle mt-0.5 shrink-0 rounded p-1 text-doit-text-medium hover:bg-doit-neutral-light"
          aria-label={`${REORDER_LABELS.dragHandle}: ${goal.title}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            className="size-4"
          >
            <path d="M7 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm0 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-1.5 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM16 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-1.5 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm1.5 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
          </svg>
        </button>

        {isActive && onComplete && (
          <Checkbox
            id={`complete-${goal.id}`}
            aria-label={`Mark "${goal.title}" as complete`}
            className="mt-0.5 shrink-0"
            onCheckedChange={() => onComplete(goal.id)}
          />
        )}

        <div className="min-w-0 flex-1">
          <p
            className={[
              "break-words font-medium",
              isActive
                ? "text-doit-text-dark"
                : "text-doit-text-medium line-through",
            ].join(" ")}
          >
            {goal.title}
          </p>

          {isActive && (
            <span
              className={[
                "mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold",
                goal.isUrgent
                  ? "bg-doit-warning text-doit-warning-fg"
                  : "bg-doit-primary/40 text-doit-primary-fg",
              ].join(" ")}
              aria-label={`${formatDaysLeft(goal.daysLeft)} until deadline`}
            >
              {formatDaysLeft(goal.daysLeft)}
            </span>
          )}

          <div className="mt-2 flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!onMoveUp}
              onClick={onMoveUp}
              aria-label={`${REORDER_LABELS.moveUp}: ${goal.title}`}
              className="h-7 px-2"
            >
              Up
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!onMoveDown}
              onClick={onMoveDown}
              aria-label={`${REORDER_LABELS.moveDown}: ${goal.title}`}
              className="h-7 px-2"
            >
              Down
            </Button>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          aria-label={`Delete goal "${goal.title}"`}
          className="shrink-0 text-doit-error hover:bg-doit-error/10 hover:text-doit-error-fg"
          onClick={() => onDelete(goal.id)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            className="size-4"
          >
            <path
              fillRule="evenodd"
              d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
              clipRule="evenodd"
            />
          </svg>
        </Button>
      </CardContent>
    </Card>
  );
}
