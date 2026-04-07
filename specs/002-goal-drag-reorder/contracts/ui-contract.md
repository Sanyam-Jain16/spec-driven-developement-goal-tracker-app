# Contract: Goal Reordering UI Behavior

## Primary views

- Active Goals list (sortable)
- Completed Goals list (sortable)
- Existing Add Goal modal and goal actions

## User interactions

- Pointer drag on a goal in active list reorders only within active list.
- Pointer drag on a goal in completed list reorders only within completed list.
- Keyboard `Move up` on a focused goal shifts it one position earlier in its list.
- Keyboard `Move down` on a focused goal shifts it one position later in its list.
- Drop/cancel semantics prevent updates for invalid or aborted drags.

## Rendering rules

- Before first reorder in a list, list uses default ordering (active urgency, completed default).
- After first reorder in a list, that list uses manual stored order.
- New goals append to active list end when manual active ordering is enabled.
- Goals moved from active to completed append to completed list end.
- Unaffected goals retain relative order when another goal is moved.

## Accessibility baseline

- Reorder controls are keyboard-focusable and screen-reader labeled.
- Visual drop feedback is perceivable for drag interactions.
- Reorder actions announce updated position in accessible text/region.
- Existing checkbox, delete, and add-goal interactions remain keyboard operable.
