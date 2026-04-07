# Feature Specification: Drag-and-Drop Goal Reordering

**Feature Branch**: `002-goal-drag-reorder`  
**Created**: 2026-04-07  
**Status**: Draft  
**Input**: User description: "drag and drop - lets make it so that users can reorder goals by dragging and dropping them above or below other goals in the list."

## Clarifications

### Session 2026-04-07

- Q: Should list ordering keep urgency-based sorting after drag-and-drop, or switch to user-managed manual order? → A: Use urgency sorting initially, then lock to manual order once user reorders.
- Q: Should reordering support keyboard accessibility in addition to pointer drag-and-drop? → A: Support pointer drag-and-drop plus keyboard reorder controls (move up/down).
- Q: What list size should reordering be optimized for? → A: Optimize for up to 500 goals per list.
- Q: After manual ordering is active, where should newly created goals be placed? → A: Append new goals to the end once manual ordering is active.

## User Scenarios & Validation _(mandatory)_

### User Story 1 - Reorder Active Goals by Dragging (Priority: P1)

A user wants to prioritize what to do next. They drag an active goal and drop it above or below another active goal in the list. The list immediately reflects the new order so the highest-priority goals appear first based on the user's intent.

**Why this priority**: Manual prioritization is the core value of this feature and directly supports daily planning.

**Independent Validation**: In the active goals list, user drags one goal to a new position, drops it, and sees the new order immediately.

**Acceptance Scenarios**:

1. **Given** an active goals list with at least 3 items, **When** the user drags item 3 and drops it above item 1, **Then** item 3 appears at the top of the active list
2. **Given** an active goals list with at least 3 items, **When** the user drags item 1 and drops it below item 3, **Then** item 1 appears in the new lower position
3. **Given** a user drops a goal back in its original position, **When** the drop completes, **Then** the list order remains unchanged

---

### User Story 2 - Keep Reordered Lists After Returning (Priority: P2)

A user reorders goals, leaves the page, and comes back later. Their custom order remains the same so they do not need to reorder repeatedly.

**Why this priority**: Persistence turns reordering into a reliable planning tool instead of a temporary interaction.

**Independent Validation**: Reorder goals, refresh page, and confirm the same order is shown.

**Acceptance Scenarios**:

1. **Given** a user has reordered active goals, **When** they refresh the page, **Then** the active goals appear in the same custom order
2. **Given** a user has reordered completed goals, **When** they return to the page later, **Then** completed goals appear in the same custom order

---

### User Story 3 - Reorder Goals Reliably on Different Devices (Priority: P3)

A user reorders goals using mouse or touch interactions depending on device type. They can still place goals above or below others accurately and confidently.

**Why this priority**: Consistent behavior across desktop and mobile prevents usability regressions for existing users.

**Independent Validation**: Reorder one goal on desktop and one on mobile viewport, then verify both changes are applied correctly.

**Acceptance Scenarios**:

1. **Given** the user is on desktop, **When** they drag and drop a goal, **Then** the target position is applied correctly
2. **Given** the user is on a mobile viewport, **When** they drag and drop a goal, **Then** the target position is applied correctly

### Edge Cases

- What happens if there is only one goal in a list? Reordering is not available because there is no alternate position.
- What happens if a user starts a drag and cancels before dropping? The original order remains unchanged.
- What happens if a goal is dropped at the very top or bottom boundary? The goal is placed in the first or last position respectively.
- What happens when a goal is marked completed after custom ordering? It is removed from the active list and added to the end of the completed list by default.
- What happens when a completed goal is returned to active in the future? It is added to the end of the active list by default.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Users MUST be able to reorder goals within the active goals list by dragging a goal and dropping it above or below another active goal.
- **FR-002**: Users MUST be able to reorder goals within the completed goals list by dragging a goal and dropping it above or below another completed goal.
- **FR-003**: System MUST provide clear positional feedback during dragging so users can tell where the goal will be placed.
- **FR-004**: System MUST apply the new order immediately after a valid drop action.
- **FR-005**: System MUST persist custom goal order so list positions are preserved across page refresh and return visits.
- **FR-006**: System MUST keep active and completed ordering independent; reordering in one list MUST NOT change order in the other.
- **FR-007**: System MUST prevent accidental order changes when drag is canceled or when drop target is invalid.
- **FR-008**: System MUST preserve relative order of unaffected goals when one goal is moved.
- **FR-009**: System MUST maintain existing goal actions (complete, delete, add) without breaking reorder behavior.
- **FR-010**: System MUST support drag-and-drop reordering on both desktop and mobile interaction patterns.
- **FR-011**: System MUST apply default urgency-based ordering until the user performs a reorder, after which the list MUST follow user-managed manual order.
- **FR-012**: System MUST provide keyboard-accessible reorder controls that allow moving a focused goal up or down within its list.
- **FR-013**: System MUST maintain responsive, accurate reorder behavior for lists containing up to 500 goals per list.
- **FR-014**: Once manual ordering is active for a list, newly created goals MUST be appended to the end of that list.

### Key Entities _(include if feature involves data)_

- **Goal**: A user-defined item with identity, status, and attributes already used by the app; now also associated with a position within its current list.
- **List Order**: The explicit sequence of goal identifiers per list type (active or completed) used to render goals in user-defined priority order.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: 95% of users in manual validation can move a goal to a desired position in under 5 seconds.
- **SC-002**: In manual validation, 100% of successful drops place the goal in the expected position relative to neighboring goals.
- **SC-003**: In manual validation, reordered lists remain unchanged after refresh in 100% of tested attempts.
- **SC-004**: At least 90% of first-time users can correctly reorder one goal without written instructions.
- **SC-005**: Reordering interaction works on both desktop and mobile viewport checks with no blocking usability issues.
- **SC-006**: In manual validation with 500 goals in a list, drag-and-drop and keyboard move operations complete without misordering or dropped updates.

## Assumptions

- Reordering scope is limited to within-list moves (active-to-active and completed-to-completed); cross-list movement continues to use existing complete/uncomplete actions.
- Existing goal persistence remains the source of truth, and order metadata is saved alongside current goal data.
- If no custom order exists (for example, first-time use), goals are shown in urgency-based order, and after the first reorder the manual order becomes the rendering order.
- After manual ordering is active, new goals are appended to the bottom of the relevant list to preserve user-curated priority.
- This feature does not change permissions, authentication, or multi-user behavior.
