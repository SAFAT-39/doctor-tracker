# Technical decisions

## Forward API calls through Next.js
- **Problem:** with two domains, the login cookie is third-party and some browsers block it.
- **Choice:** a Next.js rewrite from `/api/*` to the Express server.
- **Alternative:** call Express directly with CORS and a `SameSite=None` cookie.
- **Advantages:** first-party cookie, no CORS setup.
- **Trade-off:** one extra network hop.
- **Interview:** "The apps are separate, but the browser sees one origin, so cookie auth stays simple."

## TypeScript 5
- **Problem:** catch type errors before runtime.
- **Choice:** TypeScript 5 in both apps.
- **Alternative:** plain JavaScript (no checks), or TypeScript 7 (newer, lint tooling support unconfirmed).
- **Trade-off:** a build step and some type declarations.
- **Interview:** "Types document the API data and catch mistakes such as misspelled fields early."
