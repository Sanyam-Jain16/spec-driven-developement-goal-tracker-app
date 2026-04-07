# Quickstart: Drag-and-Drop Goal Reordering

## Prerequisites

- Node.js 20+
- pnpm

## Install dependencies

```bash
pnpm install
pnpm add sortablejs
pnpm add -D @types/sortablejs
```

## Run the app

```bash
pnpm dev
```

Open http://localhost:3000.

## Build for production

```bash
pnpm build
pnpm start
```

## Key implementation files

- `app/page.tsx`: state updates for create/complete/delete and order persistence wiring
- `components/goal/goal-columns.tsx`: sortable list containers and keyboard reorder controls
- `components/goal/goal-card.tsx`: optional drag-handle affordance and move controls UI
- `lib/goals-storage.ts`: envelope read/write and order-state normalization
- `lib/goals-selectors.ts`: hybrid ordering logic (urgency before first reorder, manual afterward)
- `types/goal.ts`: storage envelope/order type updates

## Manual validation checklist

Desktop (1024px+):

- Drag an active goal above another active goal; order updates immediately.
- Drag an active goal below another active goal; unaffected items keep relative order.
- Drag a completed goal to a new position in completed list; order updates immediately.
- Refresh page; both lists keep reordered positions.
- Use keyboard `Move up` and `Move down` controls to reorder without pointer drag.

Mobile (360px and 768px):

- Drag-and-drop gesture works in stacked layout.
- Keyboard controls remain visible and operable when focus is on goal actions.
- Add goal after manual ordering is active; new goal appears at end of active list.

Edge checks:

- Cancel drag before drop; list order does not change.
- Delete reordered goal; list remains stable with no gaps.
- Complete reordered active goal; it is appended to completed list end.

## Notes

- No automated tests are added for this feature.
- Validation is manual only, consistent with project constitution and user instruction.
