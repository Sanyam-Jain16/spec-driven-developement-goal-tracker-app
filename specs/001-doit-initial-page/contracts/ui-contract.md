# Contract: Initial Page UI Behavior

## Primary views

- Active Goals list
- Completed Goals list
- Add Goal modal dialog

## User interactions

- `click Add Goal`: open modal.
- `type title`: update title field with inline validation.
- `pick end date`: update endDate field with inline validation.
- `submit create`: if valid, create goal, persist, close modal, refresh lists.
- `check active goal`: move goal to completed list immediately.
- `click delete`: remove goal immediately from current list and storage.

## Rendering rules

- Active goals sorted by ascending `daysLeft`.
- Goals with `daysLeft <= 3` use warning highlight styling.
- Deadline passed goals show `0 days left`.
- Empty states shown per column when no items exist.

## Accessibility baseline

- Semantic landmarks and headings for list sections.
- Inputs have associated labels.
- Dialog is keyboard operable (`Tab`, `Shift+Tab`, `Esc`).
- Actions are screen-reader discoverable through clear text/labels.
