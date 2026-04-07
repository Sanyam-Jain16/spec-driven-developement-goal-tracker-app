# Feature Specification: Doit - Initial Page Setup

**Feature Branch**: `001-doit-initial-page`  
**Created**: 2026-03-31  
**Status**: Draft  
**Input**: User description: Goal tracking web app with two-column layout for active and completed goals, countdown timers, modal form for new goals, and pastel light theme.

## User Scenarios & Validation _(mandatory)_

### User Story 1 - View Active Goals with Countdown (Priority: P1)

A user opens the doit application and sees their active goals displayed in the left column. Each goal shows its title and the exact number of days remaining before the deadline. Goals are ordered by urgency (fewest days left appear first). The interface clearly shows which goals are within 3 days of their deadline with visual highlighting.

**Why this priority**: This is the core functionality that users see first. Displaying active goals with countdown timers is essential for understanding what needs attention immediately. This is the foundation of the goal tracking experience.

**Independent Validation**: User can see all active goals listed in the left column with title and "Days Left" counter. Goals within 3 days of deadline are visually highlighted. Goals are sorted by urgency.

**Acceptance Scenarios**:

1. **Given** a user with multiple active goals, **When** they load the application, **Then** all active goals appear in the left column with days remaining calculated correctly
2. **Given** an active goal with 5 days remaining, **When** user opens the app, **Then** it displays "5 days left" without highlighting
3. **Given** an active goal with 2 days remaining, **When** user opens the app, **Then** it displays "2 days left" with visual highlighting
4. **Given** an active goal with 0 days remaining (deadline is today), **When** user opens the app, **Then** it displays "0 days left" with highlighting
5. **Given** multiple goals with different deadlines, **When** user views the left column, **Then** goals are ordered with the soonest deadline first

---

## Clarifications

### Session 2026-04-01

- Q: Should goal data be stored in browser local storage or a backend API? → A: Browser local storage only (lightweight MVP, data persists per device, scalable to backend later)
- Q: How should form validation errors be presented to users? → A: Inline validation with clear error messages, real-time feedback as user types, disable "Create" button until valid
- Q: What accessibility standard should the application meet? → A: Basic accessibility (semantic HTML, alt text, full tab navigation, screen reader compatible)
- Q: What is the specific pastel color palette? → A: Predefined palette with semantic naming: Primary #A8D8FF (light sky blue), Secondary #FFD1DC (light pink), Success #A8E6CF (light green), Warning #FFE8B6 (light peach), Error #FF9999 (light coral), Neutral #F5F5F5/#E8E8E8 (light grays)

---

### User Story 2 - Complete Goals and Move to Completed Column (Priority: P1)

A user has accomplished a goal and wants to mark it as complete. They check the checkbox next to the goal. The goal immediately moves from the left column (active) to the right column (completed). The user can see at a glance which goals they've accomplished.

**Why this priority**: Completing goals is the primary success path. Users need immediate feedback when they accomplish goals, and having a dedicated "completed" section provides motivation and a record of progress.

**Independent Validation**: Checkbox interaction immediately moves goal to completed column. Completed goals are visible in the right column and no longer appear in the active column.

**Acceptance Scenarios**:

1. **Given** a user viewing an active goal with an unchecked checkbox, **When** they click the checkbox, **Then** the goal immediately moves to the completed column
2. **Given** a goal in the completed column, **When** the user views it, **Then** the goal displays as completed
3. **Given** multiple completed goals, **When** user views the right column, **Then** all completed goals are visible
4. **Given** a user has completed goals in the right column, **When** they view the initial page, **Then** the completed list is maintained

---

### User Story 3 - Delete Goals Permanently (Priority: P1)

A user can remove a goal entirely from the system. They access a delete option for each goal (whether active or completed). After confirming or directly deleting, the goal is permanently removed and no longer appears in either column.

**Why this priority**: Users need the ability to manage their goal list. Goals may become irrelevant, and users should be able to clean up their list without cluttering the interface.

**Independent Validation**: Delete action removes goal from both columns. Goal does not reappear after deletion.

**Acceptance Scenarios**:

1. **Given** an active goal, **When** the user initiates delete, **Then** the goal is removed from the left column
2. **Given** a completed goal, **When** the user initiates delete, **Then** the goal is removed from the right column
3. **Given** a user who has deleted a goal, **When** they reload the page, **Then** the deleted goal does not reappear

---

### User Story 4 - Add New Goals via Modal Form (Priority: P1)

A user wants to create a new goal. They click an "Add Goal" button on the initial page, which opens a modal dialog. The modal has two fields: a text input for the goal title and a date picker for the goal's end date. After filling in the details and submitting, the new goal appears in the left column as an active goal.

**Why this priority**: Users need a way to create new goals for the system to be useful. The modal approach provides a focused interface for creating goals without leaving the main page.

**Independent Validation**: Modal opens when button is clicked. User can enter title and select end date. New goal appears in active column after submission.

**Acceptance Scenarios**:

1. **Given** a user viewing the initial page, **When** they click the "Add Goal" button, **Then** a modal dialog appears
2. **Given** an open modal, **When** the user enters a goal title and selects an end date, **Then** both fields accept input
3. **Given** a completed form in the modal, **When** the user clicks "Create" or "Save", **Then** the modal closes and the new goal appears in the active column
4. **Given** a user who just created a goal with end date 5 days away, **When** the goal appears, **Then** it displays "5 days left" without highlighting
5. **Given** a user who creates a goal with end date tomorrow, **When** the goal appears, **Then** it displays "1 day left" with highlighting and appears near the top

