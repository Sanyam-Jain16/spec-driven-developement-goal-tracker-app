# Contract: Goal Storage with Order State (localStorage)

## Key

- `doit.goals.v1`

## Envelope

```json
{
  "version": 1,
  "goals": [],
  "order": {
    "active": [],
    "completed": [],
    "manualActive": false,
    "manualCompleted": false
  }
}
```

## Goal schema

```json
{
  "id": "string",
  "title": "string",
  "endDate": "yyyy-MM-dd",
  "status": "active | completed",
  "createdAt": "ISO timestamp",
  "completedAt": "ISO timestamp | null"
}
```

## Order schema

```json
{
  "active": ["goal-id-1", "goal-id-2"],
  "completed": ["goal-id-3"],
  "manualActive": true,
  "manualCompleted": false
}
```

## Invariants

- Every goal ID appears in at most one order list.
- `order.active` contains only goals with `status=active` after normalization.
- `order.completed` contains only goals with `status=completed` after normalization.
- If `manualActive=false`, render ordering for active list uses urgency rules.
- If `manualCompleted=false`, render ordering for completed list uses default completed ordering.

## Recovery and normalization

- Missing `order` object: initialize empty arrays and both manual flags to `false`.
- Unknown IDs in order arrays: remove during normalization.
- Missing known IDs: append to end of corresponding list.
- Corrupt JSON: recover to empty envelope with default order state.
