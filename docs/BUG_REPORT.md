# Bug report

| ID | Severity | Component | Reproduction / actual result | Root cause and fix | Retest | Status |
|---|---|---|---|---|---|---|
| BUG-01 | Medium | Test command | `npm test` failed to find `src/**/*.test.js` on Windows | Windows command shell did not expand the glob; changed script to explicit `src/rules.test.js` | 5 tests pass | Resolved |
| BUG-02 | High | Dependencies | `npm audit --omit=dev` found a Zod memory exhaustion advisory | Updated Zod to 4.6.7 and used its v3 compatibility import | Reinstall reports 0 vulnerabilities | Resolved |
| BUG-03 | Medium | Availability | Conflict alternatives could use the resource's eligibility instead of target user's role | Pass target role to alternative resource query | No real DB retest | Unverified |
| BUG-04 | Medium | Conflict response | Duplicate detection could choose another user's earlier overlapping reservation | Query the target user's overlapping occupancy separately | No real DB retest | Unverified |

No other bugs have been confirmed through executed tests. Database and browser defects may remain undiscovered.
