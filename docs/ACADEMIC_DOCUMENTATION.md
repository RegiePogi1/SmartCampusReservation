# Academic Project Documentation

## SmartCampus Reserve

## 1. Introduction

SmartCampus Reserve is a web-based campus resource reservation system implemented with React, Express, and PostgreSQL. It allows authorized users to discover rooms and equipment, check daily availability, create reservations, and track status. Facility Staff manage resources, maintenance blocks, reservations, and account roles.

## 2. Problem statement

Campus reservations require coordinated handling of resource details, operating hours, role eligibility, approval policies, maintenance, and occupied intervals. Informal allocation methods do not guarantee overlap prevention or durable status history. The project centralizes these concerns in a three-tier application.

## 3. Objectives

1. Provide campus-email registration and authenticated access.
2. Provide role-based browsing and reservation functions.
3. Validate future intervals and resource booking rules.
4. Prevent overlapping reservations and maintenance blocks.
5. Support immediate confirmation or Staff approval.
6. Preserve status history.
7. Provide Staff resource and account administration.

## 4. Scope

### Implemented scope

- Public registration with a configurable campus email suffix
- Login, logout, revocable sessions, and current-user lookup
- Student, Instructor, and Staff roles
- Resource search and filters
- Availability calendar
- Reservation creation, history, details, and cancellation
- Alternative slot/resource conflict responses
- Staff resource management
- Staff maintenance blocks
- Staff status management and account-role management
- PostgreSQL scheduling constraints and status sweep

### Explicit exclusions

- Password reset
- Email ownership verification
- Email/SMS notifications
- Payment processing
- Asset inventory and checkout
- Real image upload
- Pagination controls
- Formal migration framework
- API versioning
- Backup/restore UI

## 5. Methodology

The implementation separates presentation, API, rules, and persistence:

```mermaid
flowchart LR
    A[React components] --> B[Express routes]
    B --> C[Zod and domain rules]
    C --> D[(PostgreSQL)]
```

React manages browser state and routes. Express performs authentication, authorization, validation, and transactions. Shared rule functions implement overlap, eligibility, and lifecycle behavior. PostgreSQL stores data and enforces constraints.

## 6. System requirements summary

| Area | Implemented requirement |
|---|---|
| Registration | Campus suffix, password confirmation, Student default |
| Authentication | bcrypt, JWT cookie, revocable database session |
| Reservations | Future interval, role, status, limits, and occupancy validation |
| Availability | Daily booked/blocked interval lookup |
| Approval | Optional Pending status |
| Staff | Resource, block, reservation, dashboard, and role management |
| Integrity | Foreign keys, checks, indexes, GiST exclusion |

## 7. System design

### 7.1 Context architecture

```mermaid
flowchart LR
    U[Browser user] --> C[React/Vite]
    C -->|Cookies and JSON| E[Express API]
    E -->|Parameterized SQL| P[(PostgreSQL)]
```

### 7.2 Role workflow

```mermaid
flowchart TD
    V[Visitor] --> R[Register]
    R --> S[Student]
    S --> B[Browse resources]
    B --> Q[Create reservation]
    I[Instructor] --> B
    Q --> P[Pending or Confirmed]
    F[Staff] --> M[Manage resources and blocks]
    F --> A[Manage reservations and roles]
    P --> L[Cancel or lifecycle decision]
```

### 7.3 Reservation lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending: Approval required
    [*] --> Confirmed: Immediate confirmation
    Pending --> Confirmed: Staff approves
    Pending --> Rejected: Staff rejects or expires
    Pending --> Cancelled: Owner or Staff cancels
    Confirmed --> Cancelled: Owner or Staff cancels
    Confirmed --> Completed: End time passes
```

### 7.4 Database design

The database contains users, sessions, resource types, resources, reservations, maintenance blocks, schedule occupancy, and status history. `schedule_occupancy` supports both reservation and block intervals and uses a GiST exclusion constraint to prevent overlap.

## 8. Implementation

### 8.1 Frontend

The React source is concentrated in `client/src/main.jsx`, with shared responsive styling in `client/src/style.css`. Components cover authentication, dashboards, browsing, resource details, calendar, booking, confirmations, reservation history/details, Staff resource management, Staff scheduling, and account roles.

### 8.2 Backend

The Express application centralizes middleware and route handlers in `server/src/app.js`. `server/src/rules.js` contains role, overlap, transition, and timezone helpers.

### 8.3 Concurrency

Reservation creation uses a resource row lock and database occupancy checks inside a transaction. `schedule_occupancy` has a PostgreSQL exclusion constraint for an additional integrity barrier. Live concurrent behavior is not yet established by the existing test evidence.

### 8.4 Time handling

The default campus timezone is `Asia/Manila`. Input date/time values are converted to aware PostgreSQL timestamps. The frontend also formats times as campus-time values.

## 9. Testing

The existing source contains:

- Five rule tests
- One guest-protection API test

The existing test report records passing test, lint, build, and dependency-audit results, plus developer-reported manual functional passes for primary workflows. It explicitly identifies PostgreSQL integration, concurrency, automated browser, accessibility, persistence, and performance verification as unexecuted or not independently documented.

## 10. Limitations

- Resource `image_url` is stored but not rendered or edited.
- Availability uses hourly display labels while booking accepts minute precision.
- Demo reservation dates are based on the first seed and are not shifted later.
- Migration is repeated schema SQL rather than versioned migration history.
- Password reset and email verification are absent.
- Live database constraint integration and automated browser evidence are not recorded. Developer-reported manual workflows show the deployed frontend/backend and primary Student, Instructor, and Staff functions operating successfully.

## 11. Conclusion

The project implements a substantial source-level reservation system with three roles, database-backed occupancy, optional approval, and Staff administration. Manual functional testing has reported successful primary workflows, while database integration, concurrency, security, automated browser, accessibility, persistence, and performance verification remain incomplete.

## 12. Recommendations

1. Run isolated PostgreSQL migrations and integration tests.
2. Test concurrent bookings.
3. Run browser journeys and responsive checks.
4. Verify deployed cookies and CSRF.
5. Add accessibility testing.
6. Adopt versioned migrations and backups.
7. Consider institutional identity integration.
8. Add pagination and real image management.
