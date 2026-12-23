# System Architecture

## 1. Deployment topology

```mermaid
flowchart TB
    Browser --> V[Vercel React/Vite]
    V -->|/api rewrite| R[Render Express]
    R --> P[(PostgreSQL)]
```

Local topology:

```mermaid
flowchart LR
    V[Vite 5173] -->|/api proxy| E[Express 3001]
    E --> D[(Docker PostgreSQL)]
```

## 2. Frontend architecture

The frontend is a single React application in `client/src/main.jsx`, with routes managed by React Router. It has role-specific navigation and uses:

- `useLoad` for API loading/error/reload behavior
- Shared API helper with credentials and CSRF headers
- Reusable loading, empty, status, and field components
- Responsive desktop, tablet, and mobile CSS

Main components include `Auth`, `Dashboard`, `Resources`, `ResourceDetails`, `Calendar`, `Reserve`, `Confirmation`, `MyReservations`, `ReservationDetails`, `StaffDashboard`, `ResourceManagement`, `StaffReservations`, `StaffSchedule`, `BlocksPanel`, and `Accounts`.

## 3. Backend architecture

| Module | Responsibility |
|---|---|
| `app.js` | Middleware, routes, validation, authorization |
| `rules.js` | Domain and timezone rules |
| `pool.js` | PostgreSQL pool and transactions |
| `schema.sql` | Database structure |
| `migrate.js` | Reapply schema |
| `seed.js` | Demo data |
| `bootstrap-staff.js` | First Staff account |
| `seed-performance.js` | Isolated performance dataset |
| `sweep.js` | Expired reservation maintenance |

## 4. Request lifecycle

```mermaid
sequenceDiagram
    participant B as Browser
    participant E as Express
    participant A as Auth/CSRF
    participant D as PostgreSQL

    B->>E: HTTP request
    E->>E: Helmet/CORS/JSON/cookie middleware
    E->>A: Authentication and CSRF
    A-->>E: User or denial
    E->>E: Zod/domain validation
    E->>D: Query or transaction
    D-->>E: Result
    E-->>B: JSON
```

## 5. Authentication sequence

```mermaid
sequenceDiagram
    participant B as Browser
    participant A as API
    participant D as PostgreSQL

    B->>A: Login credentials
    A->>D: Find user
    A->>A: Verify bcrypt hash
    A->>D: Insert auth session
    A-->>B: HttpOnly JWT cookie and readable CSRF cookie
    B->>A: Protected request
    A->>A: Verify JWT
    A->>D: Verify session and current role
    D-->>A: User state
    A-->>B: Response
```

## 6. Reservation transaction

```mermaid
sequenceDiagram
    participant U as User
    participant A as API
    participant D as PostgreSQL

    U->>A: POST /api/reservations
    A->>A: Validate request and booking rules
    A->>D: Begin transaction
    A->>D: Lock resource
    A->>D: Revalidate and check occupancy
    A->>D: Insert reservation
    A->>D: Insert occupancy
    A->>D: Insert status history
    A->>D: Commit
    A-->>U: 201 reservation or 409 conflict
```

The resource row lock and GiST exclusion constraint are intended to provide concurrency protection. Parallel behavior must be verified with a live database.

## 7. Database relationships

```mermaid
erDiagram
    USERS ||--o{ AUTH_SESSIONS : owns
    USERS ||--o{ RESERVATIONS : reserves
    USERS ||--o{ RESERVATIONS : creates
    USERS ||--o{ MAINTENANCE_BLOCKS : creates
    RESOURCE_TYPES ||--o{ RESOURCES : categorizes
    RESOURCES ||--o{ RESERVATIONS : receives
    RESOURCES ||--o{ MAINTENANCE_BLOCKS : receives
    RESOURCES ||--o{ SCHEDULE_OCCUPANCY : has
    RESERVATIONS ||--o| SCHEDULE_OCCUPANCY : occupies
    MAINTENANCE_BLOCKS ||--o| SCHEDULE_OCCUPANCY : blocks
    RESERVATIONS ||--o{ RESERVATION_STATUS_HISTORY : records
```

## 8. Status sweep

The API invokes `sweepExpired()` at startup and every 60 seconds:

```mermaid
flowchart TD
    A[Start sweep] --> B[Begin transaction]
    B --> C[Reject expired Pending]
    B --> D[Complete ended Confirmed]
    C --> E[Delete occupancy]
    D --> E
    E --> F[Insert status history]
    F --> G[Commit]
```

## 9. Time handling

Local date/time values are interpreted in `CAMPUS_TIMEZONE`, default `Asia/Manila`. PostgreSQL stores aware timestamps as `TIMESTAMPTZ`.
