# Research: Doit Initial Page Setup

## Decision 1: Persist goals in browser localStorage

- Decision: Use browser `localStorage` as the sole persistence layer for this feature.
- Rationale: The feature is single-user and browser-scoped. `localStorage` satisfies FR-012 with minimal operational complexity and no backend dependency.
- Alternatives considered:
  - Backend API + database: Rejected for this phase due to unnecessary infrastructure overhead.
  - IndexedDB: Rejected because data shape and volume are simple; `localStorage` is sufficient.

## Decision 2: Build UI with shadcn components on Next.js App Router

- Decision: Use shadcn/ui components for modal, form controls, buttons, cards, checkbox, and dialog structure.
- Rationale: shadcn components are composable, accessible-by-default patterns that accelerate consistent implementation while keeping code ownership in-repo.
- Alternatives considered:
  - Hand-rolled components only: Rejected due to higher implementation effort and greater accessibility risk.
  - Full UI framework replacement: Rejected to keep dependency scope minimal.

## Decision 3: Theme with Tailwind v4 `@theme` tokens

- Decision: Define pastel design tokens using Tailwind v4 `@theme` in global styles and consume via utilities.
- Rationale: Matches requested implementation approach, keeps theme centralized, and aligns with Next.js CSS guidance for Tailwind v4.
- Alternatives considered:
  - Tailwind config theme extension (v3 style): Rejected because project is on Tailwind v4.
  - Inline color literals in components: Rejected due to poor maintainability and inconsistency risk.

## Decision 4: Date handling and formatting via date-fns

- Decision: Use `date-fns` for day-difference calculation, display formatting, and normalization to local day boundaries.
- Rationale: Reliable, focused date utilities reduce off-by-one and timezone edge-case risk in countdown logic (FR-002/FR-003).
- Alternatives considered:
  - Native `Date` only: Rejected due to more verbose edge-case handling.
  - dayjs/luxon: Rejected to follow explicit requirement for date-fns.

## Decision 5: Validation behavior in modal

- Decision: Inline form validation with immediate field-level errors; disable create action until valid.
- Rationale: Directly matches clarified requirement FR-009 and improves completion speed for SC-001.
- Alternatives considered:
  - Submit-only validation with toast: Rejected because it delays corrective feedback.
  - Allow invalid submission and sanitize silently: Rejected due to poor UX clarity.

## Decision 6: Responsive interpretation under constitution

- Decision: Implement responsive two-column behavior with single-column fallback on narrow screens.
- Rationale: Constitution requires responsive behavior for mobile and desktop. This is applied while preserving the desktop-focused primary UX from the spec.
- Alternatives considered:
  - Desktop-only layout: Rejected due to constitution conflict.
  - Separate mobile app flow: Rejected as out of scope.

## Decision 7: No automated tests for this feature

- Decision: Do not add unit, integration, contract, or e2e tests.
- Rationale: Matches explicit project constitution and user instruction.
- Alternatives considered:
  - Add minimal unit tests: Rejected by governing constraint.

## Best-practice notes from local Next.js docs

- Tailwind v4 setup should use `@tailwindcss/postcss` and import Tailwind in global CSS.
- App Router remains the target architecture for this repository.
