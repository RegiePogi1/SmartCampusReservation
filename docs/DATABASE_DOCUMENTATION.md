# Database Documentation

## 1. Database technology

The project uses PostgreSQL 16-compatible databases. `server/src/db/schema.sql` creates `btree_gist`, tables, constraints, indexes, and seeded resource types.

The migration script executes `schema.sql` through `server/src/db/migrate.js`. It uses `CREATE ... IF NOT EXISTS` and is repeatable for initial setup, but it does not maintain a migration-version table.

## 2. Entity relationship model

```mermaid
erDiagram
    USERS ||--o{ AUTH_SESSIONS : owns
    USERS ||--o{ RESERVATIONS : reserved_user
    USERS ||--o{ RESERVATIONS : creator
    USERS ||--o{ MAINTENANCE_BLOCKS : creates
    USERS ||--o{ RESERVATION_STATUS_HISTORY : changes
    RESOURCE_TYPES ||--o{ RESOURCES : categorizes
    RESOURCES ||--o{ RESERVATIONS : receives
    RESOURCES ||--o{ MAINTENANCE_BLOCKS : receives
    RESOURCES ||--o{ SCHEDULE_OCCUPANCY : has
    RESERVATIONS ||--o| SCHEDULE_OCCUPANCY : occupies
    MAINTENANCE_BLOCKS ||--o| SCHEDULE_OCCUPANCY : blocks
    RESERVATIONS ||--o{ RESERVATION_STATUS_HISTORY : records
```

## 3. `users`

| Column | Type | Constraints |
|---|---|---|
| `id` | `BIGINT` identity | Primary key |
| `full_name` | `TEXT` | Trimmed length 2-120 |
| `email` | `TEXT` | Unique, lowercase |
| `password_hash` | `TEXT` | Required |
| `role` | `TEXT` | Student, Instructor, or Staff |
| `created_at` | `TIMESTAMPTZ` | Default now |
| `updated_at` | `TIMESTAMPTZ` | Default now |

Public registration supplies the default Student role.

## 4. `auth_sessions`

| Column | Type | Constraints |
|---|---|---|
| `id` | `UUID` | Primary key |
| `user_id` | `BIGINT` | Foreign key to users |
| `expires_at` | `TIMESTAMPTZ` | Required |
| `revoked_at` | `TIMESTAMPTZ` | Nullable |
| `created_at` | `TIMESTAMPTZ` | Default now |

Login creates an 8-hour row. Logout sets `revoked_at`.

## 5. `resource_types`

| Column | Type | Constraints |
|---|---|---|
| `id` | `SMALLINT` identity | Primary key |
| `name` | `TEXT` | Unique |

The migration seeds Study Room, Lecture Hall, Laboratory Equipment, and Event Space.

## 6. `resources`

| Column | Type | Constraints |
|---|---|---|
| `id` | `BIGINT` identity | Primary key |
| `name` | `TEXT` | Required |
| `resource_type_id` | `SMALLINT` | Foreign key |
| `description` | `TEXT` | Default empty |
| `location` | `TEXT` | Required |
| `capacity` | `INT` | Greater than zero |
| `image_url` | `TEXT` | Nullable |
| `status` | `TEXT` | Active or Unavailable |
| `opens_at` | `TIME` | Default 08:00 |
| `closes_at` | `TIME` | Default 18:00 |
| `max_duration_minutes` | `INT` | 30-1440 |
| `booking_window_days` | `INT` | 1-365 |
| `requires_approval` | `BOOLEAN` | Default false |
| `allowed_roles` | `TEXT[]` | At least one role |
| `created_at` | `TIMESTAMPTZ` | Default now |
| `updated_at` | `TIMESTAMPTZ` | Default now |

Additional constraints require closing time after opening time and at least one allowed role.

The `image_url` column is stored but not rendered or edited by the current Staff UI.

## 7. `reservations`

| Column | Type | Constraints |
|---|---|---|
| `id` | `BIGINT` identity | Primary key |
| `reference` | `TEXT` | Unique |
| `resource_id` | `BIGINT` | Foreign key |
| `user_id` | `BIGINT` | Reserved-for user |
| `creator_id` | `BIGINT` | Creating user |
| `starts_at` | `TIMESTAMPTZ` | Required |
| `ends_at` | `TIMESTAMPTZ` | Required; after start |
| `purpose` | `TEXT` | Trimmed length 3-500 |
| `notes` | `TEXT` | Default empty |
| `status` | `TEXT` | Pending, Confirmed, Cancelled, Rejected, or Completed |
| `created_at` | `TIMESTAMPTZ` | Default now |
| `updated_at` | `TIMESTAMPTZ` | Default now |

Normal references begin with `SCR-`. Demo references use `DEMO-`; performance references use `PERF-`.

## 8. `maintenance_blocks`

| Column | Type | Constraints |
|---|---|---|
| `id` | `BIGINT` identity | Primary key |
| `resource_id` | `BIGINT` | Foreign key |
| `starts_at` | `TIMESTAMPTZ` | Required |
| `ends_at` | `TIMESTAMPTZ` | Required; after start |
| `reason` | `TEXT` | Required |
| `created_by` | `BIGINT` | Foreign key |
| `created_at` | `TIMESTAMPTZ` | Default now |

## 9. `schedule_occupancy`

| Column | Type | Constraints |
|---|---|---|
| `id` | `BIGINT` identity | Primary key |
| `resource_id` | `BIGINT` | Foreign key |
| `reservation_id` | `BIGINT` | Nullable unique foreign key |
| `block_id` | `BIGINT` | Nullable unique foreign key |
| `starts_at` | `TIMESTAMPTZ` | Required |
| `ends_at` | `TIMESTAMPTZ` | Required; after start |

An occupancy row must reference exactly one reservation or maintenance block. The GiST exclusion constraint compares `resource_id` and a half-open `tstzrange`.

```text
[starts_at, ends_at)
```

Adjacent intervals do not overlap. Partial overlap is rejected.

## 10. `reservation_status_history`

| Column | Type | Constraints |
|---|---|---|
| `id` | `BIGINT` identity | Primary key |
| `reservation_id` | `BIGINT` | Foreign key |
| `previous_status` | `TEXT` | Nullable |
| `new_status` | `TEXT` | Required |
| `changed_by` | `BIGINT` | Nullable foreign key |
| `changed_at` | `TIMESTAMPTZ` | Default now |

Automatic sweep changes set `changed_by` to null.

## 11. Indexes

| Index | Columns |
|---|---|
| `resources_search_idx` | resource type, status, capacity |
| `reservations_user_idx` | user, descending start |
| `reservations_resource_idx` | resource, start |
| `occupancy_resource_idx` | resource, start |

## 12. Seed behavior

Demo seeding requires `DEMO_MODE=true`. It creates five users, 20 resources, example reservations, and a maintenance block.

Performance seeding requires `PERFORMANCE_SEED=true`, `DATABASE_TEST_URL`, and `DATABASE_URL` exactly matching `DATABASE_TEST_URL`. It creates 500 study resources and up to 10,000 reservations.

## 13. Backup considerations

The application has no built-in backup command. Docker Compose uses a local named volume. Hosted deployments require provider-managed backup and restore configuration.
