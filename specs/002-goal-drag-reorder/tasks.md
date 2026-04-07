# Tasks: Drag-and-Drop Goal Reordering

**Input**: Design documents from `/specs/002-goal-drag-reorder/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Validation**: No testing tasks are included (no automated tests and no manual test tasks per feature instruction).

**Organization**: Tasks are grouped by user story to enable independent implementation and independent runtime verification during development.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install sortable dependency and prepare shared scaffolding for reordering

- [X] T001 Install sortable library dependency in `package.json` and lockfile `pnpm-lock.yaml`
- [X] T002 Create reorder utility module scaffold in `lib/goals-order.ts`
- [X] T003 [P] Add sortable interaction style tokens/classes in `app/globals.css`
- [X] T004 [P] Add reorder-related UI labels/constants in `lib/utils.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Extend domain/storage/selectors so all stories can use one consistent ordering model

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Extend goal storage contracts with order state types in `types/goal.ts`
- [X] T006 Implement order-state normalization and persistence envelope updates in `lib/goals-storage.ts`
- [X] T007 [P] Implement pure reorder helpers (move, remove, append, normalize ids) in `lib/goals-order.ts`
- [X] T008 Implement hybrid list selectors (urgency before first reorder, manual after) in `lib/goals-selectors.ts`
- [X] T009 Wire page-level state shape for goals plus order metadata in `app/page.tsx`
- [X] T010 Implement create/complete/delete handlers to keep order arrays consistent in `app/page.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Reorder Active Goals by Dragging (Priority: P1) 🎯 MVP

**Goal**: Let users drag active goals above/below one another and immediately see updated order

**Independent Validation**: Run the app and drag active goals to new positions; positions update immediately and unaffected goals keep relative order

### Implementation for User Story 1

- [X] T011 [US1] Integrate SortableJS binding lifecycle for active list container in `components/goal/goal-columns.tsx`
- [X] T012 [US1] Add active-list reorder callback plumbing from UI to page state in `components/goal/goal-columns.tsx`
- [X] T013 [US1] Implement active-list reorder state transition and manual activation flag in `app/page.tsx`
- [X] T014 [P] [US1] Add drag handle/affordance for active goal items in `components/goal/goal-card.tsx`
- [X] T015 [P] [US1] Apply drag-over, ghost, and drop-target visual feedback classes in `components/goal/goal-columns.tsx`

**Checkpoint**: User Story 1 should be fully functional as MVP

---

## Phase 4: User Story 2 - Keep Reordered Lists After Returning (Priority: P2)

**Goal**: Persist manual ordering for active and completed lists across refresh/return

**Independent Validation**: Reorder items in each list, refresh, and confirm both lists keep exact custom order

### Implementation for User Story 2

- [X] T016 [US2] Persist updated order metadata on each reorder event in `app/page.tsx`
- [X] T017 [US2] Rehydrate normalized order metadata on initial load in `app/page.tsx`
- [X] T018 [US2] Implement completed-list sortable wiring and reorder callbacks in `components/goal/goal-columns.tsx`
- [X] T019 [US2] Implement completed-list reorder state transition and manual activation flag in `app/page.tsx`
- [X] T020 [US2] Enforce append-to-end behavior for newly created goals after manual ordering is active in `app/page.tsx`
- [X] T021 [US2] Enforce append-to-end behavior when goals move active->completed in `app/page.tsx`

**Checkpoint**: User Stories 1 and 2 should both be functional with persistence

---

## Phase 5: User Story 3 - Reorder Goals Reliably on Different Devices (Priority: P3)

**Goal**: Ensure reorder works on desktop/mobile and remains accessible with keyboard controls

**Independent Validation**: Reorder with pointer and keyboard in desktop and mobile viewports; behavior remains accurate and responsive

### Implementation for User Story 3

- [X] T022 [US3] Add keyboard move-up/move-down controls for active goals in `components/goal/goal-card.tsx`
- [X] T023 [US3] Add keyboard move-up/move-down controls for completed goals in `components/goal/goal-card.tsx`
- [X] T024 [US3] Implement keyboard reorder handlers and bounds logic in `app/page.tsx`
- [X] T025 [P] [US3] Add accessible position announcements/labels for reorder actions in `components/goal/goal-columns.tsx`
- [X] T026 [P] [US3] Tune mobile drag behavior and touch thresholds in SortableJS setup within `components/goal/goal-columns.tsx`
- [X] T027 [US3] Optimize reorder update path for up to 500 items per list in `lib/goals-order.ts`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize docs, compatibility, and cleanup across all stories

- [X] T028 [P] Update feature quickstart implementation notes and run instructions in `specs/002-goal-drag-reorder/quickstart.md`
- [X] T029 [P] Sync storage contract details with implemented order fields in `specs/002-goal-drag-reorder/contracts/storage-contract.md`
- [X] T030 [P] Sync UI contract details with implemented keyboard and drag interactions in `specs/002-goal-drag-reorder/contracts/ui-contract.md`
- [X] T031 Refactor duplicated reorder logic into shared helpers in `lib/goals-order.ts` and `app/page.tsx`
- [X] T032 Verify lint compliance and fix style issues in `app/page.tsx`, `components/goal/goal-columns.tsx`, and `components/goal/goal-card.tsx`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational completion
- **Polish (Phase 6)**: Depends on all user story phases being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - no dependency on other stories
- **User Story 2 (P2)**: Depends on US1 reorder events and state flow being available
- **User Story 3 (P3)**: Depends on US1/US2 reorder mechanics for keyboard and device hardening

### Suggested Story Completion Order

1. **US1 (MVP)**
2. **US2 (Persistence and placement rules)**
3. **US3 (Accessibility, device reliability, scale hardening)**

### Within Each User Story

- UI wiring before state transitions
- State transitions before persistence/refinements
- Core behavior before polish tasks

### Parallel Opportunities

- Setup tasks T003 and T004 can run in parallel after T001
- Foundational tasks T006 and T007 can run in parallel after T005
- US1 tasks T014 and T015 can run in parallel with T011/T012 setup work
- US3 tasks T025 and T026 can run in parallel after core keyboard handlers start
- Polish tasks T028, T029, and T030 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "Add drag handle/affordance for active goal items in components/goal/goal-card.tsx"
Task: "Apply drag-over, ghost, and drop-target visual feedback classes in components/goal/goal-columns.tsx"
```

---

## Parallel Example: User Story 2

```bash
Task: "Implement completed-list sortable wiring and reorder callbacks in components/goal/goal-columns.tsx"
Task: "Enforce append-to-end behavior for newly created goals after manual ordering is active in app/page.tsx"
```

---

## Parallel Example: User Story 3

```bash
Task: "Add accessible position announcements/labels for reorder actions in components/goal/goal-columns.tsx"
Task: "Tune mobile drag behavior and touch thresholds in SortableJS setup within components/goal/goal-columns.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and verify runtime behavior of active-list drag reordering

### Incremental Delivery

1. Deliver US1 drag reorder MVP
2. Add US2 persistence and placement behavior
3. Add US3 accessibility/mobile/scale reliability
4. Finish with Phase 6 polish and documentation sync

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: US1 pointer drag interactions
   - Developer B: US2 persistence and cross-list placement rules
   - Developer C: US3 keyboard/mobile reliability tasks
3. Team completes polish tasks in parallel

---

## Notes

- All tasks follow strict checklist format with sequential IDs.
- Every task includes an explicit file path.
- No testing tasks are included, matching project constitution and feature instruction.

