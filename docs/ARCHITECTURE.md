# Architecture

The React client in `client/src/main.jsx` calls the Express REST API in `server/src/app.js`. The API validates requests, checks the current database state, and writes changes through `server/src/db/pool.js`. PostgreSQL stores users, sessions, resources, reservations, maintenance blocks, occupancy, and status history. The client never decides whether a reservation is valid.

Bookings and maintenance blocks use the same `schedule_occupancy` table. Its GiST exclusion constraint rejects overlaps for a resource using half-open `[start,end)` intervals. Each reservation or block and its occupancy row are inserted in one transaction. Resource rows are locked while scheduling and changing resource state.

Sessions use JWTs in HttpOnly cookies backed by revocable `auth_sessions` rows. Every request loads the current role from `users`, so role changes take effect without renewing a token. State-changing requests require a CSRF token from a separate SameSite cookie. For production, set `COOKIE_SECURE=true`, serve the client and API over HTTPS, and replace all example secrets.
