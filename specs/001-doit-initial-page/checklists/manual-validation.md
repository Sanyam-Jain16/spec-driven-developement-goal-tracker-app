# Manual Validation Log: Doit Initial Page Setup

**Feature**: `001-doit-initial-page`  
**Validate against**: `specs/001-doit-initial-page/spec.md`, FR-001 – FR-015, SC-001 – SC-008

---

## Viewport Test Reference

| Label       | Width   | Device context          |
| ----------- | ------- | ----------------------- |
| Mobile (xs) | 360px   | Small smartphone        |
| Tablet      | 768px   | iPad / large phone      |
| Desktop     | 1024px+ | Standard laptop/monitor |

---

## User Story 1 – View Active Goals with Countdown

**Independent validation criteria**: Active goals display in left column, sorted by urgency, with correct `N days left` badge. Goals with ≤3 days are highlighted. Empty state shown when no active goals exist.

### Countdown & Urgency

- [ ] Active goals show a days-left badge with correct numeric value (e.g., goal due tomorrow → "1 day left")
- [ ] A goal due today shows "0 days left" with urgent visual treatment
- [ ] A goal due in 3 days shows "3 days left" with urgent visual treatment (FR-003 inclusive threshold)
- [ ] A goal due in 4+ days shows no urgent treatment (FR-003)
- [ ] Active goals are ordered with soonest deadline first (FR-011)
- [ ] Tie-breaker by creation time when daysLeft is equal

### Empty State

- [ ] When no active goals exist, left column shows an empty state message (FR-014)

### Responsive Layout (SC-007)

- [ ] At 360px: layout stacks to single column; Active Goals section is accessible and readable
- [ ] At 768px: layout stacks or transitions; all actions are reachable without horizontal scroll
- [ ] At 1024px+: two-column layout is displayed correctly (FR-001)

---

## User Story 2 – Complete Goals

**Independent validation criteria**: Checking a goal's checkbox moves it to Completed column immediately and persists after page refresh.

- [ ] Clicking checkbox on active goal moves it to Completed Goals column immediately (SC-003: within 1s)
- [ ] Completed goal no longer appears in Active Goals
- [ ] Multiple completed goals accumulate in Completed Goals column
- [ ] Completed goals persist after page refresh (FR-012)
- [ ] Empty state shown for Completed Goals if none exist (FR-014)

### Responsive (SC-007)

- [ ] At 360px: checkbox is easy to tap; completed goals column is readable
- [ ] At 768px: both columns/sections displayable; completion flow works
- [ ] At 1024px+: completed goals appear in right column

---

## User Story 3 – Delete Goals

**Independent validation criteria**: Delete action permanently removes goal from UI and localStorage; goal does not return on page refresh.

- [ ] Delete button/icon visible on each active goal card
- [ ] Delete button/icon visible on each completed goal card
- [ ] Clicking delete on active goal removes it from Active Goals immediately
- [ ] Clicking delete on completed goal removes it from Completed Goals immediately
- [ ] After deletion, page refresh confirms goal is gone (FR-012)

### Responsive (SC-007)

- [ ] At 360px: delete control is reachable and tappable without mis-tapping adjacent controls
- [ ] At 768px: delete action works correctly
- [ ] At 1024px+: delete control visible without hover requirement (icon always visible or accessible)

---

## User Story 4 – Add New Goal via Modal

**Independent validation criteria**: Add Goal button opens modal; form validates inline; Create button disabled until valid; valid submission creates goal and closes modal.

### Modal Open / Close

- [ ] "Add Goal" button visible on the page
- [ ] Clicking "Add Goal" opens the modal dialog (FR-006)
- [ ] Pressing Esc key closes the modal without creating a goal (FR-015)
- [ ] Clicking outside the modal closes it without creating a goal

### Form Validation (FR-007/FR-008/FR-009)

- [ ] Title field: submitting an empty title shows inline error; Create button stays disabled
- [ ] Title field: whitespace-only value rejected with inline error
- [ ] Date field: selecting a past date shows inline error; Create button stays disabled
- [ ] Date field: selecting today is allowed (per FR-008 / data-model clarification)
- [ ] Date field: selecting a future date is accepted
- [ ] Create button is disabled until both title (non-empty) and date (today or future) are valid (FR-009)
- [ ] Create button enables as soon as form becomes valid

### Goal Creation

- [ ] Submitting valid form creates goal and closes modal (FR-010)
- [ ] New goal appears in Active Goals with correct `N days left` badge (FR-002)
- [ ] New goal if ≤3 days urgent is highlighted appropriately
- [ ] New goal sorts correctly by urgency in Active Goals list (FR-011)
- [ ] Created goal persists after page refresh (FR-012)
- [ ] SC-001: User completes the add-goal flow in under 30 seconds from opening modal

### Responsive (SC-007)

- [ ] At 360px: modal is fully visible and usable; all form fields are accessible; no critical action hidden
- [ ] At 768px: modal displays correctly; form usable
- [ ] At 1024px+: modal centered and well-proportioned

---

## Phase 7 – Full Regression Sweep

**Run after all user stories complete.**

### All Functional Requirements

- [ ] FR-001: Two-column layout on desktop (left: Active, right: Completed)
- [ ] FR-002: Days remaining calculated and displayed correctly
- [ ] FR-003: ≤3-day goals visually highlighted
- [ ] FR-004: Checkbox moves active goal to completed
- [ ] FR-005: Delete removes goal permanently from either column
- [ ] FR-006: Add Goal button opens modal
- [ ] FR-007: Title required in modal
- [ ] FR-008: Date required and no past dates allowed
- [ ] FR-009: Inline validation; Create disabled while invalid
- [ ] FR-010: Created goal appears in active column
- [ ] FR-011: Active goals sorted by daysLeft ascending
- [ ] FR-012: Goals persist across page refresh
- [ ] FR-013: Pastel light theme applied throughout
- [ ] FR-014: Empty-state message shown per column when empty
- [ ] FR-015: Full keyboard navigation works (Tab, Shift+Tab, Enter, Esc); ARIA labels readable

### Success Criteria

- [ ] SC-002: Page load with stored goals completes in under 2 seconds
- [ ] SC-003: Complete-goal interaction reflected within 1 second (9/10 attempts)
- [ ] SC-004: 100% of active goals with 0–3 daysLeft are highlighted; 100% with 4+ are not
- [ ] SC-005: Most urgent goals clearly at the top of Active list
- [ ] SC-006: No data loss after multiple refresh cycles
- [ ] SC-007: Layout and all actions verified at 360px, 768px, 1024px+
- [ ] SC-008: Deleted goals do not reappear; no undo exposed

---

_Populate pass/fail outcomes and notes in each item above during validation._