---

### Edge Cases

- What happens to a goal that reaches its deadline? It remains in the active column but is highlighted and shows "0 days left" until explicitly completed or deleted.
- What happens if a goal's deadline passes (negative days)? Goals are displayed with "0 days left" or similar indicator; they are not automatically moved or deleted.
- What if a user tries to create a goal with a past date? The date picker does not allow selecting past dates, and if an invalid past date is entered manually, inline validation is shown and the "Create" button remains disabled.
- What if the user closes the modal without saving? The modal closes and no goal is created.
- What if there are no active goals? The left column displays an empty or "no goals" state. The right column (completed) may still show completed goals if any exist.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST present "Active Goals" and "Completed Goals" in a responsive layout: side-by-side columns on larger viewports and a mobile-friendly stacked arrangement on smaller viewports
- **FR-002**: System MUST calculate and display the number of days remaining for each active goal based on the current date and the goal's end date
- **FR-003**: System MUST visually highlight active goals that are within 3 days of their end date
- **FR-004**: System MUST provide a checkbox input for each active goal that, when checked, moves the goal to the completed goals column
- **FR-005**: System MUST provide a delete option for each goal (both active and completed) that removes it permanently
- **FR-006**: System MUST display an "Add Goal" button that opens a modal dialog when clicked
- **FR-007**: Modal form MUST include a text input field for goal title (required, non-empty)
- **FR-008**: Modal form MUST include a date picker for goal end date (required, must be a future date)
- **FR-009**: System MUST provide inline validation feedback with error messages shown below/near invalid fields; "Create" button MUST remain disabled until all required fields are valid
- **FR-010**: System MUST add the new goal to the active goals column after successful form submission
- **FR-011**: System MUST sort active goals by days remaining, with soonest deadlines appearing first
- **FR-012**: System MUST persist goal data so that goals remain visible after page refresh
- **FR-013**: System MUST apply a modern light theme with fun pastel color palette
- **FR-014**: System MUST display an empty state or message when no goals exist in a column
- **FR-015**: System MUST implement basic accessibility: semantic HTML structure, full keyboard navigation (Tab/Enter/Esc), screen reader compatibility with appropriate ARIA labels, and alt text for interactive elements

### Key Entities

- **Goal**: Represents a single goal with the following attributes:
  - **title**: The name/description of the goal (string, required, non-empty)
  - **endDate**: The deadline for completing the goal (date, required, must be in the future)
  - **status**: Whether the goal is "active" or "completed" (enum, default: "active")
  - **daysLeft**: Calculated field showing days remaining until the end date (integer, derived from endDate and current date)

## Design System

### Color Palette

The application uses a modern pastel light theme. All colors are defined as CSS variables for reusability:

| Semantic Name      | Hex Code | Usage                                           |
| ------------------ | -------- | ----------------------------------------------- |
| **Primary**        | #A8D8FF  | Active goal cards, main interaction elements    |
| **Secondary**      | #FFD1DC  | Accent highlights, secondary actions            |
| **Success**        | #A8E6CF  | Goal completion confirmations, success states   |
| **Warning**        | #FFE8B6  | Urgent/deadline warnings, goals within 3 days   |
| **Error**          | #FF9999  | Validation errors, destructive actions (delete) |
| **Neutral Light**  | #F5F5F5  | Background, light surfaces                      |
| **Neutral Medium** | #E8E8E8  | Borders, dividers, subtle separations           |
| **Text Dark**      | #333333  | Primary text content, high contrast             |
| **Text Medium**    | #666666  | Secondary text, labels                          |

All colors meet minimum 4.5:1 contrast ratio for readability on light backgrounds.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Users can add a new goal using the modal form in under 30 seconds
- **SC-002**: The initial page loads and displays all active and completed goals in under 2 seconds
- **SC-003**: Checking a goal's checkbox moves it to the completed column within 1 second in at least 9 out of 10 manual test attempts
- **SC-004**: In manual validation, 100% of active goals with 0-3 days left are highlighted and 100% of active goals with more than 3 days left are not highlighted
- **SC-005**: Users can clearly identify the most urgent goals at a glance (goals sorted by days left and highlighted)
- **SC-006**: All goals persist across page refreshes without loss of data
- **SC-007**: The application is fully usable and readable on both mobile and desktop viewports, meeting all primary user flows at 360px, 768px, and 1024px+ widths without layout breakage or hidden critical actions
- **SC-008**: Goal deletion is permanent—no undo available, but users can recreate goals if needed

## Assumptions

- This is a single-user, browser-based application for the initial page setup (no multi-user or authentication required)
- Goal data is stored in the browser's local storage (persists per device; transition to backend storage can occur in future features)
- The application supports both mobile and desktop browsers with responsive behavior for all primary user flows
- End dates are treated as "goals due by end of this day"; countdown begins at 00:00 and resets daily
- The "within 3 days" deadline for highlighting is inclusive (e.g., a goal due in exactly 3 days is highlighted)
- Users are responsible for manually checking off goals; there are no automated status changes
- The application UI uses the user's local timezone for date calculations
- Goals past their deadline remain in the active column and are not automatically archived or hidden
