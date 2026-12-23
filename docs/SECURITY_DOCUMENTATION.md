# Security Documentation

## 1. Implemented controls

The source implements the following controls:

| Control | Implementation |
|---|---|
| Password storage | bcryptjs with cost 12 |
| Campus email normalization | Lowercase and trim |
| Public role restriction | Registration inserts default Student |
| Session authentication | Signed JWT plus database session row |
| Revocation | `revoked_at` updates on logout |
| Session expiry | 8-hour JWT/session lifetime |
| CSRF | Separate readable cookie and matching request header |
| CORS | Explicit `CLIENT_ORIGIN` |
| Security headers | Helmet |
| Rate limiting | 20 attempts per 15-minute auth window |
| Request limits | 32 KB JSON body |
| SQL safety | Parameterized `pg` queries |
| Server authorization | Role and ownership checks |
| Last Staff protection | Transaction advisory lock and count check |
| Scheduling integrity | GiST exclusion constraint |

## 2. Authentication flow

1. Password credentials are verified with bcrypt.
2. A random UUID is stored in `auth_sessions`.
3. A signed JWT contains the user ID and session ID.
4. `sc_session` is HttpOnly and scoped to `/api`.
5. `sc_csrf` is readable and scoped to `/`.
6. Protected middleware verifies JWT and session state.
7. Logout revokes the session.

JWT and CSRF values must be generated/configured securely in production. Documentation and source do not need to record actual secret values.

## 3. CSRF protection

Safe methods `GET`, `HEAD`, and `OPTIONS` do not require CSRF. POST, PATCH, and DELETE require:

- `sc_csrf` cookie
- Matching `x-csrf-token` header

The browser API helper adds credentials and sends the header.

Cross-origin or proxy failures may prevent the cookie/header pair from working and must be validated in the deployed environment.

## 4. Authorization

### Route authorization

- Public: registration and login
- Authenticated: resources and own reservation operations
- Staff: resource, block, all reservation, dashboard Staff totals, and account routes
- Owner/Staff: reservation detail

### Role changes

Authentication reloads the current database role. A JWT does not solely determine authorization after an account role is changed.

### Last Staff account

A transaction obtains `pg_advisory_xact_lock(840172)`, locks the target user, and refuses removal of the last Staff account.

## 5. Password and account protections

- Registration password minimum is 8 characters.
- Login password is checked against the hash.
- Public registration ignores requested role fields.
- Staff bootstrap password requires at least 12 characters.
- Email matching uses normalization and configured campus suffix.

The application does not verify that an email address is controlled by the registrant.

## 6. SQL and validation

Zod schemas validate:

- Registration and login bodies
- Resource bodies
- Maintenance-block bodies
- Reservation bodies
- Staff status bodies
- Staff role bodies

Application SQL parameters are passed through `pg` parameter placeholders instead of direct string interpolation for user values.

## 7. HTTP and environment protections

- Helmet adds response security headers.
- CORS is restricted to `CLIENT_ORIGIN`.
- Cookie `Secure` is controlled by `COOKIE_SECURE`.
- JSON request size is 32 KB.
- Login and registration are rate limited.

Production should use HTTPS and secure cookies.

## 8. Secret handling

The following must remain secret:

- `DATABASE_URL`
- `JWT_SECRET`
- `BOOTSTRAP_STAFF_PASSWORD`
- Password and session values

Never commit `.env`, database credentials, JWT secrets, or bootstrap passwords.

## 9. Security verification status

Source-implemented controls include the items above. The existing evidence does not include:

- Penetration testing
- Browser cookie inspection
- Live CSRF testing
- SQL-injection testing
- Production TLS testing
- Secret rotation testing
- Full dependency security process

The existing `npm audit --omit=dev` report is not a substitute for these tests.
