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

## Word-prefix search on stored tokens
- **Problem:** a case-insensitive "contains" regex cannot use an index well.
- **Choice:** store lowercase words of name, email and phone; match each typed word as a prefix.
- **Alternatives:** MongoDB text index (whole words only); Atlas Search (more capable, but Atlas-only).
- **Advantages:** index-backed, works on local MongoDB.
- **Trade-offs:** no match from the middle of a word; the field must be kept in sync; results are sorted in memory.
- **Interview:** "I trade mid-word matching for a search that stays on an index as data grows."

## JWT in an httpOnly cookie
- **Problem:** keep the admin signed in without exposing the token to page scripts.
- **Choice:** an 8-hour JWT in an `httpOnly`, `SameSite=Lax` cookie; bcrypt password hashes.
- **Alternatives:** server sessions; token in localStorage (readable by injected scripts).
- **Trade-off:** logout clears the cookie, but a copied token stays valid until it expires.
- **Interview:** "Stateless and simple. If I needed instant revocation I would use server sessions."

## Offset pagination
- **Choice:** `skip` and `limit`, which gives page numbers and a total.
- **Alternative and trade-off:** cursor pagination is faster for very deep pages but cannot jump to a page.
- **Interview:** "Right for an admin table; I'd switch to cursors for very large or infinite lists."

## TanStack Query for server data
- **Problem:** every page needs loading, error, caching and refresh-after-change behaviour.
- **Choice:** TanStack Query with a `fetch` helper. No global state library.
- **Alternatives:** `useEffect` + `fetch` (rebuild all of that by hand); Redux (suited to client state, which we have little of).
- **Trade-off:** one more dependency and query keys to manage.
- **Interview:** "My state is mostly server data, so I used a tool that caches it instead of copying it into a store."

## shadcn/ui for components
- **Choice:** component source copied into `components/ui`, styled with Tailwind.
- **Alternative:** MUI, which is quicker to start but harder to restyle.
- **Trade-off:** we own and maintain the component code.
- **Interview:** "Accessible building blocks that I can read and change."

## List state in the URL
- **Problem:** search, filters and page must survive refresh and be shareable.
- **Choice:** URL query parameters as the only source of truth, passed to the API.
- **Alternatives:** component state (lost on refresh); a global store (still lost on refresh).
- **Trade-off:** values are strings and may be edited by hand, so the API validates them.
- **Interview:** "The URL is the state, and TanStack Query caches each combination of it."

## Recharts for dashboard charts
- **Problem:** show counts and a monthly trend, readable on phones.
- **Choice:** Recharts, fed by totals that MongoDB aggregates: bars for trend and ranking, a
  donut for the four patient conditions.
- **Alternative:** Chart.js, which draws on a canvas and fits React less naturally.
- **Trade-off:** a sizeable dependency, loaded by the dashboard route.
- **Interview:** "The database does the counting; the browser only draws the results."

## Styled dropdowns instead of native selects
- **Problem:** the browser draws a native select's list, so it cannot be styled or positioned.
- **Choice:** the shadcn (Base UI) select, wrapped once in `components/shared/select-menu.tsx`.
- **Alternative:** native `<select>`, which is simpler and uses the phone's own picker.
- **Trade-off:** more JavaScript, and forms need a controller instead of `register`.
- **Interview:** "I moved to an accessible custom select for consistent design, and kept it in one component."
