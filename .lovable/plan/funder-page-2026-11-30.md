# Funder page

## Build
- Add a dedicated `/funder` page and make it reachable from the shared desktop and mobile navigation.
- Write concise board-facing copy that explains T-Lab’s mission, four service divisions, and organizational value without inventing results or client claims.
- Match the existing T-Lab visual style and add unique page metadata.

## Verify
- Confirm the new route matches, page metadata is present, and the page renders at desktop and mobile sizes.
- Run relevant route tests and inspect the preview build log.

## Technical details
- Follow the existing TanStack file-route and shared site-layout patterns; let route generation update the route tree.
- Reuse the canonical service division data and existing semantic color tokens.