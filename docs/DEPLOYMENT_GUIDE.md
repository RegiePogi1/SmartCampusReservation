# Deployment guide

For the complete Render PostgreSQL/API and Vercel frontend walkthrough, use [RENDER_VERCEL_DEPLOYMENT.md](RENDER_VERCEL_DEPLOYMENT.md).

Use Node.js 20+, PostgreSQL 16+, and HTTPS termination. Set `DATABASE_URL`, a random `JWT_SECRET` of at least 32 characters, `COOKIE_SECURE=true`, `CLIENT_ORIGIN` to the HTTPS client origin, `CAMPUS_EMAIL_DOMAIN`, and `CAMPUS_TIMEZONE`. Set `DEMO_MODE=false`; do not run the demo seed on production. Run `npm ci`, `npm run migrate -w server`, `npm run build`, then `npm start -w server`. Serve `client/dist` with an HTTPS web server that proxies `/api` to the Express service. Back up the PostgreSQL volume. To create the first Staff account, set `BOOTSTRAP_STAFF_EMAIL`, `BOOTSTRAP_STAFF_NAME`, and a strong `BOOTSTRAP_STAFF_PASSWORD`, run `npm run bootstrap-staff -w server` once, then remove those values from the environment. The command refuses to run if a Staff account already exists; public registration cannot grant Staff.

Before publishing, run the full test plan against a separate test database and confirm cookie flags, CORS origin, and HTTPS behavior.
