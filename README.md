# Doctor Tracker

Doctor Tracker is a secure admin portal for managing doctors and their patients in one
place. An administrator can register doctors, add patients under them, find any record
quickly with search, filters and pagination, and see how the practice is doing on an
analytics dashboard. It works on desktop and mobile, and is built as a Next.js web app
talking to a separate Express REST API backed by MongoDB.

**Live demo:** https://doctor-tracker-web-roan.vercel.app (admin login shared separately)

## Screenshots

### Desktop

![Login page](docs/screenshots/desktop-login.png)
![Dashboard with totals and charts](docs/screenshots/desktop-dashboard.png)
![Doctor list with search and filters](docs/screenshots/desktop-doctors.png)
![Patient list with search and filters](docs/screenshots/desktop-patients.png)

### Tablet

| Login | Dashboard | Doctors | Patients | Filters |
|---|---|---|---|---|
| <img src="docs/screenshots/tablet-login.png" width="180" alt="Login page on a tablet"> | <img src="docs/screenshots/tablet-dashboard.png" width="180" alt="Dashboard on a tablet"> | <img src="docs/screenshots/tablet-doctors.png" width="180" alt="Doctor list on a tablet"> | <img src="docs/screenshots/tablet-patients.png" width="180" alt="Patient list on a tablet"> | <img src="docs/screenshots/tablet-filters.png" width="180" alt="Filter bottom sheet on a tablet"> |

### Mobile

| Login | Dashboard | Doctors | Patients | Filters |
|---|---|---|---|---|
| <img src="docs/screenshots/mobile-login.png" width="180" alt="Login page on a phone"> | <img src="docs/screenshots/mobile-dashboard.png" width="180" alt="Dashboard on a phone"> | <img src="docs/screenshots/mobile-doctors.png" width="180" alt="Doctor list on a phone"> | <img src="docs/screenshots/mobile-patients.png" width="180" alt="Patient list on a phone"> | <img src="docs/screenshots/mobile-filters.png" width="180" alt="Filter bottom sheet on a phone"> |

## Features

- **Authentication:** admin login, protected pages and API routes, logout.
- **Doctors:** create, list, search, filter by specialization, hospital and date added,
  paginate, and open a doctor to see their patients.
- **Patients:** add under a doctor, edit (including moving to another doctor), delete
  with confirmation, search, filter by condition, gender, doctor and admission date,
  and paginate.
- **Dashboard:** total doctors and patients, admissions per month, patients per doctor,
  patients by condition and doctors by specialization.
- **Experience:** responsive layout with cards and a filter bottom sheet on phones and tablets, loading, empty and error states, form validation
  and success messages.

## Tech stack

| Area | Tools |
|---|---|
| Web app | Next.js 16 (App Router), React 19, TypeScript |
| UI | Tailwind CSS 4, shadcn/ui (Base UI), Recharts |
| Data and forms | TanStack Query, React Hook Form, Zod |
| API | Node.js 22, Express 5, TypeScript, Zod |
| Database | MongoDB with Mongoose |
| Security | JWT in an httpOnly cookie, bcrypt, helmet, login rate limit |
| Testing | Vitest, Supertest |

## Project structure

```
client/                 Next.js web app
  src/app/              pages and layouts
  src/features/         auth, dashboard, doctors, patients
  src/components/       ui, shared and layout components
  src/hooks, src/lib/   URL state and API helpers
server/                 Express REST API
  src/modules/          auth, dashboard, doctors, patients
  src/middleware/       authentication and error handling
  src/config, utils/    environment, database, shared helpers
  src/scripts/seed.ts   admin account and demo data
  tests/                API tests
docs/screenshots/       images used in this README
```

## Local setup

**You need:** Node.js 22 or newer, and MongoDB (a local server or a MongoDB Atlas
connection string).

### 1. Clone the repository

```bash
git clone https://github.com/SAFAT-39/doctor-tracker.git
cd doctor-tracker
```

### 2. Start the API (first terminal)

```bash
cd server
npm install
cp .env.example .env
```

Fill in `JWT_SECRET` and `ADMIN_PASSWORD` in `server/.env`, then:

```bash
npm run seed    # creates the admin account and demo data
npm run dev     # http://localhost:4000
```

The seed adds 24 doctors and 320 patients, only when there are no doctors yet. It never
deletes anything.

### 3. Start the web app (second terminal)

```bash
cd client
npm install
cp .env.example .env.local
npm run dev     # http://localhost:3000
```

### 4. Log in

Open the web app and sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from
`server/.env`.

## Environment variables

`server/.env` (see [server/.env.example](server/.env.example)):

| Variable | Purpose |
|---|---|
| `PORT` | API port, 4000 by default |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Signs login tokens; at least 32 characters (`openssl rand -hex 32`) |
| `ADMIN_EMAIL` | Admin account created by the seed |
| `ADMIN_PASSWORD` | Admin password, at least 8 characters; used only by the seed |

`client/.env.local` (see [client/.env.example](client/.env.example)):

| Variable | Purpose |
|---|---|
| `API_URL` | Address of the API. Read by `next dev` and `next build` |

Never commit real `.env` files.

## System architecture

```
Browser
   │  pages and /api/* on one origin
   ▼
Next.js (client/)
   │  rewrites /api/* to the API
   ▼
Express (server/)
   helmet → auth check → route → validation → service → Mongoose
   ▼
MongoDB
```

**How a request flows** (for example, filtering patients by condition):

1. The filter is written to the URL, such as `/patients?condition=Critical`.
2. TanStack Query sees new parameters and calls `GET /api/patients?condition=Critical`.
3. Next.js forwards the call to Express, together with the login cookie.
4. Express verifies the token and validates the query with Zod.
5. The service queries MongoDB using an index and returns one page and the total.
6. The table updates, and the result is cached for that combination of filters.

