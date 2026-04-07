# Implementation Plan: Drag-and-Drop Goal Reordering

**Branch**: `002-goal-drag-reorder` | **Date**: 2026-04-07 | **Spec**: `/specs/002-goal-drag-reorder/spec.md`
**Input**: Feature specification from `/specs/002-goal-drag-reorder/spec.md`

## Summary

Implement sortable active/completed goal lists with pointer drag-and-drop and keyboard move up/down controls, persist manual order in localStorage, and preserve existing add/complete/delete flows. The implementation will use a sortable library (SortableJS) for pointer interactions and Tailwind styling for drag states and reorder controls.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19.2.4, Next.js 16.2.1  
**Primary Dependencies**: Next.js, React, Tailwind CSS v4, SortableJS (for list item sorting), existing shadcn UI components  
**Storage**: Browser localStorage (`doit.goals.v1`) with extended order metadata  
**Validation**: Manual validation only; no automated tests whatsoever  
**Target Platform**: Modern desktop and mobile browsers
**Project Type**: Web application (single Next.js App Router project)  
**Performance Goals**: Reorder feedback appears immediately and remains accurate with up to 500 goals per list  
**Constraints**: No automated tests, no backend/API changes, maintain existing Next.js + React + Tailwind stack, keep UX simple  
**Scale/Scope**: Single-user local app; 0-500 goals per list across active/completed columns

### Dependency Governance

- `sortablejs`
  - Scope: Pointer drag-and-drop sorting for list items in active and completed columns.
  - Maintenance status: Mature and actively used drag-and-drop library.
  - Expected removal cost: Medium. Requires replacing drag wiring in goal list components while preserving storage/order model.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Phase 0

- Clean code rules are explicitly applied to touched files. PASS
- UX flows remain simple with no unnecessary complexity. PASS
- Responsive behavior is verified for mobile and desktop viewports. PASS (included in UI contract and quickstart)
- New dependencies are avoided or justified with clear necessity. PASS (`sortablejs` is the only new dependency and is core to the feature)
- No automated tests (unit, integration, contract, e2e) are introduced. PASS
- Stack remains Next.js + React + Tailwind CSS. PASS

### Post-Phase 1 Re-check

- Data model and contracts preserve straightforward add/complete/delete/reorder behavior. PASS
- UI interaction contract includes accessible keyboard reorder alternative. PASS
- Quickstart contains mobile and desktop manual validation steps. PASS
- Dependency scope remains minimal and justified for drag behavior. PASS
- No automated tests were planned or generated. PASS
- Stack constraints remain unchanged. PASS

## Project Structure

### Documentation (this feature)

```text
specs/002-goal-drag-reorder/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── storage-contract.md
│   └── ui-contract.md
└── tasks.md
```

### Source Code (repository root)

```text
app/
└── page.tsx

components/
├── goal/
│   ├── goal-columns.tsx
│   ├── goal-card.tsx
│   └── add-goal-dialog.tsx
└── ui/

lib/
├── goals-storage.ts
├── goals-selectors.ts
├── date-utils.ts
└── utils.ts

types/
└── goal.ts
```

**Structure Decision**: Keep the existing single-project App Router structure. Implement ordering logic in `lib/` and `types/`, and integrate sortable/keyboard interactions inside `components/goal/goal-columns.tsx` with minimal changes to other files.

## Complexity Tracking

No constitution violations require justification.
