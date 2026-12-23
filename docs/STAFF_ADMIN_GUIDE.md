# Staff and Administrator Guide

## 1. Staff access

Public registration cannot assign Staff. The first Staff account is created through the one-time bootstrap command or an existing Staff account assigns it.

Staff navigation includes:

- Dashboard
- Resources
- Reservations
- Schedule
- Accounts

## 2. Staff dashboard

The dashboard displays:

- Today's reservation count
- Pending approval count
- Unavailable resource count
- Pending request preview

## 3. Resource management

Open `Resources`.

Fields include:

- Name
- Category
- Description
- Location
- Capacity
- Status
- Opening/closing time
- Maximum duration
- Booking window
- Approval requirement
- Allowed roles

The UI sends:

- Student selection for Student and Instructor
- Instructor selection for Instructor-only eligibility

The backend also accepts Staff in `allowedRoles`, although the current UI has a simplified role selector.

Saving an edit returns a warning containing future Pending/Confirmed reservations that may be affected. The application does not silently cancel or modify those reservations.

## 4. Maintenance blocks

Open `Schedule`.

Add a block by selecting a resource and entering:

- Future date
- Start time
- End time
- Reason

The server rejects overlapping blocks/reservations.

Remove a block from the maintenance-block panel to release that interval.

## 5. Reservation management

Open `Reservations`.

Filters include status, resource, user, and date.

Staff may:

- Approve Pending before start
- Reject Pending
- Cancel Pending or Confirmed
- Cancel ongoing Confirmed reservations

Expired Pending reservations are automatically Rejected by the sweep.

## 6. Booking for another user

The Staff reservation form includes a target-user selector.

The target user determines role eligibility. The Staff account is recorded as `creator_id`.

## 7. Account role management

Open `Accounts`.

Available roles:

- Student
- Instructor
- Staff

Protected API routes reload the current role from PostgreSQL. The server refuses to remove the last Staff account.

## 8. Bootstrap first Staff account

Set the bootstrap variables only in a trusted shell/session:

```powershell
$env:DATABASE_URL = '<database connection>'
$env:CAMPUS_EMAIL_DOMAIN = '<configured campus suffix>'
$env:BOOTSTRAP_STAFF_EMAIL = '<staff campus email>'
$env:BOOTSTRAP_STAFF_NAME = '<full name>'
$env:BOOTSTRAP_STAFF_PASSWORD = '<strong temporary password>'
npm run bootstrap-staff -w server
```

Requirements:

- Email matches campus domain
- Password is at least 12 characters
- Name is at least 2 characters
- No Staff account already exists

Remove bootstrap variables after use.
