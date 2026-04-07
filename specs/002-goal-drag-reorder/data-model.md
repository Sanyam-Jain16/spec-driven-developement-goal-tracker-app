# Data Model: Drag-and-Drop Goal Reordering

## Entity: Goal

Existing persisted goal entity remains the base domain object.

### Fields

- `id` (string, required)
- `title` (string, required)
- `endDate` (string, required, `yyyy-MM-dd`)
- `status` (enum: `active | completed`, required)
- `createdAt` (string, required, ISO timestamp)
- `completedAt` (string or null)

## Entity: GoalOrderState

Stores per-list explicit rendering order and whether manual ordering has been activated.

### Fields

- `active` (string[], required): ordered active-goal IDs
- `completed` (string[], required): ordered completed-goal IDs
- `manualActive` (boolean, required): whether active list uses manual ordering
- `manualCompleted` (boolean, required): whether completed list uses manual ordering

### Validation Rules

- IDs in `active` and `completed` are unique within and across arrays.
- Every persisted goal ID appears in exactly one of the two arrays once order state is normalized.
- Unknown IDs in order arrays are ignored during read normalization.
- Missing IDs are appended to the relevant list end during normalization.

## Storage Model

### localStorage key

- `doit.goals.v1`

### Envelope shape

```json
{
  "version": 1,
  "goals": [],
  "order": {
    "active": [],
    "completed": [],
    "manualActive": false,
    "manualCompleted": false
  }
}
```

## Read Model Rules

- If `manualActive` is `false`, active goals render by urgency rules.
- If `manualActive` is `true`, active goals render by `order.active`.
- If `manualCompleted` is `false`, completed goals render by existing default ordering.
- If `manualCompleted` is `true`, completed goals render by `order.completed`.

## State Transitions

- `create_goal`: add goal to active list; append to `order.active` when manual ordering is active.
- `reorder_active`: update `order.active`, set `manualActive = true`.
- `reorder_completed`: update `order.completed`, set `manualCompleted = true`.
- `complete_goal`: remove ID from active order, append to completed order tail.
- `uncomplete_goal` (future-compatible): remove ID from completed order, append to active order tail.
- `delete_goal`: remove goal and remove its ID from both order arrays.
