# Development log

## Phase 0: project setup
- Created `client/` (Next.js 16, TypeScript, Tailwind) and `server/` (Express 5, TypeScript).
- Added a health check at `GET /api/health` and a rewrite from the client to the API.
- Removed the scaffold's `cacheComponents` setting, which the app does not need.

**Verified:** lint, type check and build pass in both apps. The health check answers
directly on port 4000 and through the Next.js app (tested on port 3100).
