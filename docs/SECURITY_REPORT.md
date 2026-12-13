# Security report

Implemented controls: bcrypt password hashes, normalized campus emails, public registration fixed to Student, revocable HttpOnly JWT sessions, CSRF header check, role and ownership checks on the server, parameterized SQL, request size limits, Helmet headers, and login/registration rate limits. The server reads current roles from the database. The last Staff account is protected with a transaction advisory lock.

Executed check: `npm audit --omit=dev`; the initial high Zod advisory was fixed by updating to Zod 4.6.7. Reinstall reported zero vulnerabilities. No penetration test, cookie inspection in a browser, live CSRF test, or SQL injection test was executed. HTTPS must be configured at deployment; the local example uses HTTP with `COOKIE_SECURE=false`.
