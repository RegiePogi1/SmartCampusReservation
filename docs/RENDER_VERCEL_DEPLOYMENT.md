# Deploy SmartCampus Reserve with Render and Vercel

This guide deploys **PostgreSQL and the Express API on Render** and the **React/Vite frontend on Vercel**. It is written for this repository's npm workspaces and cookie-based authentication. Run the verification steps before inviting users; the current project has not yet passed real PostgreSQL and browser end-to-end tests.

## 1. Prepare the repository and accounts

1. Install Node.js 20 or newer and Git locally. Create Render, Vercel, and GitHub/GitLab/Bitbucket accounts, then push this repository to your Git provider. Keep `.env` out of Git; `.env.example` contains only example values.
2. Confirm `npm ci`, `npm test`, `npm run lint`, and `npm run build` pass locally.
3. Choose the actual campus email suffix for `CAMPUS_EMAIL_DOMAIN` (for example, `campus.edu.ph`). The app enforces the suffix but **does not verify email ownership**. Restrict access to a trusted demonstration audience until email verification or institutional sign-in is added.
4. Decide whether this is a short-lived class demo or a persistent deployment. Render's Free PostgreSQL plan currently expires after 30 days and has no managed backups; use a suitable paid database and backups if reservations must persist beyond the demo.

## 2. Create PostgreSQL on Render

1. In the Render dashboard, select **New → Postgres**. Choose a database name, PostgreSQL 16 or newer, a plan, and a region. Record the region; create the API service in the **same region**.
2. After the database is ready, open its **Connect** information. Copy the **Internal Database URL** for the Render API. This is the API's `DATABASE_URL`. Keep it secret. The **External Database URL** is for commands from your own computer; it requires TLS (`sslmode=require`) and may be subject to an IP allowlist.
3. The initial migration runs `CREATE EXTENSION IF NOT EXISTS btree_gist`. Render supports `btree_gist` on PostgreSQL 13 and later. If the migration reports an extension permission error, inspect the database plan and permissions before proceeding.

The app stores all reservations in PostgreSQL. Do not replace `DATABASE_URL` with a Vercel variable, a local URL, or a JSON file.

## 3. Create the API web service on Render

Create **New → Web Service**, connect the repository, and set:

| Render setting | Value |
|---|---|
| Runtime | Node |
| Region | Same as the database |
| Root Directory | Repository root; leave blank if Render defaults to it |
| Build Command | `npm ci` |
| Start Command, Free plan | `npm run migrate -w server && npm start -w server` |
| Pre-deploy Command, if supported by your paid plan | `npm run migrate -w server` |
| Start Command, with pre-deploy | `npm start -w server` |
| Health Check Path | `/health` |

The root directory must remain the repository root because the shared `package-lock.json` and npm workspace definition are there. The API listens on Render's `PORT` automatically; do not force `PORT=3001` in Render. Set `NODE_VERSION=20.20.2` or another tested Node 20 release if you want to pin the runtime.

Add these **Render environment variables** in the dashboard:

| Variable | Value |
|---|---|
| `DATABASE_URL` | Render PostgreSQL **Internal Database URL** |
| `JWT_SECRET` | A unique random string of at least 32 characters; generate locally, never commit it |
| `COOKIE_SECURE` | `true` |
| `CLIENT_ORIGIN` | Final Vercel HTTPS origin, e.g. `https://smartcampus-reserve.vercel.app` (no trailing slash) |
| `CAMPUS_EMAIL_DOMAIN` | Your chosen campus suffix, e.g. `campus.edu.ph` |
| `CAMPUS_TIMEZONE` | `Asia/Manila` unless the campus uses another IANA timezone |
| `DEMO_MODE` | `false` for real use; `true` only for a controlled demo seed |

Do not set `DATABASE_TEST_URL` or `PERFORMANCE_SEED` on the production service. Do not set `BOOTSTRAP_STAFF_PASSWORD` permanently. Render supplies `PORT`; `NODE_ENV` is set to production at runtime. Generate a secret locally with `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"` and enter it in Render's secret environment setting.

Deploy and note the API URL, such as `https://smartcampus-api.onrender.com`. Open `https://YOUR-API.onrender.com/health`; it should return `{"ok":true}` only when the API can query PostgreSQL. If it fails, inspect Render's deploy logs and database URL. On a Free web service, the first request after idle may take about a minute because the service spins down.

### Migration choice

Render's paid **pre-deploy command** is designed for migrations. Render Free web services currently lack pre-deploy commands, shell access, and one-off jobs, so the Free start command above runs the repository's repeatable initial schema before listening. The current `schema.sql` uses `IF NOT EXISTS`; later schema changes will need real versioned migrations before relying on this startup pattern.

## 4. Create the frontend project on Vercel

In Vercel, import the **same repository** as a new project. Set the following explicitly:

| Vercel setting | Value |
|---|---|
| Root Directory | Repository root |
| Framework Preset | Other (or custom settings that use the commands below) |
| Install Command | `npm ci` |
| Build Command | `npm run build -w client` |
| Output Directory | `client/dist` |

