# API Documentation

## 1. Base URL and format

The frontend calls relative `/api` routes. Vite proxies `/api` locally; Vercel rewrites `/api` to Render in production.

Success responses are JSON. Error responses use:

```json
{
  "error": {
    "message": "Human-readable message",
    "details": {}
  }
}
```

Zod validation errors place field errors under `details.fieldErrors`.

## 2. Authentication and CSRF

Login sets:

| Cookie | Purpose |
|---|---|
| `sc_session` | HttpOnly JWT session scoped to `/api` |
| `sc_csrf` | Readable CSRF token scoped to `/` |

State-changing browser requests send:

```http
x-csrf-token: <CSRF cookie value>
Content-Type: application/json
```

## 3. Auth endpoints

| Method | Endpoint | Access | Behavior |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create Student account |
| POST | `/api/auth/login` | Public | Create 8-hour session |
| GET | `/api/auth/me` | Authenticated | Current public user |
| POST | `/api/auth/logout` | Authenticated/CSRF | Revoke session |

### Register example

```json
{
  "fullName": "Taylor Rivera",
  "email": "taylor@campus.example",
  "password": "<password>",
  "confirmPassword": "<password>"
}
```

The address must use `CAMPUS_EMAIL_DOMAIN`.

### Login example

```json
{
  "email": "person@campus.example",
  "password": "<password>"
}
```

### Logout response

```json
{
  "ok": true
}
```

## 4. Health endpoints

| Method | Endpoint | Access | Behavior |
|---|---|---|---|
| GET | `/health` | Public | Execute `SELECT 1` |
| GET | `/api/health` | Authenticated | Execute `SELECT 1` |

## 5. Resource endpoints

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/resources` | Authenticated |
| GET | `/api/resources/:id` | Authenticated |
| GET | `/api/resources/:id/availability` | Authenticated |
| POST | `/api/resources` | Staff |
| PATCH | `/api/resources/:id` | Staff |

### Resource search

Supported query parameters:

| Parameter | Meaning |
|---|---|
| `q` | Name/location substring |
| `type` | Exact resource type |
| `capacity` | Minimum capacity |
| `date` | Availability date |
| `available` | `true` to filter occupied resources |
| `startTime` | Availability start, default 08:00 |
| `endTime` | Availability end, default 09:00 |

Non-Staff users receive only Active resources. Staff users receive all resources.

### Create/update resource body

```json
{
  "name": "Library Study Room",
  "type": "Study Room",
  "description": "Quiet study space",
  "location": "Library, 2F",
  "capacity": 8,
  "imageUrl": null,
  "status": "Active",
  "opensAt": "08:00",
  "closesAt": "18:00",
  "maxDurationMinutes": 180,
  "bookingWindowDays": 30,
  "requiresApproval": false,
  "allowedRoles": ["Student", "Instructor"]
}
```

Update responses include `resource` and `affected` future Pending/Confirmed reservations.

## 6. Maintenance endpoints

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/resources/:id/blocks` | Staff |
| POST | `/api/resources/:id/blocks` | Staff |
| DELETE | `/api/blocks/:id` | Staff |

Create block body:

```json
{
  "date": "2027-01-02",
  "startTime": "13:00",
  "endTime": "15:00",
  "reason": "Routine maintenance"
}
```

## 7. Reservation endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/reservations` | Authenticated |
| GET | `/api/reservations/mine` | Authenticated |
| GET | `/api/reservations` | Staff |
| GET | `/api/reservations/:id` | Owner or Staff |
| PATCH | `/api/reservations/:id/cancel` | Owner/Staff |
| PATCH | `/api/reservations/:id/status` | Staff |

### Create reservation

```json
{
  "resourceId": 1,
  "date": "2027-01-02",
  "startTime": "09:00",
  "endTime": "10:00",
  "purpose": "Group study",
  "notes": ""
}
```

Staff may add `userId`. Non-Staff use of `userId` receives 403.

Successful response:

```json
{
  "reservation": {
    "id": 1,
    "reference": "<generated reference>",
    "status": "Confirmed"
  }
}
```

The exact status may be `Pending` or `Confirmed`.

### Conflict response

```json
{
  "error": {
    "message": "This resource is occupied.",
    "duplicate": false,
    "conflictingRange": null,
    "alternativeSlots": [],
    "alternativeResources": []
  }
}
```

The `409` response may include actual range, slot, and resource values.

### Staff status change

```json
{
  "status": "Confirmed"
}
```

Only `Confirmed`, `Rejected`, and `Cancelled` are accepted by this route.

## 8. Dashboard and account endpoints

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/dashboard` | Authenticated |
| GET | `/api/users` | Staff |
| PATCH | `/api/users/:id/role` | Staff |

Role body:

```json
{
  "role": "Instructor"
}
```

## 9. Status codes

| Code | Meaning |
|---|---|
| 400 | Invalid JSON |
| 401 | Missing/expired/revoked session |
| 403 | CSRF or authorization failure |
| 404 | Missing entity |
| 409 | Conflict or duplicate |
| 422 | Validation failure |
| 500 | Unexpected server failure |
