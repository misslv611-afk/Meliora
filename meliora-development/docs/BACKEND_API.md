# MELIORA backend API

All paths are rooted at `/api`. The application API accepts JSON mutations by `POST`; it does not expose update/delete operations via Payload's public collection API. Mutation requests must include `Content-Type: application/json`, a same-origin request, and the `app-session` cookie except for login, signup, and logout. Responses are JSON unless noted, and include `Cache-Control: private, no-store`.

The `app-session` cookie is HTTP-only, SameSite=Lax, and Secure in production. Student and operator sessions authenticate against the `users` collection; operator access is a role within that collection, not Payload CMS administrator access. CMS administrators authenticate separately in Payload Admin. Never send a password or session cookie in a URL.

## Error format

Errors use `{ "error": "message" }`.

| HTTP | Meaning |
| --- | --- |
| 400 | Invalid or incomplete input, invalid date/slot, or account creation rejected |
| 401 | Sign-in required or invalid credentials |
| 403 | Wrong role, forbidden state change, or invalid origin/content type |
| 404 | Unknown route or resource not visible to this caller |
| 409 | Duplicate/occupied resource or invalid state transition |
| 503 | Backend initialization or database failure |

Database failures are logged on the server and returned as a generic 503. They are not replaced with mock responses.

## Health

### `GET /api/health`

No authentication. Executes a read query against `workstations`.

- `200`: `{ "status": "ok", "database": "connected" }`
- `503`: `{ "status": "error", "database": "unavailable", "error": "Backend initialization or database connection failed." }`

## Authentication

### `POST /api/meliora/session/signup`

Public, same-origin JSON. Creates a student account and signs it in.

```json
{ "name": "Student", "usn": "STU-00001", "email": "student@example.test", "password": "at-least-12-characters", "role": "student" }
```

`role` must be `student`; the server does not permit public operator signup. Password length is 12–128 characters; email and USN are validated by the application and collection. Success (`200`): `{ "user": { "id": "...", "name": "...", "usn": "...", "role": "student" } }` and sets `app-session`.

### `POST /api/meliora/session/login`

Public, same-origin JSON.

```json
{ "email": "student@example.test", "password": "...", "role": "student", "remember": false }
```

`role` is `student` or `operator`. Success (`200`) returns the same user shape and sets `app-session`. Invalid credentials or a portal/role mismatch return `401`.

### `GET /api/meliora/session`

Returns `{ "user": null }` when signed out or `{ "user": { "id": "...", "name": "...", "usn": "...", "role": "..." } }` when signed in.

### `POST /api/meliora/session/logout`

Clears the session cookie. Body: `{}`. Success: `{ "user": null }`.

## Workstations and availability

### `GET /api/meliora/pcs`

Public. Returns `{ "docs": [...] }` with workstation records ordered by code.

### `GET /api/meliora/availability?pc=<workstation-id>&day=YYYY-MM-DD`

Public. Returns `{ "slots": [{ "start": "HH:mm", "available": true }] }`. Only schedule start times are returned. The response exposes no booking identity or other booking metadata. Invalid/missing workstation or date returns `400`.

### `POST /api/meliora/pcs`

Operator only. Creates a workstation (`201`).

```json
{ "code": "PC-01", "lab": "AI Laboratory", "specifications": "Hardware details", "status": "available" }
```

`status`: `available`, `maintenance`, or `offline`.

### `POST /api/meliora/pcs/<id>`

Operator only. Updates the workstation using the same body and returns `{ "doc": ... }`. Workstation deletion is not exposed; retain historical references and set status to `offline`.

## Projects

### `GET /api/meliora/projects`

Signed-in student; returns only that student's projects as `{ "docs": [...] }`.

### `POST /api/meliora/projects`

Signed-in student (`201`).

```json
{ "title": "Project title", "description": "Project description", "deadline": "YYYY-MM-DD", "category": "Other" }
```

Category: `Computer Vision`, `Machine Learning`, `Natural Language Processing`, `Data Science`, or `Other`. The server assigns the owner.

## Bookings and sessions

### `GET /api/meliora/bookings`

Signed-in student; returns only owned bookings. Optional `status` may be one of `pending`, `confirmed`, `active`, `completed`, `cancelled`, or `rejected`.

### `GET /api/meliora/bookings?scope=staff`

Operator only; returns management bookings with limited student/workstation/project fields populated. Non-operators receive `403`.

### `POST /api/meliora/bookings`

Student only (`201`).

```json
{ "day": "YYYY-MM-DD", "start": "HH:mm", "minutes": 60, "purpose": "Work to perform", "pc": "<workstation-id>", "project": "<owned-project-id>", "type": "individual" }
```

`type` is `individual` or `group`. The server validates future schedule/time, workstation status, project ownership, booking relationships, and unique workstation/date/start slot. Success returns `{ "doc": ... }` with status `pending`. Conflicts return `409`.

### `POST /api/meliora/bookings/<id>/approve`

Operator only. Changes an eligible pending booking to `confirmed`; returns `{ "doc": ... }`.

