# Data Model: Doit Initial Page Setup

## Entity: Goal

### Fields

- `id` (string, required)
- `title` (string, required, trimmed, non-empty)
- `endDate` (string, required, ISO date in local-day semantics, `yyyy-MM-dd`)
- `status` (enum, required: `active` | `completed`, default `active`)
- `createdAt` (string, required, ISO timestamp)
- `completedAt` (string, optional, ISO timestamp)

### Derived/Computed Fields

- `daysLeft` (number, derived at render):
  - Computed as max(0, calendarDaysBetween(todayLocalStart, endDateLocalStart)).
  - Never persisted to storage.
- `isUrgent` (boolean, derived): `daysLeft <= 3` for active goals.

### Validation Rules

- `title` must contain at least 1 non-whitespace character.
- `title` maximum length: 120 characters.
- `endDate` must be today or future local day (no past dates).
- `status` transitions only through explicit user actions.

## Storage Model

### localStorage key

- `doit.goals.v1`

### Stored shape

```json
{
  "version": 1,
  "goals": [
    {
      "id": "goal_01HT...",
      "title": "Run 5k",
      "endDate": "2026-04-15",
      "status": "active",
      "createdAt": "2026-04-06T09:12:10.000Z",
      "completedAt": null
    }
  ]
}
```

### Migration/Resilience

- If key is absent: initialize empty array.
- If parsing fails or schema is invalid: fallback to empty array and keep UI usable.
- Future schema updates must bump `version` and include migration logic.

## State Transitions

- `create_goal`: creates active goal.
- `complete_goal`: `active -> completed`, sets `completedAt`.
- `delete_goal`: removes goal regardless of status.

## Read Models

- `activeGoals`: `status === active`, sorted by `daysLeft` asc, tie-breaker `createdAt` asc.
- `completedGoals`: `status === completed`, sorted by `completedAt` desc.
