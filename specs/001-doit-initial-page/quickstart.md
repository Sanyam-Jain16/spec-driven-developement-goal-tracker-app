# Quickstart: Doit Initial Page Setup

## Prerequisites

- Node.js 20+
- pnpm

## Install dependencies

All dependencies are already installed. To reinstall from scratch:

```bash
pnpm install
```

Key packages added for this feature:

| Package     | Version | Purpose                                                                 |
| ----------- | ------- | ----------------------------------------------------------------------- |
| `date-fns`  | 4.x     | Local-day calculation, `daysLeft`, date validation                      |
| `shadcn/ui` | latest  | Accessible UI primitives (Dialog, Input, Label, Button, Card, Checkbox) |

## Run the app

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Build for production

```bash
pnpm build
pnpm start
```

## Theme setup (Tailwind v4 `@theme`)

Pastel design tokens are defined in `app/globals.css` under `@theme`:

| Token                         | Hex     | Usage                            |
| ----------------------------- | ------- | -------------------------------- |
| `--color-doit-primary`        | #A8D8FF | Active goal card background      |
| `--color-doit-warning`        | #FFE8B6 | Urgent goals (≤3 days)           |
| `--color-doit-success`        | #A8E6CF | Completed state accents          |
| `--color-doit-error`          | #FF9999 | Validation errors, delete button |
| `--color-doit-neutral-light`  | #F5F5F5 | Page background                  |
| `--color-doit-neutral-medium` | #E8E8E8 | Borders                          |
| `--color-doit-text-dark`      | #333333 | Primary body text                |
| `--color-doit-text-medium`    | #666666 | Secondary / label text           |

Use as Tailwind utilities: `bg-doit-primary`, `text-doit-warning-fg`, etc.

## Key source files

| File                                  | Role                                                    |
| ------------------------------------- | ------------------------------------------------------- |
| `app/page.tsx`                        | Page state orchestration, goal CRUD, persistence wiring |
| `components/goal/goal-columns.tsx`    | Two-column responsive layout (active / completed)       |
| `components/goal/goal-card.tsx`       | Individual goal row with countdown, checkbox, delete    |
| `components/goal/add-goal-dialog.tsx` | Add-goal modal with inline validation                   |
| `lib/goals-storage.ts`                | localStorage read/write/recovery helpers                |
| `lib/goals-selectors.ts`              | Derived sorted active/completed goal lists              |
| `lib/date-utils.ts`                   | `daysLeft`, urgency threshold, display formatting       |
| `types/goal.ts`                       | Domain types and storage schema interfaces              |

## Manual validation checklist

Run through `specs/001-doit-initial-page/checklists/manual-validation.md` at:

- 360px viewport (Chrome DevTools → Responsive → 360px)
- 768px viewport
- 1024px+ viewport (default desktop)

Key flows to validate:

- Layout shows Active Goals and Completed Goals columns at 1024px+
- On 360px/768px, layout stacks to single column; all actions reachable
- Add Goal button opens modal; inline validation shows for empty title or past date
- Create button disabled until both title (non-empty) and date (today or future) are valid
- New goal appears in Active Goals with correct `N days left` badge
- Goals with `daysLeft ≤ 3` shown with warning/peach highlight
- Checking a goal moves it to Completed Goals immediately
- Delete removes goals permanently; refresh confirms removal
- localStorage `doit.goals.v1` persists all goals across reload

## Notes

- No automated tests are added by design (constitution: Automated Testing Is Prohibited).
- Data stored in browser localStorage only; clearing browser storage resets goals.
