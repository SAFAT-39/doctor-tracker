# API documentation

Base path `/api`. All routes except health, login and logout need the session cookie.

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | `/health` | Health check | 200 |
| POST | `/auth/login` | `{ email, password }`, sets the cookie | 200 |
| POST | `/auth/logout` | Clears the cookie | 204 |
| GET | `/auth/me` | Current user | 200 |
| GET | `/doctors` | List with `patientCount` | 200 |
| POST | `/doctors` | `{ name, specialization, hospital, phone, email }` | 201 |
| GET | `/doctors/options` | Specializations, hospitals, doctor names (max 500) | 200 |
| GET | `/doctors/:id` | One doctor | 200 |
| POST | `/doctors/:id/patients` | Add a patient under a doctor | 201 |
| GET | `/patients` | List, with the doctor's name in `doctorId` | 200 |
| PATCH | `/patients/:id` | Any patient fields, including `doctorId` | 200 |
| DELETE | `/patients/:id` | Permanent delete | 204 |
| GET | `/dashboard` | Totals and chart data | 200 |

**Patient fields:** `name`, `age`, `gender` (Male, Female, Other), `phone`, `email?`,
`condition` (Stable, Under Treatment, Critical, Recovered), `diagnosis?`,
`admissionDate` (YYYY-MM-DD).

**List parameters:** `page` (1), `limit` (10, max 100), `search`, `from`, `to`
(YYYY-MM-DD, inclusive, UTC). Doctors also take `specialization` and `hospital`;
patients take `condition`, `gender` and `doctorId`.

**List response:** `{ items, total, page, totalPages }`

**Errors:** `{ message, errors?: [{ field, message }] }` with status 400 (invalid input),
401 (not logged in), 403 (wrong role), 404, 409 (duplicate email), 429 (too many
failed logins) or 500.
