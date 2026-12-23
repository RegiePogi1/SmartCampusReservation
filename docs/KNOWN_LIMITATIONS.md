# Known Limitations

## 1. Verification gaps

Not established by available evidence:

- PostgreSQL migration and seed execution
- Live database API integration
- Parallel/concurrent booking
- Automated browser workflows
- Responsive visual evidence
- Deployed cookie/CSRF behavior
- Restart/persistence behavior
- Accessibility
- Performance
- Participant usability

The project should not be described as fully production-verified.

## 2. Resource images

`image_url` is stored and accepted by the API, but the Staff UI does not edit it and the React UI uses category icons.

## 3. Calendar precision

The calendar is hourly while reservation inputs accept minutes. Partial-hour free intervals may be less visually obvious.

## 4. Demo data

Demo seeding requires `DEMO_MODE=true`, does not overwrite existing demo passwords/roles, and does not shift existing historical demo reservation dates on later reseeding.

## 5. Migration

The schema uses repeatable `IF NOT EXISTS` SQL and has no migration history table or rollback command.

## 6. Authentication exclusions

No password reset, email verification, MFA, account deletion, or refresh-token rotation is implemented.

## 7. Fixed list limits

- 600 resources
- 1,000 personal reservations
- 1,000 Staff reservations
- 500 users
- 500 maintenance blocks

No general pagination is implemented.

## 8. Notifications

No email or SMS notification workflow exists.

## 9. Deployment assumptions

HTTPS, secure cookies, CORS, database TLS, backups, migration permissions, nested route fallback, and secret management require live deployment verification.