The frontend uses relative `/api` requests and needs **no `VITE_API_URL`**. Keep `DATABASE_URL` and `JWT_SECRET` only on Render, not in Vercel frontend environment variables.

### Add the API proxy and SPA fallback

Create a `vercel.json` file **at the repository root** and commit it before deploying Vercel. Replace the example API hostname with your actual Render web service hostname. Preserve `/api` in both the source and destination: Express routes already include that prefix.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://YOUR-API.onrender.com/api/:path*"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

The first rewrite keeps API calls on the Vercel site's origin, which is necessary for the app's cookies and CSRF token. The second lets React Router handle direct visits to routes such as `/resources/1` and `/reservations/1`. Keep the API rule first. Do not enable CDN caching for authenticated API responses.

Deploy Vercel. Copy its **production HTTPS origin** into Render's `CLIENT_ORIGIN`, save, and redeploy the Render API if that variable changed. Use the production Vercel URL for normal testing. Preview deployment URLs have different origins; test them separately and do not assume a production origin setting covers previews.

## 5. Initialize a Staff account and resources

Public registration always creates a Student. A fresh production database has no Staff account and no resources, so perform the one-time bootstrap and then add resources through the Staff UI.

From your own PowerShell session with Node dependencies installed, use the **External Database URL** copied from Render. Its URL must require TLS. The database may need to allow your current public IP. Enter the bootstrap password privately; do not put it in a committed `.env` file or a command checked into Git.

```powershell
npm ci
$env:DATABASE_URL = '<Render External Database URL with sslmode=require>'
$env:CAMPUS_EMAIL_DOMAIN = 'campus.edu.ph'
$env:BOOTSTRAP_STAFF_EMAIL = 'staff@campus.edu.ph'
$env:BOOTSTRAP_STAFF_NAME = 'Facility Administrator'
$env:BOOTSTRAP_STAFF_PASSWORD = Read-Host 'Temporary Staff password (12+ characters)'
npm run bootstrap-staff -w server
Remove-Item Env:\BOOTSTRAP_STAFF_PASSWORD
Remove-Item Env:\DATABASE_URL
```

The bootstrap command refuses to run if a Staff account already exists. Change the sample name and email. Log in at the Vercel site, open **Resource Management**, and add the campus's real rooms, equipment, and spaces. Set eligibility, hours, booking window, duration, and approval rules for each. A controlled classroom demo may instead set `DEMO_MODE=true` temporarily and run `npm run seed -w server` against its demo database, but the seed creates known passwords and must never be used as production defaults.

## 6. Verify the deployed system

1. Confirm Render `/health` returns `{"ok":true}` and migrations show no errors in logs.
2. Visit the Vercel URL and refresh a nested route. It should load the React page, not Vercel's 404.
3. Register a Student using the configured email suffix, log in, and inspect browser developer tools: `sc_session` should be an **HttpOnly, Secure** cookie scoped to `/api`; `sc_csrf` should be a **Secure** readable cookie scoped to `/`. Both should be associated with the Vercel site when requests use its `/api` proxy.
4. Confirm `/api/auth/me` returns the logged-in account, then create and cancel a reservation. A second user trying the same occupied time should receive a 409 conflict and alternatives. Log out and confirm protected API calls return 401.
5. Log in as Staff; add a resource, create/remove a maintenance block, and approve/reject a Pending request. Check that an Unavailable resource cannot be booked.
6. Run the full database, concurrency, browser, accessibility, and performance plan in [TEST_PLAN.md](TEST_PLAN.md) against an isolated test deployment. The earlier local report did not execute these checks.

### If something fails

| Symptom | Check |
|---|---|
| Render deploy fails on migration | Internal `DATABASE_URL`, database readiness, `btree_gist`, logs |
| Vercel shows 404 on a nested page | Root `vercel.json` and catch-all rewrite |
| API requests return the Vercel HTML page or 404 | API rewrite order, Render hostname, and `/api` prefix |
| Login works but later changes return 403 CSRF | `sc_csrf` cookie path `/`, HTTPS, proxy routing, and request `x-csrf-token` header |
| Login does not persist | Inspect `Set-Cookie` and request cookies through Vercel's proxy; use the Vercel URL, not the Render URL, for browser login |
| Health returns 500 | Database connection; the API must be able to run `SELECT 1` |
| New Staff account cannot be created | Check whether one already exists; bootstrap runs only once |
| Slow first API call on Free service | Render Free web service may be waking from idle |

## References

- [Render: Node/Express deployment](https://render.com/docs/deploy-node-express-app), [monorepo root settings](https://render.com/docs/monorepo-support), [deploy and pre-deploy commands](https://render.com/docs/deploys)
- [Render: PostgreSQL connections](https://render.com/docs/postgresql-creating-connecting), [supported extensions](https://render.com/docs/postgresql-extensions), [health checks](https://render.com/docs/health-checks), [Free plan limitations](https://render.com/docs/free)
- [Vercel: monorepos](https://vercel.com/docs/monorepos), [external rewrites](https://vercel.com/docs/routing/rewrites), [SPA route fallback](https://vercel.com/kb/guide/why-is-my-deployed-project-giving-404)
