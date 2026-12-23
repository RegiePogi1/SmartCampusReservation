# Requirements traceability

Source: attached 26-page PDF. `NOT TESTED` means code exists but the end-to-end requirement has not been proved. `BLOCKED` means the missing PostgreSQL/browser environment prevents verification. `PASS` is used only for a focused rule test that ran. `MANUAL PASS` means the project developer reported a functional workflow test but did not provide screenshots or independent reproduction evidence. Expected result is abbreviated to the requirement text; actual result names the evidence.

| ID | Requirement / expected result | Implementation | API | Test ID | Actual result | Status |
|---|---|---|---|---|---|---|
| US-01 | Student browses and filters | client main Resources | GET /resources | E2E-S1 | Browser unrun | NOT TESTED |
| US-02 | Instructor filters by capacity/date | client main Resources | GET /resources | E2E-I1 | Browser unrun | NOT TESTED |
| US-03 | Student sees availability | client main Calendar | GET /resources/:id/availability | E2E-S2 | Browser unrun | NOT TESTED |
| US-04 | Student reserves study room | app.js, Reserve | POST /reservations | MT-03 | Developer-reported manual pass | MANUAL PASS |
| US-05 | Instructor reserves hall/equipment | app.js, Reserve | POST /reservations | MT-02 | Developer-reported manual pass | MANUAL PASS |
| US-06 | Owner views reservation details | app.js, ReservationDetails | GET /reservations/:id | E2E-S4 | Browser unrun | NOT TESTED |
| US-07 | Owner cancels reservation | app.js, ReservationDetails | PATCH /reservations/:id/cancel | MT-07 | Developer-reported manual pass | MANUAL PASS |
| US-08 | Overlap prevented | schema.sql, app.js | POST /reservations | CON-01 | Unit overlap test passed; DB unrun | BLOCKED |
| US-09 | Conflict explains and suggests | app.js, Reserve | POST /reservations | E2E-C1 | Browser unrun | NOT TESTED |
| US-10 | Duplicate rejected | app.js | POST /reservations | API-DUP | DB unavailable | BLOCKED |
| US-11 | Staff edits resources | app.js, ResourceManagement | POST/PATCH /resources | MT-05 | Developer-reported manual pass | MANUAL PASS |
| US-12 | Staff unavailability and blocks | app.js, StaffSchedule | PATCH /resources/:id, POST /blocks | MT-06 | Developer-reported manual pass for scheduling/blocking | MANUAL PASS |
| US-13 | Staff manages all bookings | app.js, StaffReservations | GET /reservations, PATCH /status | MT-04, MT-09 | Developer-reported manual pass | MANUAL PASS |
| US-14 | User views history | app.js, MyReservations | GET /reservations/mine | E2E-S6 | Browser unrun | NOT TESTED |
| US-15 | Registration and login | app.js, Auth | POST /auth/register, /login | MT-01, MT-02 | Developer-reported manual pass | MANUAL PASS |
| US-16 | Staff day/week schedule | app.js, StaffSchedule | GET /availability | E2E-F4 | Browser unrun | NOT TESTED |
| FR-01 | Registration creates Student | app.js | POST /auth/register | MT-01 | Developer-reported manual pass | MANUAL PASS |
| FR-02 | Generic login failure | app.js | POST /auth/login | API-02 | DB unavailable | BLOCKED |
| FR-03 | Logout revokes session | app.js | POST /auth/logout | API-03 | DB unavailable | BLOCKED |
| FR-04 | Staff access is enforced | app.js, App | Staff endpoints | API-04 | DB unavailable | BLOCKED |
| FR-05 | Catalog shows Active | app.js, Resources | GET /resources | API-05 | DB unavailable | BLOCKED |
| FR-06 | Search/filter under 2 s | app.js, Resources | GET /resources | PERF-01 | Dataset unavailable | BLOCKED |
| FR-07 | Resource details show rules | ResourceDetails | GET /resources/:id | E2E-07 | Browser unrun | NOT TESTED |
| FR-08 | Calendar shows free/booked/blocked | Calendar | GET /availability | E2E-08 | Browser unrun | NOT TESTED |
| FR-09 | Active bookings and blocks count | schema.sql, app.js | GET /availability | API-09 | DB unavailable | BLOCKED |
| FR-10 | Form collects required fields | Reserve | POST /reservations | E2E-10 | Browser unrun | NOT TESTED |
| FR-11 | Server validates booking rules | rules.js, app.js | POST /reservations | UNIT-04, API-11 | Focused rule test passed; API unrun | BLOCKED |
| FR-12 | Transaction checks overlap | app.js | POST /reservations | API-12 | DB unavailable | BLOCKED |
| FR-13 | Conflict returns 409, no private data | app.js | POST /reservations | API-13 | DB unavailable | BLOCKED |
| FR-14 | Same-user duplicate-specific response | app.js | POST /reservations | API-14 | DB unavailable | BLOCKED |
| FR-15 | Up to 3 valid slot/resource alternatives | rules.js, app.js | POST /reservations | UNIT-05, API-15 | Slot unit passed; API unrun | BLOCKED |
| FR-16 | Database rejects concurrent overlap | schema.sql, app.js | POST /reservations | CON-01 | DB unavailable | BLOCKED |
| FR-17 | Success stores and displays reference | app.js, Confirmation | POST /reservations | E2E-17 | Browser unrun | NOT TESTED |
| FR-18 | Mine filters All/Upcoming/Past/Cancelled | app.js, MyReservations | GET /reservations/mine | E2E-18 | Browser unrun | NOT TESTED |
| FR-19 | Details owner or staff only | app.js, ReservationDetails | GET /reservations/:id | API-19 | DB unavailable | BLOCKED |
| FR-20 | Owner cancellation releases interval | app.js | PATCH /reservations/:id/cancel | API-20 | DB unavailable | BLOCKED |
| FR-21 | History retained and sorted | app.js | GET /reservations/mine | API-21 | DB unavailable | BLOCKED |
| FR-22 | Staff adds and edits resources | app.js, ResourceManagement | POST/PATCH /resources | MT-05 | Developer-reported manual pass | MANUAL PASS |
| FR-23 | Unavailable blocks booking; affected shown | app.js, ResourceManagement | PATCH /resources/:id | MT-06 | Developer-reported manual pass for blocking | MANUAL PASS |
| FR-24 | Maintenance blocks prevent booking | schema.sql, app.js | POST /resources/:id/blocks | CON-24 | DB unavailable | BLOCKED |
| FR-25 | Staff filters and changes bookings | app.js, StaffReservations | GET /reservations, PATCH /status | MT-04, MT-09 | Developer-reported manual pass | MANUAL PASS |
| FR-26 | Staff day/week schedule | StaffSchedule | GET /availability | E2E-26 | Browser unrun | NOT TESTED |
| FR-27 | Dashboard summarizes live data | app.js, Dashboard | GET /dashboard | MT-09 | Developer-reported manual pass | MANUAL PASS |
| NFR-01 | Responsive 360–1920 px | style.css | — | RESP-01 | Viewports unrun | NOT TESTED |
| NFR-02 | First-time booking under 3 min | User Manual, UI | — | USABILITY-01 | Participant unrun | MANUAL VERIFICATION REQUIRED |
| NFR-03 | Search/booking latency targets | schema indexes | API endpoints | PERF-01 | Dataset unavailable | BLOCKED |
| NFR-04 | Restart persistence and friendly outage | PostgreSQL volume, app.js | API | REL-01 | DB unavailable | BLOCKED |
| NFR-05 | HTTPS/secrets/no sensitive logs | app.js, Deployment Guide | API | SEC-01 | Production environment unrun | NOT TESTED |
| NFR-06 | Hashed password/role checks | app.js | Auth/staff endpoints | SEC-02 | DB unavailable | BLOCKED |
| NFR-07 | Server validation/parameterized SQL | app.js, rules.js | API | SEC-03 | API unrun | NOT TESTED |
| NFR-08 | Consistent safe errors | app.js | API | SEC-04 | API unrun | NOT TESTED |
| NFR-09 | Organized code/docs/lint | server, client, docs | — | LINT-01 | ESLint passed; maintainability unreviewed | NOT TESTED |
| NFR-10 | FK/CHECK/exclusion integrity | schema.sql | — | DB-01 | Migration unrun | BLOCKED |
| BR-01 | Auth required for booking | app.js | POST /reservations | API-BR01 | DB unavailable | BLOCKED |
| BR-02 | Only Active resources bookable | rules.js, app.js | POST /reservations | API-BR02 | DB unavailable | BLOCKED |
| BR-03 | Valid future interval and limits | rules.js | POST /reservations | UNIT-04, API-BR03 | Focused duration test passed; API unrun | BLOCKED |
| BR-04 | Role eligibility | rules.js | POST /reservations | UNIT-03, API-BR04 | Student/instructor unit passed; API unrun | BLOCKED |
| BR-05 | Half-open overlap | rules.js, schema.sql | POST /reservations | UNIT-02, CON-01 | Unit passed; DB unrun | BLOCKED |
| BR-06 | Only active statuses and blocks occupy | app.js, sweep.js | POST /reservations | API-BR06 | DB unavailable | BLOCKED |
| BR-07 | Duplicate identified | app.js | POST /reservations | API-BR07 | DB unavailable | BLOCKED |
| BR-08 | Approval resources start Pending | app.js | POST /reservations | API-BR08 | DB unavailable | BLOCKED |
| BR-09 | Cancellation releases slot | app.js | PATCH /cancel | API-BR09 | DB unavailable | BLOCKED |
| BR-10 | Creator and timestamp recorded | schema.sql, app.js | POST /reservations | API-BR10 | DB unavailable | BLOCKED |
| UI-01 | Login | Auth | POST /auth/login | MT-01, MT-02 | Developer-reported manual pass | MANUAL PASS |
| UI-02 | Registration | Auth | POST /auth/register | MT-01 | Developer-reported manual pass | MANUAL PASS |
| UI-03 | User Dashboard | Dashboard | GET /dashboard | MT-09 | Developer-reported manual pass | MANUAL PASS |
| UI-04 | Browse | Resources | GET /resources | E2E-UI04 | Build passed; browser unrun | NOT TESTED |
| UI-05 | Resource Details | ResourceDetails | GET /resources/:id | E2E-UI05 | Build passed; browser unrun | NOT TESTED |
| UI-06 | Availability Calendar | Calendar | GET /availability | E2E-UI06 | Build passed; browser unrun | NOT TESTED |
| UI-07 | Reservation Form | Reserve | POST /reservations | MT-02, MT-03 | Developer-reported manual pass | MANUAL PASS |
| UI-08 | Confirmation | Confirmation | GET /reservations/:id | E2E-UI08 | Build passed; browser unrun | NOT TESTED |
| UI-09 | My Reservations | MyReservations | GET /reservations/mine | E2E-UI09 | Build passed; browser unrun | NOT TESTED |
| UI-10 | Reservation Details | ReservationDetails | GET /reservations/:id | MT-07 | Developer-reported manual cancellation pass | MANUAL PASS |
| UI-11 | Staff Dashboard | StaffDashboard | GET /dashboard | MT-09 | Developer-reported manual pass | MANUAL PASS |
| UI-12 | Resource Management | ResourceManagement | POST/PATCH /resources | MT-05 | Developer-reported manual pass | MANUAL PASS |
| UI-13 | Reservation Management | StaffReservations | GET /reservations | MT-04 | Developer-reported manual pass | MANUAL PASS |
| UI-14 | Schedule Management | StaffSchedule | GET /availability | MT-06 | Developer-reported manual pass for scheduling/blocking | MANUAL PASS |
