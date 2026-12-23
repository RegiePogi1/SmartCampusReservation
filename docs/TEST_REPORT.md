# SmartCampus Reserve — Test Report

## 1. Reporting Status

This report documents the automated checks recorded in the project and the manual functional workflows reported as successfully tested by the project developer.

The report distinguishes completed tests from verification activities that have not yet been performed or independently documented.

## 2. Test Environment

Previously recorded automated test environment:

- Operating System: Windows
- Terminal: Windows PowerShell
- Node.js: 20.20.2
- npm: 10.8.2
- Vite: 6.4.6
- PostgreSQL/Docker: Unavailable during the recorded automated test execution
- Playwright: Unavailable during the recorded automated test execution

Manual testing environment:

- Application: Deployed SmartCampus Reserve application
- Frontend: Vercel deployment
- Backend: Render deployment
- Database: PostgreSQL hosted on Render
- Exact browser version, device configuration, and execution timestamps: Not recorded

Manual testing results were reported by the project developer on December 23, 2026.

## 3. Automated Test Results

The existing project test report records the following results:

| Check | Recorded Result |
|---|---|
| Dependency installation | Successful |
| `npm test` | 6 passed, 0 failed |
| `npm run build` | Passed |
| `npm run lint` | Passed |
| `npm audit --omit=dev` | No vulnerabilities reported after the recorded Zod advisory resolution |

The existing automated test suite consists of:
- Five rule tests
- One guest-protection API test

These results apply only to the checks that were actually executed.

## 4. Manual Functional Test Results

The project developer reported successfully completing the following application workflows:

| Test ID | Test Scenario | Expected Result | Reported Result |
|---|---|---|---|
| MT-01 | Student registration and login | Student account can register and authenticate successfully. | Passed |
| MT-02 | Instructor login and reservation | Instructor can authenticate and submit an eligible reservation. | Passed |
| MT-03 | Student reservation creation | Student can create a reservation successfully. | Passed |
| MT-04 | Staff approval and rejection | Staff can approve or reject reservations. | Passed |
| MT-05 | Staff resource creation and editing | Staff can create and update resources. | Passed |
| MT-06 | Maintenance scheduling and blocking | Staff can schedule maintenance and make affected resources unavailable. | Passed |
| MT-07 | Reservation cancellation | A reservation can be cancelled through the application. | Passed |
| MT-08 | Account role management | Staff can manage account roles through the application. | Passed |
| MT-09 | Staff dashboard reservation visibility | Reservations are visible in the Staff dashboard. | Passed |
| MT-10 | Deployed frontend and backend operation | The deployed frontend and backend work together successfully. | Passed |

**Evidence classification:** These results are based on the developer's reported manual testing. Screenshots, detailed execution logs, and independent reproduction records were not included in the available test evidence.

## 5. Consolidated Test Status

| Testing Area | Status |
|---|---|
| Automated rule tests | 5 passed |
| Automated guest-protection API test | 1 passed |
| Dependency installation | Passed |
| Production build | Passed |
| Lint checks | Passed |
| Dependency security audit | Passed after recorded advisory resolution |
| Student registration and login | Manual test passed |
| Instructor login and reservation | Manual test passed |
| Student reservation creation | Manual test passed |
| Staff approval and rejection | Manual test passed |
| Staff resource management | Manual test passed |
| Maintenance scheduling and blocking | Manual test passed |
| Reservation cancellation | Manual test passed |
| Account role management | Manual test passed |
| Staff dashboard visibility | Manual test passed |
| Deployed frontend/backend operation | Manual test passed |
| PostgreSQL migration and seed verification | Not independently verified |
| Concurrent booking behavior | Not verified |
| Database constraint integration | Not independently verified |
| Automated browser testing | Not recorded |
| Responsive layout testing | Not recorded |
| Accessibility testing | Not recorded |
| Performance benchmarking | Not recorded |
| Deployed cookie and CSRF security behavior | Not independently verified |
| Session persistence across service restart | Not independently verified |

## 6. Interpretation of Results

The automated checks demonstrate that the recorded unit/rule tests, guest-protection test, build, lint, and dependency audit completed successfully.

The manual functional results provide additional evidence that the primary Student, Instructor, and Staff workflows operate successfully in the deployed application.

However, successful manual workflow testing does not independently establish:

- Database behavior under high concurrency.
- Correct execution of every database constraint.
- Complete security coverage.
- Accessibility compliance.
- Performance under large workloads.
- Reliability under service or database failures.

These areas require separate testing and evidence.

## 7. Conclusion

Based on the recorded automated checks and the developer-reported manual functional tests, SmartCampus Reserve has demonstrated successful operation of its primary reservation and administrative workflows.

The application supports the tested Student, Instructor, and Staff activities, including account access, reservation management, resource administration, maintenance scheduling, and Staff dashboard operations.

Further database, security, accessibility, concurrency, and performance testing is recommended to strengthen the project's verification evidence.

## 8. Recommended Additional Evidence

For a more complete final testing record, retain:

- Screenshots of successful Student, Instructor, and Staff workflows.
- Reservation creation and cancellation examples.
- Staff approval and rejection examples.
- Resource creation and maintenance scheduling examples.
- Browser and operating system details.
- Test execution date and application version or commit hash.
- Relevant automated test output.
- Database integration and concurrency test results when available.