**Route protection** has three layers: the Next.js proxy redirects visitors with no
cookie, the portal layout confirms the session with `/api/auth/me`, and Express verifies
the token on every data request. The last one is the real security boundary.

## API overview

All routes are under `/api`. Everything except health, login and logout needs a session.

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/auth/login`, `/auth/logout` | Sign in and out |
| GET | `/auth/me` | Current user |
| GET, POST | `/doctors` | List or create doctors |
| GET | `/doctors/options`, `/doctors/:id` | Filter values; one doctor |
| POST | `/doctors/:id/patients` | Add a patient under a doctor |
| GET | `/patients` | List patients |
| PATCH, DELETE | `/patients/:id` | Edit or delete a patient |
| GET | `/dashboard` | Totals and chart data |

**List parameters:** `page`, `limit` (10 by default, 100 at most), `search`, `from`, `to`
(YYYY-MM-DD, inclusive, UTC). Doctors also take `specialization` and `hospital`;
patients take `condition`, `gender` and `doctorId`.

**List response:** `{ items, total, page, totalPages }`

**Errors:** `{ message, errors?: [{ field, message }] }` with status 400, 401, 403, 404,
409 (duplicate email), 429 (too many failed logins) or 500.

## Database and performance

Three collections: `users`, `doctors` and `patients`. A patient stores a `doctorId`
instead of being embedded in the doctor, because the list grows without limit and
patients are searched on their own.

- Compound indexes match each filter followed by the sort field.
- Lists are paginated in the database.
- Patient counts for a page of doctors come from one aggregation, not one query per doctor.
- Dashboard aggregations run in parallel.
- Search waits for a 300 ms pause, so typing a word sends one request.

| Collection | Indexes |
|---|---|
| `doctors` | unique `email`; `createdAt`; `specialization, createdAt`; `hospital, createdAt`; `searchTokens` |
| `patients` | `admissionDate`; `doctorId, admissionDate`; `condition, admissionDate`; `searchTokens` |

## Technical decisions

### 1. TanStack Query and URL parameters instead of Redux or Context

**Problem.** Almost all the state in this app belongs to the server (doctors, patients,
totals). Each screen needs loading and error states, caching, and fresh data after a
change. Search, filters and page number also need to survive a refresh.

**Decision.** Server data lives in TanStack Query. List state lives in the URL. There is
no global state library.

**How it works.** The URL query string is part of the query key, so each combination of
filters is cached separately. Previous rows stay visible while the next page loads.
After adding, editing or deleting, the related queries are invalidated, so counts and
charts refetch from the server instead of being adjusted by hand.

**Alternatives.**
- *Redux:* good for complex client state, but we would write the loading, caching and
  refetching logic ourselves.
- *Context API:* passes values down the tree; it does not cache, and every consumer
  re-renders when the value changes.
- *`useState` for filters:* simpler, but lost on refresh and cannot be shared as a link.

**Trade-offs.** One more dependency and a set of query keys to keep consistent. URL
values are plain text that anyone can edit, so the API validates all of them.

### 2. Word-prefix search on indexed tokens instead of a "contains" regex

**Problem.** Search must cover name, email and phone and stay fast as records grow. A
case-insensitive match-anywhere regex cannot use an index efficiently, so MongoDB ends
up examining every record.

**Decision.** Each doctor and patient stores lowercase words from their name, email and
phone in an indexed `searchTokens` array. Each typed word must be the start of a stored
word.

**How it works.** Searching `kar rah` becomes two anchored expressions, `^kar` and
`^rah`, which MongoDB can answer from the index. User input is escaped before it is used.

**Alternatives.**
- *Match-anywhere regex:* finds text in the middle of a word, but does not scale.
- *MongoDB text index:* matches whole words, so partial typing finds nothing.
- *Atlas Search:* far more capable, but runs only on Atlas and needs extra setup.

**Trade-offs.** `rah` finds "Rahman" but `hman` does not. The tokens must be updated
whenever a name, email or phone changes, and search results are sorted in memory.

## Testing

With MongoDB running locally:

```bash
cd server
npm test
```

The tests use a separate `doctor_tracker_test` database, which they drop.

Other checks: `npm run lint` in both apps, `npm run typecheck` in `server`, and
`npx tsc --noEmit` in `client`.

## Deployment

The app runs on Vercel as two projects from this repository, with MongoDB Atlas.

| Project | Root directory | Environment variables |
|---|---|---|
| API (https://doctor-tracker-nu-eight.vercel.app) | `server` | `MONGODB_URI`, `JWT_SECRET` |
| Web app (https://doctor-tracker-web-roan.vercel.app) | `client` | `API_URL`, the API address |

1. In Atlas, under Network Access, allow `0.0.0.0/0`, because Vercel's addresses change.
2. Deploy the API and check that `/api/health` returns `{"status":"ok"}`.
3. Deploy the web app. `API_URL` is read at build time, so redeploy after changing it.
4. Run `npm run seed` once from your computer, with `server/.env` pointing at Atlas.

To run a production build yourself:

```bash
cd server && npm run build && npm start
cd client && npm run build && npm start
```

Set `NODE_ENV=production` for the API so the login cookie is sent only over HTTPS.

## Limitations and next steps

- One admin role; no sign-up or password reset.
- Doctors cannot be edited or deleted.
- Logging out clears the cookie, but a copied token stays valid until it expires (8 hours).
- Offset pagination slows on very deep pages; cursor pagination would help there.
- The doctor dropdown loads up to 500 names; a searchable picker would scale further.
- Validation rules are written separately in the web app and the API.
