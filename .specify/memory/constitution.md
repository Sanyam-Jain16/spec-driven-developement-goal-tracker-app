<!--
Sync Impact Report
- Version change: template (unversioned) -> 1.0.0
- Modified principles:
	- Placeholder principle 1 -> I. Clean Code Is Mandatory
	- Placeholder principle 2 -> II. UX Must Stay Simple
	- Placeholder principle 3 -> III. Responsive Design Is Required
	- Placeholder principle 4 -> IV. Dependencies Must Be Minimal
	- Placeholder principle 5 -> V. Automated Testing Is Prohibited (Superseding)
- Added sections:
	- Technical Constraints
	- Workflow & Review Rules
- Removed sections:
	- None
- Templates requiring updates:
	- ✅ updated: .specify/templates/plan-template.md
	- ✅ updated: .specify/templates/spec-template.md
	- ✅ updated: .specify/templates/tasks-template.md
	- ✅ checked: .specify/templates/commands/*.md (directory not present)
	- ✅ updated: README.md
- Follow-up TODOs:
	- None
-->

# Spec Next App Constitution

## Core Principles

### I. Clean Code Is Mandatory

All production code MUST prioritize readability, clear naming, small composable units,
and removal of dead or duplicated logic. Every change MUST leave touched files cleaner than
before or explicitly document why cleanup is deferred.
Rationale: clear code reduces defects and keeps iteration speed high.

### II. UX Must Stay Simple

User experiences MUST minimize cognitive load, avoid unnecessary interaction steps, and
favor obvious defaults over feature-heavy flows. New UI work MUST justify any added
complexity with explicit user value.
Rationale: simple interactions improve adoption and reduce support burden.

### III. Responsive Design Is Required

All user-facing interfaces MUST work on mobile and desktop viewports, with layout behavior
verified through manual viewport checks before completion. UI regressions on small screens
or large screens are release blockers.
Rationale: responsive behavior is a baseline requirement for modern web delivery.

### IV. Dependencies Must Be Minimal

New packages MUST NOT be introduced unless native platform capabilities or existing project
dependencies cannot reasonably solve the problem. Any approved dependency addition MUST be
documented with scope, maintenance status, and expected removal cost.
Rationale: fewer dependencies lower supply-chain risk and maintenance overhead.

### V. Automated Testing Is Prohibited (Superseding)

Unit, integration, contract, and end-to-end automated tests MUST NOT be added, generated,
or required in this repository. If any template, script, or instruction conflicts with this
rule, this principle takes precedence and supersedes that guidance.
Rationale: this project intentionally relies on lightweight manual validation over test suite
maintenance.

## Technical Constraints

The implementation stack for this project is mandatory and MUST remain:

- Next.js
- React
- Tailwind CSS

Contributors MUST align package choices and architecture with these technologies and MUST NOT
replace them with alternate frameworks without a constitution amendment.

## Workflow & Review Rules

Every feature spec, plan, and tasks artifact MUST include manual validation criteria rather
than automated test requirements.
Every pull request review MUST verify:

- adherence to clean code practices,
- UX simplicity for changed user flows,
- responsive behavior on mobile and desktop,
- no unnecessary new dependencies,
- and no introduction of automated test assets.

## Governance

This constitution supersedes conflicting process notes, templates, and local guidance.
Amendments require:

1. A documented change proposal describing impact on active templates and workflows.
2. Explicit approval by project maintainers.
3. A synchronization pass updating all affected `.specify/templates/*` artifacts.

Versioning policy follows semantic versioning:

- MAJOR for incompatible governance or principle removals/redefinitions.
- MINOR for new principles/sections or materially expanded requirements.
- PATCH for clarifications, wording improvements, and typo-only edits.

Compliance review expectations:

- Constitution compliance MUST be checked during plan generation, task generation,
  and pull request review.
- Any non-compliant change MUST be corrected before merge.

**Version**: 1.0.0 | **Ratified**: 2026-03-26 | **Last Amended**: 2026-03-26
