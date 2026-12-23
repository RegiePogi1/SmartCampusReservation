# Deployment Guide

## 1. Deployment architecture

```mermaid
flowchart LR
    B[Browser] --> V[Vercel frontend]
    V -->|/api rewrite| R[Render API]
    R --> P[(PostgreSQL)]
```

## 2. Prerequisites

- Node.js 20 or newer
- npm
- PostgreSQL 16 or compatible database
- Vercel account
- Render account
- Production HTTPS
- PostgreSQL backup process

## 3. Environment variables

Configure variable names, not actual values, in the deployment platform:

| Variable | Use |
|---|---|
| `DATABASE_URL` | PostgreSQL connection |
| `JWT_SECRET` | JWT signing |
| `COOKIE_SECURE` | Secure cookie flag |
| `CLIENT_ORIGIN` | Express CORS origin |
| `CAMPUS_EMAIL_DOMAIN` | Registration suffix |
| `CAMPUS_TIMEZONE` | IANA campus timezone |
| `PORT` | API listen port |
| `DEMO_MODE` | Demo seed gate |
| `DATABASE_TEST_URL` | Isolated test URL |
| `PERFORMANCE_SEED` | Performance seed gate |
| `BOOTSTRAP_STAFF_*` | Temporary Staff bootstrap |

Keep database URLs and JWT/bootstrap secrets out of Git and Vercel frontend configuration.

## 4. Local deployment

```powershell
Copy-Item .env.example .env
docker compose up -d db
npm install
npm run migrate -w server
npm run dev
```

Docker Compose provides PostgreSQL 16 and a local named volume.

## 5. Render PostgreSQL

1. Create PostgreSQL 16 or newer.
2. Confirm `btree_gist` is permitted.
3. Use the internal database URL for the API.
4. Require TLS for external connections.
5. Configure backup retention.

Render provider plans, backup availability, and extension permissions must be confirmed because they are not established solely by source code.

## 6. Render API

Recommended settings:

| Setting | Value |
|---|---|
| Root directory | Repository root |
| Build | `npm ci` |
| Start | `npm run migrate -w server && npm start -w server` |
| Health check | `/health` |

For a platform supporting pre-deploy commands:

- Pre-deploy: `npm run migrate -w server`
- Start: `npm start -w server`

Set production environment variables on Render. Render supplies `PORT`.

## 7. Vercel frontend

| Setting | Value |
|---|---|
| Root directory | Repository root |
| Install | `npm ci` |
| Build | `npm run build -w client` |
| Output | `client/dist` |

`vercel.json` must proxy `/api/:path*` to Express and send other routes to `/index.html`.

After obtaining the Vercel production origin, set it as `CLIENT_ORIGIN` and redeploy the API.

## 8. Staff bootstrap

Public registration cannot create Staff.

Run bootstrap once against the intended database using external access:

```powershell
npm ci
npm run bootstrap-staff -w server
```

Set `BOOTSTRAP_STAFF_EMAIL`, `BOOTSTRAP_STAFF_NAME`, and `BOOTSTRAP_STAFF_PASSWORD` immediately before running, then remove them.

The command refuses if a Staff account already exists.

## 9. Migration and seed safety

- Back up before migration.
- Never run demo seed in production.
- Never run performance seed in production.
- Performance seed requires matching test database variables.
- Existing migration SQL is repeatable but lacks migration history.

## 10. Pre-deployment checks

```powershell
npm ci
npm test
npm run lint
npm run build
npm audit --omit=dev
```

These commands do not establish live database or browser readiness.

## 11. Production verification

1. Confirm `/health`.
2. Confirm direct nested route fallback.
3. Register and log in.
4. Inspect secure cookies.
5. Create and cancel a reservation.
6. Test a conflict.
7. Test Staff resource/block/status/role actions.
8. Restart and confirm persistence.

## 12. Rollback

Keep prior frontend/API deployments. Restore database backup before retrying incompatible migrations. The current migration system has no built-in rollback command.
