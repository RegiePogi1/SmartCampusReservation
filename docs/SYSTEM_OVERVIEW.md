# System Overview

## 1. Purpose

SmartCampus Reserve is a role-based campus resource reservation application implemented with React, Express, and PostgreSQL. It supports discovery of campus resources, availability lookup, reservation creation, cancellation, Staff approval, maintenance blocks, and account-role management.

```mermaid
flowchart LR
    A[Browser] --> B[React/Vite client]
    B --> C[Express API]
    C --> D[(PostgreSQL)]
```

## 2. Modules

| Module | Implemented behavior |
|---|---|
| Authentication | Register, login, logout, current-user lookup, 8-hour session |
| Catalog | Search, category/capacity filtering, availability filtering |
| Calendar | Daily booked/blocked intervals |
| Reservations | Create, validate, list, inspect, cancel |
| Approval | Pending/Confirmed/Rejected/Cancelled/Completed states |
| Maintenance | Staff block creation/removal |
| Resource administration | Staff create/edit resources |
| Account administration | Staff role assignment |

## 3. Roles

### Student

- Register and authenticate
- Browse Active resources
- Reserve resources allowed for Students
- View and cancel own eligible reservations before start time

### Instructor

- Uses the same general user features as Student
- Resource eligibility is controlled by `allowed_roles`
- The shared rule permits an allowed Instructor for resource categories outside the Student restriction

### Staff

- Browse every resource
- Manage resources and maintenance blocks
- View/manage all reservations
- Approve/reject/cancel
- Cancel ongoing Confirmed reservations
- Book for another user
- Change account roles
- Preserve at least one Staff account

## 4. Resource types

The schema seeds:

- Study Room
- Lecture Hall
- Laboratory Equipment
- Event Space

## 5. Reservation lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending: Approval required
    [*] --> Confirmed: Immediate confirmation
    Pending --> Confirmed: Staff approval
    Pending --> Rejected: Staff rejection or expiration
    Pending --> Cancelled: User or Staff cancellation
    Confirmed --> Cancelled: User or Staff cancellation
    Confirmed --> Completed: Reservation ends
```

Allowed transitions are checked on the server.

## 6. Validation summary

A reservation must satisfy:

- Valid future start
- End after start
- Purpose length of at least three characters
- Active resource
- Target role eligibility
- Operating hours
- Maximum duration
- Booking window
- No occupancy conflict

## 7. UI route groups

User routes include login/register, dashboard, resources, calendar, booking, confirmation, and reservations.

Staff routes include Staff dashboard, resources, reservations, schedule, and accounts.

Unauthenticated users are redirected to login.

## 8. Verification status

Routes and database behavior are source-implemented. Manual functional testing has reported success for registration/login, reservation workflows, Staff management, maintenance, role assignment, dashboard visibility, and deployed frontend/backend operation. Live database constraint/concurrency verification, automated browser testing, deployed security validation, persistence, accessibility, and performance remain outstanding.
