# Architecture

Two independent apps:

- `client/`: Next.js web app (port 3000).
- `server/`: Express REST API (port 4000).

The browser calls `/api/*` on the Next.js origin, and Next.js forwards it to Express.

## Route protection
1. `client/src/proxy.ts` redirects to `/login` when there is no session cookie.
2. The portal layout asks `/api/auth/me` whether the session is valid.
3. Express verifies the token on every data request. This is the real security check.

A 401 from any later request also sends the user to `/login`. `/login` never redirects
on the cookie alone, which would loop when the cookie has expired.