### `POST /api/meliora/bookings/<id>/reject`

Operator only. Body: `{ "reason": "..." }`; reason is required. Changes an eligible pending booking to `rejected`.

### `POST /api/meliora/bookings/<id>/cancel`

Booking owner only. Cancels an eligible pending or confirmed future booking.

### `POST /api/meliora/bookings/<id>/check-in`

Operator only. Changes an eligible confirmed booking to `active` and creates its session record in the same Payload transaction.

### `POST /api/meliora/bookings/<id>/complete`

Operator only. Changes an active booking to `completed` and records session check-out in the same Payload transaction.

All booking state changes validate the current state and permitted actor on the server. Invalid transitions return `409`.

### `GET /api/meliora/bookings/<id>/qr`

Booking owner only and only while status is `confirmed` or `active`. Returns a PNG; `?download=1` sets attachment disposition.

### `POST /api/meliora/verify-qr`

Operator only. Body: `{ "code": "MELIORA:<booking-reference>" }`. Returns the matching current-day confirmed/active booking or `404`. Verification does not check the person at a physical workstation.

### `GET /api/meliora/sessions`

Signed-in student receives own session records; operator receives session records for management. Session creation and check-in/check-out are driven by booking transitions; direct session mutation is not exposed.

## Waiting list

### `GET /api/meliora/waiting`

Signed-in student; returns only their future `waiting`/`offered` requests and an opaque queue position for waiting items.

### `GET /api/meliora/waiting?scope=staff`

Operator only; returns active queue entries with limited student, workstation, and project fields populated.

### `POST /api/meliora/waiting`

Student only (`201`).

```json
{ "day": "YYYY-MM-DD", "start": "HH:mm", "pc": "<workstation-id>", "project": "<owned-project-id>" }
```

### `POST /api/meliora/waiting/<id>/offer`

Operator only. Offers an eligible future slot only when the workstation and slot remain available; an offer is not itself a booking.

### `POST /api/meliora/waiting/<id>/remove`

Request owner removes their own request. Returns `{ "doc": ... }`.

## Reports and maintenance

### `GET /api/meliora/reports`

Signed-in student; returns only their session reports.

### `POST /api/meliora/reports`

Student only (`201`).

```json
{ "title": "Report title", "description": "Details", "category": "hardware", "priority": "normal", "pc": "<optional-workstation-id>" }
```

Category: `hardware`, `software`, `qr`, `other`. Priority: `low`, `normal`, `high`.

### `POST /api/meliora/reports/<id>`

Operator only.

```json
{ "status": "in-review", "priority": "normal", "response": "Operator response" }
```

Status: `submitted`, `in-review`, or `resolved`; resolved reports require a response.

### `GET /api/meliora/maintenance`

Operator only; returns maintenance records.

### `POST /api/meliora/maintenance`

Operator only (`201`).

```json
{ "pc": "<workstation-id>", "title": "Maintenance task", "description": "Details", "status": "open" }
```

Status: `open`, `in-progress`, or `resolved`.

### `POST /api/meliora/maintenance/<id>`

Operator only; updates the maintenance record using the same request shape.

## Notifications

### `GET /api/meliora/notifications`

Signed-in user; returns only notifications whose `recipient` is that user.

### `POST /api/meliora/notifications/<id>/read`

Recipient only. Sets `readAt`; student field-level permissions prevent changing notification title, message, type, or recipient. Notification creation is restricted to operators.

### `POST /api/meliora/notifications`

Operator only (`201`).

```json
{ "recipient": "<student-user-id>", "title": "Booking update", "message": "Your booking is confirmed.", "type": "booking" }
```

Type: `info`, `booking`, `waiting`, `maintenance`, or `report`. The server verifies that the recipient is a student.

## Appropriate-use reports and management

### `GET /api/meliora/appropriate-use`

Operator only; returns appropriate-use reports.

### `POST /api/meliora/appropriate-use`

Operator only (`201`).

```json
{ "title": "Report title", "description": "Details", "severity": "medium", "status": "open", "booking": "<optional-booking-id>", "owner": "<optional-user-id>", "pc": "<optional-workstation-id>" }
```

Severity: `low`, `medium`, `high`. Status: `open`, `investigating`, `resolved`.

### `POST /api/meliora/appropriate-use/<id>`

Operator only; updates the report using the same request shape.

### `GET /api/meliora/admin/management`

Operator only. Returns management totals and workstation summaries:

```json
{ "users": 0, "workstations": [], "bookings": 0, "reports": 0, "maintenance": 0, "waiting": 0 }
```

## Audit records

### `GET /api/meliora/audit`

Operator only; returns up to 100 newest audit records as `{ "docs": [...] }`. Each record includes actor, action, resource, resource ID, and timestamps.

There is no application route for creating, changing, or deleting audit records. Collection hooks record business mutations with actor, action, resource, and resource ID. Payload CMS administrators can also read records through the CMS; update and delete are denied. Audit records should be retained and backed up with the database.
