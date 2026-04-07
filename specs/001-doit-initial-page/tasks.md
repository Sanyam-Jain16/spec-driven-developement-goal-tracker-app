# Tasks: Doit Initial Page Setup

**Input**: Design documents from `/specs/001-doit-initial-page/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Validation**: Use manual validation tasks only. Automated tests are prohibited by constitution.

**Organization**: Tasks are grouped by user story to enable independent implementation and manual validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install and configure required dependencies and feature scaffolding

- [x] T001 Install required package (`date-fns`) and verify dependency entry in `package.json`
- [x] T002 Add required shadcn UI primitives (button, card, checkbox, dialog, input, label) under `components/ui/`
- [x] T003 [P] Create feature folders and initial module files in `components/goal/`, `lib/`, and `types/`
- [x] T004 [P] Define Tailwind v4 `@theme` pastel semantic tokens in `app/globals.css`
- [x] T005 Create manual validation checklist scaffold with per-story sections in `specs/001-doit-initial-page/checklists/manual-validation.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core data contracts and state/persistence plumbing used by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Define Goal domain types, storage envelope types, and transition payloads in `types/goal.ts`
- [x] T007 Implement localStorage read/write/recovery helpers for `doit.goals.v1` in `lib/goals-storage.ts`
- [x] T008 [P] Implement date utilities for local-day normalization, `daysLeft`, and urgent threshold in `lib/date-utils.ts`
- [x] T009 [P] Implement selectors for active/completed derivation and required sort orders in `lib/goals-selectors.ts`
- [x] T010 Build page-level state bootstrap and persistence wiring in `app/page.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - View Active Goals with Countdown (Priority: P1) 🎯 MVP

**Goal**: Show active goals with accurate countdown, urgency highlighting, sorting, and responsive two-column/stacked layout behavior

**Independent Validation**: Active goals render with correct `N days left`, urgent highlighting for `<= 3`, urgency sorting, and usable layout at 360px, 768px, and 1024px+

### Implementation for User Story 1

- [x] T013 [P] [US1] Implement goal card UI for active-goal title and countdown badge in `components/goal/goal-card.tsx`
- [x] T014 [P] [US1] Implement responsive two-column and stacked layout shell for active/completed sections in `components/goal/goal-columns.tsx`
- [x] T015 [US1] Wire active-goal rendering pipeline using selectors and date utilities in `app/page.tsx`
- [x] T016 [US1] Apply urgent-state visual treatment (`daysLeft <= 3`) and accessible text cues in `components/goal/goal-card.tsx`
- [x] T017 [US1] Add active-column empty state copy and section semantics in `components/goal/goal-columns.tsx`

### Validation for User Story 1

- [ ] T011 [US1] Perform manual validation of active-goal countdown accuracy, urgency sorting/highlighting, and empty state behavior in `specs/001-doit-initial-page/checklists/manual-validation.md`
- [ ] T012 [US1] Perform manual responsive validation of primary read-only flow at 360px, 768px, and 1024px+ in `specs/001-doit-initial-page/checklists/manual-validation.md`

**Checkpoint**: User Story 1 is independently functional and manually validated

---

## Phase 4: User Story 2 - Complete Goals and Move to Completed Column (Priority: P1)

**Goal**: Let users complete active goals and move them immediately to the completed column with persistence

**Independent Validation**: Checking a goal moves it to completed instantly, remains after refresh, and completed column remains usable at 360px, 768px, and 1024px+

### Implementation for User Story 2

- [x] T020 [P] [US2] Add completion checkbox control and semantics for active goals in `components/goal/goal-card.tsx`
- [x] T021 [US2] Implement `active -> completed` transition logic and persistence updates in `app/page.tsx`
- [x] T022 [US2] Render completed-goal list and completed empty state in `components/goal/goal-columns.tsx`
- [x] T023 [US2] Add completed-goal visual treatment and accessible labels in `components/goal/goal-card.tsx`

### Validation for User Story 2

- [ ] T018 [US2] Perform manual validation of complete-goal transition and persistence after reload in `specs/001-doit-initial-page/checklists/manual-validation.md`
- [ ] T019 [US2] Perform manual responsive validation of completion flow and completed-column readability at 360px, 768px, and 1024px+ in `specs/001-doit-initial-page/checklists/manual-validation.md`

**Checkpoint**: User Stories 1 and 2 are independently functional and manually validated

---

## Phase 5: User Story 3 - Delete Goals Permanently (Priority: P1)

**Goal**: Allow permanent deletion for active and completed goals

**Independent Validation**: Delete removes goals from UI and localStorage immediately, with no reappearance after refresh on mobile or desktop layouts

### Implementation for User Story 3

- [x] T026 [P] [US3] Add delete control for active and completed card states in `components/goal/goal-card.tsx`
- [x] T027 [US3] Implement delete-goal state transition and persistence updates in `app/page.tsx`
- [x] T028 [US3] Add destructive action styling and focus-visible treatment in `app/globals.css`

### Validation for User Story 3

- [ ] T024 [US3] Perform manual validation of delete behavior from active and completed columns plus refresh persistence checks in `specs/001-doit-initial-page/checklists/manual-validation.md`
- [ ] T025 [US3] Perform manual responsive validation of delete action discoverability and usability at 360px, 768px, and 1024px+ in `specs/001-doit-initial-page/checklists/manual-validation.md`

**Checkpoint**: User Stories 1, 2, and 3 are independently functional and manually validated

---

## Phase 6: User Story 4 - Add New Goals via Modal Form (Priority: P1)

**Goal**: Let users create new goals from a modal with inline validation and disabled create action until valid

**Independent Validation**: Add Goal modal supports keyboard flow, shows inline validation, blocks invalid submission, creates valid goals, and remains usable at 360px, 768px, and 1024px+

### Implementation for User Story 4

- [x] T031 [P] [US4] Build add-goal modal component with shadcn dialog/input/label/button composition in `components/goal/add-goal-dialog.tsx`
- [x] T032 [US4] Implement inline title/date validation and disabled submit state in `components/goal/add-goal-dialog.tsx`
- [x] T033 [US4] Enforce non-past date constraints and field-level error messaging in `components/goal/add-goal-dialog.tsx`
- [x] T034 [US4] Integrate modal open/close behavior and create-goal action wiring in `app/page.tsx`
- [x] T035 [US4] Insert created goals into active state, recalculate sorting, and persist updates in `app/page.tsx`

### Validation for User Story 4

- [ ] T029 [US4] Perform manual validation of modal open/close, inline validation messages, and create-button enable/disable logic in `specs/001-doit-initial-page/checklists/manual-validation.md`
- [ ] T030 [US4] Perform manual responsive validation of add-goal flow and critical actions visibility at 360px, 768px, and 1024px+ in `specs/001-doit-initial-page/checklists/manual-validation.md`

**Checkpoint**: All user stories are independently functional and manually validated

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final accessibility, responsive, performance, and documentation refinements across stories

- [x] T036 [P] Improve semantic landmarks, ARIA labels, and keyboard navigation flow across `app/page.tsx` and `components/goal/*.tsx`
- [x] T037 [P] Refine pastel token usage and visual hierarchy consistency in `app/globals.css`
- [x] T038 Ensure localStorage bootstrap and interaction updates remain perceptibly instant in `app/page.tsx`
- [x] T039 Update implementation and validation guidance in `specs/001-doit-initial-page/quickstart.md`
- [ ] T040 Execute full regression manual validation sweep, including SC-007 viewport checks, in `specs/001-doit-initial-page/checklists/manual-validation.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: Depend on Foundational completion
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **US1**: Starts after Foundational; no dependency on other stories
- **US2**: Starts after Foundational; functionally depends on US1 active-card rendering and list shell
- **US3**: Starts after Foundational; depends on goal-card/list shell from US1 and completed list from US2
- **US4**: Starts after Foundational; depends on foundational state/persistence and integrates with US1 sorting/countdown render path

### Suggested Story Completion Order

1. US1 (MVP baseline)
2. US2 (completion flow)
3. US3 (deletion flow)
4. US4 (creation flow)

### Within Each User Story

- Complete core UI components first
- Wire state transitions and persistence second
- Perform manual validation tasks for the story before moving on

### Parallel Opportunities

- Setup tasks T003 and T004 can run in parallel after T001/T002
- Foundational tasks T008 and T009 can run in parallel after T006
- US1 tasks T013 and T014 can run in parallel
- US2 task T020 can run while transition handler shape is finalized for T021
- US3 task T026 can run while delete handler shape is finalized for T027
- US4 task T031 can run while page integration prep is done for T034
- Polish tasks T036 and T037 can run in parallel

---

## Parallel Execution Examples

### User Story 1

- Run T013 and T014 together after foundational tasks are complete.

### User Story 2

- Start T020 in `components/goal/goal-card.tsx` while preparing T021 in `app/page.tsx`.

### User Story 3

- Build delete controls in T026 while finalizing deletion transition shape for T027.

### User Story 4

- Build modal structure in T031 while preparing integration wiring for T034.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2.
2. Deliver Phase 3 (US1) as the first shippable increment.
3. Run T011 and T012 manual validation and confirm FR-001/FR-002/FR-003/FR-011 plus SC-007 baseline behavior.

### Incremental Delivery

1. Ship US1 and validate manually.
2. Add US2 and validate completion + persistence.
3. Add US3 and validate deletion permanence.
4. Add US4 and validate creation + inline validation.
5. Finish with Phase 7 polish and final regression validation.

### Parallel Team Strategy

1. Team completes Setup and Foundational together.
2. After foundation:
   - Developer A: US1 display/layout tasks.
   - Developer B: US2 and US3 interaction tasks.
   - Developer C: US4 modal and validation tasks.
3. Merge all stories and complete Phase 7 together.

---

## Notes

- All tasks use checklist format with sequential IDs and explicit file paths.
- Automated tests are intentionally excluded per constitution.
- Manual validation is tracked in `specs/001-doit-initial-page/checklists/manual-validation.md`.
