# Architecture

Two independent apps:

- `client/`: Next.js web app (port 3000).
- `server/`: Express REST API (port 4000).

The browser calls `/api/*` on the Next.js origin, and Next.js forwards it to Express.
