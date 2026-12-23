# Test Plan

## 1. Objective

This plan distinguishes automated checks from developer-reported manual functional testing and from verification activities that remain unperformed.

## 2. Automated and source checks

1. Run `npm test`, `npm run lint`, `npm run build`, and `npm audit --omit=dev`.
2. Use isolated PostgreSQL integration tests for every endpoint and role.
3. Add Supertest coverage for ownership, CSRF, duplicate emails, role escalation, and validation responses.

## 3. Database and concurrency checks

1. Start an isolated PostgreSQL database, migrate, and seed.
2. Verify foreign keys, checks, indexes, and the GiST exclusion constraint.
3. Send 2, 10, and 50 parallel authenticated booking requests for one interval.
4. Confirm one request succeeds and no overlapping schedule row remains.

These database and concurrency checks are not reported as completed by the manual functional tests.

## 4. Browser and responsive checks

Use automated browser tooling to cover Student, Instructor, and Staff workflows and supported viewport sizes.

Do not mark automated browser testing as passed until it is executed and evidence is retained.

## 5. Security, accessibility, persistence, and performance checks

Separate verification is required for deployed cookies and CSRF, CORS, accessibility, service restart/persistence, search and booking latency, and 500-resource/10,000-reservation workloads.

## 6. Manual Functional Tests — Completed Workflows

The following manual functional workflows were reported as successfully completed by the project developer on December 23, 2026.

| Test ID | Test Scenario | Expected Result | Reported Status |
|---|---|---|---|
| MT-01 | Student registration and login | Student can register and log in. | Passed |
| MT-02 | Instructor login and reservation | Instructor can log in and submit an eligible reservation. | Passed |
| MT-03 | Student reservation creation | Student can create a reservation. | Passed |
| MT-04 | Staff approval and rejection | Staff can approve or reject reservations. | Passed |
| MT-05 | Staff resource creation and editing | Staff can create and edit resources. | Passed |
| MT-06 | Maintenance scheduling and blocking | Maintenance scheduling makes affected resources unavailable. | Passed |
| MT-07 | Reservation cancellation | User can cancel a reservation. | Passed |
| MT-08 | Account role management | Staff can manage account roles. | Passed |
| MT-09 | Staff dashboard reservation visibility | Reservations appear in the Staff dashboard. | Passed |
| MT-10 | Deployed frontend and backend operation | Deployed frontend and backend communicate successfully. | Passed |

**Note:** These are developer-reported manual results. Detailed screenshots, execution logs, and independent reproduction evidence were not recorded in the available report.

## 7. Remaining Verification Activities

The following activities remain separate from the completed manual workflows:

- Automated browser testing using Playwright or an equivalent tool.
- PostgreSQL migration, seed, and constraint verification.
- Concurrent booking and conflict testing.
- Responsive layout testing across supported viewport sizes.
- Accessibility testing.
- Session persistence and service restart testing.
- Deployed cookie, CORS, and CSRF security testing.
- Performance benchmarking.
- Usability testing with participants unfamiliar with the application.

These activities must only be marked as passed after execution and evidence collection.

## 8. Test Evidence Requirements

For future testing, record:

1. Test ID and scenario.
2. Execution date and time.
3. Test account role.
4. Browser and operating system.
5. Expected result.
6. Actual result.
7. Pass or fail status.
8. Screenshot or execution log, where applicable.
9. Application version or Git commit.

Do not classify a planned test as completed merely because the corresponding feature exists in the application.