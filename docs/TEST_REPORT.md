# Test report

Execution date: 2026-12-14 (Asia/Manila). Environment: Windows PowerShell, Node.js 20.20.2, npm 10.8.2, Vite 6.4.6. PostgreSQL and Docker executables were absent; TCP port 5432 on localhost refused connections. Playwright browser runtime was not installed.

| Command | Actual result |
|---|---|
| `npm install` | Success; 306 packages audited after Zod update |
| `npm test` | 6 passed, 0 failed: 5 focused rule tests and 1 guest-access API test |
| `npm run build` | Pass; Vite 6.4.6 production build |
| `npm run lint` | Pass (ESLint 9) |
| `npm audit --omit=dev` | Initially one high Zod advisory; updated to Zod 4.6.7, rerun reported zero vulnerabilities |
| PostgreSQL migration and seed | BLOCKED: no database service, `psql`, or Docker available |
| API integration, concurrency, browser, responsive, persistence, performance | NOT TESTED; require a running isolated PostgreSQL instance and browser tooling |

Automated tests executed: 6. Passed: 6. Failed: 0. Blocked among executed: 0. Pass rate for executed tests: 100%. This percentage does not cover the unexecuted mandatory tests. No browser screenshots or measured performance results exist.
