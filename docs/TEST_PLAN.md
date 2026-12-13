# Test plan

1. Start an isolated PostgreSQL database, migrate, and seed. Never run destructive tests against user data.
2. Run `npm test`, `npm run lint`, `npm run build`, and `npm audit --omit=dev`.
3. With Supertest and real PostgreSQL, exercise every endpoint and role, including ownership, CSRF, duplicate emails, and role escalation.
4. Send 2, 10, and 50 parallel authenticated booking requests for one interval. Verify one succeeds, all other requests return 409, and SQL finds no overlap in `schedule_occupancy`.
5. Test booking against maintenance, deactivation, cancellation, approval, and back-to-back intervals.
6. With Playwright, run Student, Instructor, Staff, and conflict workflows. Check 360, 390, 600, 768, 1024, 1280, 1440, and 1920 px widths and save screenshots.
7. Restart API and database and verify committed reservations remain. Test failed transactions and temporary DB outage.
8. Load 500 resources and 10,000 reservations and report median, p95, and max times for search, availability, booking, dashboard, and concurrency.
9. Ask an unfamiliar participant to find and book a resource without help; time the task and note confusion. A sub-three-minute result requires real participant evidence.

Steps 3–9 have not been executed in this environment.
