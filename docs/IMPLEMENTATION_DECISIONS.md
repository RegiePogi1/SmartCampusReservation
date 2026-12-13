# Decisions and assumptions

- The PDF proposes but does not require a campus email domain. Registration uses `CAMPUS_EMAIL_DOMAIN`, default `campus.edu.ph`.
- The PDF shows student and instructor eligibility by resource category. Each resource also stores allowed roles; both category and list are checked for the target user.
- Expired Pending requests are automatically Rejected when their start time passes; Confirmed reservations become Completed when their end time passes. The server sweeps once at startup and every minute. Released occupancy is removed in the same transaction. A sweep failure is logged by code or error name only and retried.
- Staff may cancel an ongoing active reservation. Staff may not approve a Pending reservation once its start time has passed.
- Availability is refreshed every 30 seconds and when the browser regains focus.
- A resource edit returns affected future active reservations. Staff choose how to resolve them; edits do not silently modify reservation history.
- Resource visuals use local styled icons instead of remote images. The schema supports an image URL, but the UI does not expose image editing yet.
- The booking window includes today and the next `booking_window_days` calendar dates in the campus timezone.
