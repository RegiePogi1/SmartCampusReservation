# Troubleshooting

## 1. API cannot connect

Check whether Express is running, the configured port is available, Vite proxy is active, and `/health` is reachable.

Do not print database URLs or secrets in logs or issue reports.

## 2. PostgreSQL unavailable

```powershell
docker compose up -d db
docker compose ps
npm run migrate -w server
```

Confirm PostgreSQL 16 compatibility and `btree_gist` availability.

## 3. Migration extension failure

The migration creates `btree_gist`. If database permissions prohibit it, ask the database administrator to enable or grant the extension.

Do not remove the exclusion constraint merely to bypass an installation error.

## 4. Login failure

Confirm:

- Account exists
- Password is correct
- Email uses `CAMPUS_EMAIL_DOMAIN`
- `JWT_SECRET` is set and at least 32 characters
- Session is unexpired and unrevoked

Changing `JWT_SECRET` invalidates existing sessions.

## 5. 403 CSRF error

Confirm `sc_csrf` exists and the request sends matching `x-csrf-token`. Refresh or log in if stale.

## 6. Cookies not persisting

Production requires HTTPS and `COOKIE_SECURE=true`. Confirm Vercel proxies `/api`, `CLIENT_ORIGIN` matches Vercel, and cookie paths are preserved.

Cookie behavior must be verified in a browser.

## 7. Vercel nested route 404

The `/api/:path*` rewrite must precede the SPA catch-all. The catch-all must return `/index.html`.

## 8. Render health failure

`/health` executes `SELECT 1`. Check database URL, database readiness, TLS, permissions, migration, and Render logs.

## 9. Registration rejected

The email must match the configured campus suffix. The application does not verify mailbox ownership.

## 10. Conflict 409

The interval overlaps a reservation or maintenance block. Use an alternative interval or resource.

## 11. Validation 422

Check future start, ordered interval, purpose length, Active status, role eligibility, operating hours, maximum duration, and booking window.

## 12. Cannot cancel

Users cannot cancel after start. Staff can cancel Pending or Confirmed reservations.

## 13. Cannot approve

Pending reservations cannot be approved after start.

## 14. Last Staff protection

Create or confirm another Staff account before changing the last Staff account.

## 15. Bootstrap refuses

Bootstrap refuses if a Staff account already exists.

## 16. Seed refused

- Demo seed requires `DEMO_MODE=true`.
- Performance seed requires matching test variables.
- Do not run seeds against production.

## 17. Stale calendar

Reload and wait for the 30-second refresh. Verify occupancy and confirm the sweep process is running.
