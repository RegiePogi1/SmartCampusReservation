# API

Base path: `/api`. Success responses are JSON. Errors use `{ "error": { "message": "...", "details": {} } }`. Authenticated changes require `x-csrf-token` with the value in the readable `sc_csrf` cookie. Session JWT is held in the HttpOnly `sc_session` cookie.

| Method | Endpoint | Access | Result |
|---|---|---|---|
| POST | `/auth/register` | Public | 201 new Student account |
| POST | `/auth/login` | Public | 200 user and session cookies |
| POST | `/auth/logout` | User | 200 revoked session |
| GET | `/auth/me` | User | Current user |
| GET | `/resources` | User | Search/filter list; staff include unavailable |
| GET | `/resources/:id` | User | Resource details |
| GET | `/resources/:id/availability?date=YYYY-MM-DD` | User | Booked/blocked intervals |
| POST/PATCH | `/resources`, `/resources/:id` | Staff | Create/update resource; update returns affected future reservations |
| GET/POST | `/resources/:id/blocks` | Staff | List/create maintenance blocks |
| DELETE | `/blocks/:id` | Staff | Remove block |
| POST | `/reservations` | User | 201 reservation or 409 conflict and alternatives |
| GET | `/reservations/mine` | User | Own history; `filter=Upcoming/Past/Cancelled` |
| GET | `/reservations/:id` | Owner/Staff | Reservation details |
| PATCH | `/reservations/:id/cancel` | Owner/Staff | Cancellation |
| GET | `/reservations` | Staff | All; filter by status/resourceId/userId/date |
| PATCH | `/reservations/:id/status` | Staff | Approve/reject/cancel |
| GET | `/dashboard` | User | Database counts |
| GET/PATCH | `/users`, `/users/:id/role` | Staff | List accounts/change role |

Example reservation body: `{ "resourceId": 1, "date": "2027-01-02", "startTime": "09:00", "endTime": "10:00", "purpose": "Group study", "notes": "" }`. Staff may include `userId`. A conflict response includes `conflictingRange`, `duplicate`, `alternativeSlots`, and `alternativeResources` under `error`. Times are ISO timestamps.
