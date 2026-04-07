# Research: Drag-and-Drop Goal Reordering

## Decision 1: Use SortableJS for pointer drag-and-drop

- Decision: Use `sortablejs` to provide pointer-based list item drag-and-drop in both active and completed lists.
- Rationale: The feature explicitly asks for a sortable library. SortableJS is focused, mature, and works well in client-rendered list UIs.
- Alternatives considered:
  - Native HTML drag-and-drop only: Rejected due to inconsistent touch behavior and higher implementation complexity.
  - Build a custom drag engine: Rejected due to complexity and maintenance overhead.

## Decision 2: Keep keyboard reordering as explicit move controls

- Decision: Implement keyboard-accessible `Move up` and `Move down` controls per item in addition to pointer drag.
- Rationale: This satisfies accessibility requirements while keeping behavior deterministic and easy to validate manually.
- Alternatives considered:
  - Keyboard-less drag-only interaction: Rejected because accessibility requirement would remain unmet.
  - Complex keyboard drag mode: Rejected as unnecessary complexity for current scope.

## Decision 3: Persist list order as metadata in localStorage envelope

- Decision: Extend storage with an order object containing per-list goal ID sequences and a manual-order activation flag.
- Rationale: Preserves user-defined order across reloads while maintaining compatibility with existing goal records.
- Alternatives considered:
  - Store positional index on each goal only: Rejected because cross-list status moves complicate index maintenance.
  - Compute order from createdAt after reorder: Rejected because it cannot represent arbitrary user ordering.

## Decision 4: Apply hybrid ordering rule (urgency first, then manual)

- Decision: Use urgency ordering until the first reorder event per list, then render from stored manual order for that list.
- Rationale: Matches clarified spec behavior and preserves expected default behavior for existing users.
- Alternatives considered:
  - Always urgency sort: Rejected because it would override user intent after reorder.
  - Always manual sort from first render: Rejected because no meaningful manual sequence exists before any reorder.

## Decision 5: Handle add/complete transitions with deterministic placement

- Decision: After manual ordering is active, append new and moved-in goals to the end of the destination list.
- Rationale: Matches clarified requirement and avoids surprise reordering.
- Alternatives considered:
  - Reinsert by urgency position after manual mode: Rejected because it disrupts curated list order.
  - Prompt user for insertion point every time: Rejected due to UX complexity.

## Decision 6: Keep Tailwind-driven visual feedback for drag state

- Decision: Use existing Tailwind token classes to style drag ghost, active placeholder, and focus-visible keyboard controls.
- Rationale: Keeps visual language consistent and avoids adding styling frameworks.
- Alternatives considered:
  - Inline styles from drag callbacks: Rejected due to maintainability and inconsistency.
  - New CSS framework/plugin: Rejected by dependency-minimization principle.

## Decision 7: No automated tests for this feature

- Decision: Do not add unit, integration, contract, or end-to-end tests.
- Rationale: Required by constitution and user instruction (no testing whatsoever).
- Alternatives considered:
  - Add minimal smoke tests: Rejected due to explicit project rule.
