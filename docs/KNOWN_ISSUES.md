# Known issues and verification gaps

- PostgreSQL migrations, seed, API integration, concurrency, persistence, and real booking behavior are unverified in this environment.
- Playwright flows, responsive screenshots, keyboard and screen-reader checks, and participant usability timing have not been run.
- A 500-resource/10,000-reservation generator and measured performance report are not yet implemented.
- Resource image URLs are stored but not editable or rendered; category visuals are used instead.
- The availability calendar presents hourly labels even though booking inputs accept minute precision. Occupied hour labels may obscure smaller free gaps; users can still choose exact times in the reservation form.
- Demo data is repeatable but historical example dates are fixed on the first seed. Reseeding later does not shift existing examples.
- The source PDF was parsed as text and pages 23–26 were visually inspected. Browser comparison against those wireframes remains unverified.
- Production operation requires TLS, a strong secret, production database credentials, backups, and execution of the blocked checks.

The application is not yet verified as demonstration-ready under the supplied definition of done.
