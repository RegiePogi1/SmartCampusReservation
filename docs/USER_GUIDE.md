# User Guide

## 1. Registration

1. Open `/register`.
2. Enter full name, campus email, password, and password confirmation.
3. Submit `Create account`.

The email must use the configured campus domain suffix. Registration creates a Student account.

Password reset and email verification are not implemented.

## 2. Login

Open `/login`, enter campus email and password, and submit `Log in`.

Login creates an 8-hour authenticated session. Use `Log out` to revoke it.

## 3. Dashboard

The dashboard shows:

- Upcoming reservation count
- Pending approval count
- Past/closed reservation count
- Five recent reservations

Use `New reservation` to browse resources.

## 4. Browse resources

Open `Browse`.

Filters include:

- Name or location
- Category
- Minimum capacity
- Date
- Available 08:00-09:00

Staff may see Unavailable resources. Student and Instructor listings hide them.

## 5. View resource details

A resource page displays category, status, location, capacity, description, operating hours, maximum duration, booking window, and approval policy.

An Active resource provides a `Reserve this resource` action.

## 6. Availability calendar

Open `Calendar` or `View availability`.

The calendar supports:

- Day view
- Week view
- Date navigation
- Resource selection
- Hourly Free, Booked, and Blocked labels

Booking inputs accept minute precision even though calendar rows are hourly.

The calendar refreshes every 30 seconds and on window focus.

## 7. Create a reservation

1. Open a resource.
2. Choose `Reserve this resource`.
3. Enter date, start, end, and purpose.
4. Optionally enter notes.
5. Submit `Confirm reservation`.

The server validates:

- Future start
- End after start
- Purpose length
- Active status
- Role eligibility
- Operating hours
- Maximum duration
- Booking window
- Schedule conflicts

## 8. Handle conflicts

A conflict response may show:

- The occupied interval
- Whether the conflict is a duplicate for the current user
- Nearby free slots
- Similar resources

Select an alternative and retry.

## 9. Confirmation

The confirmation page shows the resource, date/time, status, and reference.

The status is:

- `Pending` for approval-required resources
- `Confirmed` for immediate resources

## 10. Reservation history

Open `My Reservations`.

Available filters:

- All
- Upcoming
- Past
- Cancelled

## 11. Cancel a reservation

Open reservation details and choose `Cancel reservation`.

Cancellation is available only for Pending or Confirmed reservations under the server rules. Non-Staff users cannot cancel after start time.

## 12. Status meanings

| Status | Meaning |
|---|---|
| Pending | Awaiting Staff approval |
| Confirmed | Reservation occupies the schedule |
| Cancelled | Cancelled manually |
| Rejected | Staff rejected or expired Pending request |
| Completed | Confirmed reservation ended |
