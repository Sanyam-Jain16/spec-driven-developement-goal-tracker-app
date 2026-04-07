# Implementation Plan: Doit Initial Page Setup

**Branch**: `001-doit-initial-page` | **Date**: 2026-04-06 | **Spec**: `/specs/001-doit-initial-page/spec.md`
**Input**: Feature specification from `/specs/001-doit-initial-page/spec.md`

## Summary

Implement the initial Doit page as an App Router Next.js feature with two goal columns (active/completed), countdown badges, urgency highlighting, add-goal modal, complete/delete interactions, and persistent local storage. UI will use shadcn components, theme colors via Tailwind v4 `@theme`, and date calculations/formatting via date-fns.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19.2.4, Next.js 16.2.1  
**Primary Dependencies**: Next.js, React, Tailwind CSS v4, shadcn/ui (Radix-based components), date-fns  
**Storage**: Browser localStorage (`doit.goals.v1`)  
**Validation**: Manual validation only; inline form validation in UI; no automated tests  
**Target Platform**: Modern browsers (desktop-first UX with responsive mobile support to satisfy constitution)  
**Project Type**: Web application (single Next.js App Router project)  
**Performance Goals**: Initial page render with persisted data under 2s; complete/delete interactions perceived as instant; sorted and highlighted goals accurate on render  
**Constraints**: No unit/integration/e2e tests, preserve Next.js + React + Tailwind stack, minimize dependencies, use Tailwind `@theme` pastel tokens, local timezone date semantics, no backend for this feature  
**Scale/Scope**: Single-user local app, expected low-to-moderate local goal count (0-500 goals)

### Dependency Governance

- `date-fns`
  - Scope: Date parsing, normalization, relative calculations, and formatted display for due-date UX.
  - Maintenance status: Actively maintained, stable, widely adopted utility library.
  - Expected removal cost: Medium. Requires replacing date helpers in `lib/date-utils.ts` and related UI formatting/sorting call sites; data model remains unchanged.
- `shadcn/ui`
  - Scope: Reusable accessible UI building blocks (dialog, inputs, buttons, cards) used by goal creation and list interactions.
  - Maintenance status: Actively maintained upstream pattern/library ecosystem (Radix-based), with local vendored components under project control.
  - Expected removal cost: Medium to high. Requires component-by-component UI refactor and style/state wiring updates in goal-related component files; business logic and storage contracts remain unchanged.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Phase 0

- Clean code rules are explicitly applied to touched files. PASS
- UX flows remain simple with no unnecessary complexity. PASS
- Responsive behavior is verified for mobile and desktop viewports. PASS (implemented as responsive layout rule in design)
- New dependencies are avoided or justified with clear necessity. PASS (date-fns and shadcn are justified for date correctness and accessible UI primitives)
- No automated tests (unit, integration, contract, e2e) are introduced. PASS
- Stack remains Next.js + React + Tailwind CSS. PASS

### Post-Phase 1 Re-check

- Data model and contracts keep implementation straightforward and readable. PASS
- UI contract preserves simple create/complete/delete flow. PASS
- Quickstart includes desktop and narrow viewport validation steps. PASS
- Dependency additions remain minimal and feature-justified. PASS
- No automated tests were planned or generated. PASS
- No stack deviations introduced. PASS

## Project Structure

### Documentation (this feature)

```text
specs/001-doit-initial-page/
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
├── globals.css
├── layout.tsx
└── page.tsx

components/
├── goal/
│   ├── add-goal-dialog.tsx
│   ├── goal-card.tsx
│   └── goal-columns.tsx
└── ui/                   # shadcn components

lib/
├── goals-storage.ts
├── goals-selectors.ts
└── date-utils.ts

types/
└── goal.ts
```

**Structure Decision**: Keep a single App Router project and add feature-oriented folders (`components/goal`, `lib`, `types`) for maintainability while reusing `app/` entry points.

## Complexity Tracking

No constitution violations require justification.
