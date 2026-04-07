# Contract: Goal Storage (localStorage)

## Key

- `doit.goals.v1`

## Envelope

```json
{
  "version": 1,
  "goals": []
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

## Invariants

- `title` is non-empty after trim.
- `endDate` is not in the past at creation time.
- `completedAt` must be non-null only when `status=completed`.
- Unknown fields are ignored during reads.

## Error handling

- Corrupt JSON: recover to empty envelope.
- Version mismatch: attempt migration, otherwise recover to empty envelope.
