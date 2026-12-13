# Database schema

`server/src/db/schema.sql` is the idempotent initial migration. It enables `btree_gist` and creates:

```mermaid
erDiagram
  users ||--o{ auth_sessions : owns
  users ||--o{ reservations : books
  users ||--o{ maintenance_blocks : creates
  resource_types ||--o{ resources : classifies
  resources ||--o{ reservations : contains
  resources ||--o{ maintenance_blocks : has
  resources ||--o{ schedule_occupancy : occupies
  reservations ||--o| schedule_occupancy : holds
  maintenance_blocks ||--o| schedule_occupancy : holds
  reservations ||--o{ reservation_status_history : records
```

`schedule_occupancy` has a GiST exclusion constraint over `(resource_id, tstzrange(starts_at,ends_at,'[)'))`. A row belongs to exactly one reservation or maintenance block. Removing occupancy on cancellation, rejection, or completion releases its interval. All history records remain. Foreign keys prevent orphaned users, resources, and reservations.

The app stores all intervals as `TIMESTAMPTZ`; date and time inputs are interpreted in `CAMPUS_TIMEZONE` (default `Asia/Manila`).
