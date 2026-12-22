# Development log

## Phase 0: project setup
- Created `client/` (Next.js 16, TypeScript, Tailwind) and `server/` (Express 5, TypeScript).
- Added a health check at `GET /api/health` and a rewrite from the client to the API.
- Removed the scaffold's `cacheComponents` setting, which the app does not need.

**Verified:** lint, type check and build pass in both apps. The health check answers
directly on port 4000 and through the Next.js app (tested on port 3100).

## Block 1: backend
- Auth, doctor, patient and dashboard APIs; Zod validation and central error handling.
- Seed script for the admin and demo data.
- API tests run against a local test database instead of the planned in-memory MongoDB,
  which avoids an extra download.

**Verified:** type check, lint, build and 11 API tests pass; live login and dashboard
request succeed; query plans checked with `explain()`.

**Known limitations:** behind a proxy, users may share one login rate limit; date filters
use UTC days. Vercel deployment setup is still to do.

## Frontend step 1: foundation
- Added shadcn/ui components, TanStack Query and a small `api()` request helper.
- Set the brand colour, fixed the font variable and removed the unused dark theme.

**Verified:** lint, type check and build pass; the `api()` helper was checked with four
temporary cases (success, empty response, validation error, non-JSON error).

## Frontend step 2: login and protected routes
- Login form (React Hook Form and Zod), route proxy, portal layout, logout and a
  placeholder dashboard.

**Verified:** lint, type check and build pass. In headless Chrome: redirect when logged
out, field errors, wrong password, successful login, cookie hidden from scripts, logout
and a forged cookie being rejected. Login page checked at desktop and mobile widths.

## Frontend step 3: app layout
- Shared shell: desktop sidebar, mobile top bar with a slide-in menu, active link
  highlighting, page header component and placeholder pages.

**Verified:** lint, type check and build pass. In headless Chrome: navigation without
reload, active link, mobile menu opens and closes, no sideways scrolling at 390px.

## Frontend step 4: doctor list
- Search (debounced), specialization, hospital and date filters, pagination, URL state,
  table and mobile cards, and loading, empty and error states.

**Verified:** lint, type check and build pass. In headless Chrome against seed data:
pagination, search (five keystrokes made one request), filters, refresh keeping state,
clearing, empty and error states, and mobile cards without sideways scrolling.

## Frontend step 5: add doctor
- Dialog form with browser and server validation, field-level server errors, suggestions
  for specialization and hospital, success toast and list refresh.

**Verified:** lint and type check pass. In headless Chrome against the local database:
field errors, duplicate email, typed values kept, successful save, list refresh and an
empty form on reopening. The test doctor was deleted afterwards.

## Frontend step 6: doctor detail and patients
- `/doctors/[id]` with doctor details, paginated patients, add patient and delete with
  confirmation. Doctor names link to it. Server error mapping moved to `lib/form-errors.ts`.

**Verified:** lint, type check and build pass. In headless Chrome against the local
database: add, validation, cancel and confirm delete, patient count updates, last-page
deletion, invalid id and mobile layout. The add-doctor checks were rerun. Test data was
removed afterwards.

## Frontend step 7: patient list
- `/patients` with search, condition, gender, doctor and admission date filters,
  pagination, doctor column and delete. Shared empty-last-page logic moved into a hook.

**Verified:** lint, type check and build pass. In headless Chrome against the local
database: pagination, every filter, inclusive date range, search, delete and mobile
cards, and the doctor detail last-page case again. Test data was removed afterwards.

## Frontend step 8: edit patient
- Edit button on both patient lists opens a dialog that reuses `PatientForm`, with an
  extra doctor select so a patient can be moved to another doctor.

**Verified:** lint, type check and build pass. In headless Chrome against the local
database: pre-filled values, field validation, saving, clearing optional fields,
discarding on close, moving to another doctor, renaming then searching, and the mobile
layout. Test data was removed afterwards. Adding a patient was not re-run in the browser.

## Frontend step 9: dashboard
- Totals for doctors and patients, and four Recharts charts: admissions per month,
  patients per doctor (top 10) and doctors by specialization as bars, and patients by
  condition as a donut with a labelled legend.
- Adding a doctor now refreshes the dashboard data too.

**Verified:** lint, type check and build pass. In headless Chrome against the local
database: totals match the API, four charts render with a text version for screen
readers, tooltip on hover, no sideways scroll on mobile and no page errors.

**Fix:** the dashboard's hidden tables stretched the page and left blank space below the
layout; they are now wrapped. On desktop only the content area scrolls, not the sidebar.
Verified in headless Chrome at desktop and mobile sizes.

## Step 10: prepare the API for Vercel
- `app.ts` has a default export, connects to MongoDB before handling a request and reuses
  the connection, and trusts Vercel's proxy header when running there.

**Verified locally:** lint, type check, 11 tests and build pass; loading only the built
`app.js` served health, two simultaneous first logins and the dashboard. Not yet deployed.
