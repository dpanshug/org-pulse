# Development Guide

## Project structure

```
backend/src/
  app.ts                          — Fastify app, health/ready, error handler, shutdown
  shared/config/index.ts          — env var config
  clients/
    base-client.ts                — fetch wrapper with timeout, errors, request ID
    upstream-pulse.client.ts      — typed Upstream Pulse API client
    team-tracker.client.ts        — typed Team Tracker API client
    types/
      common.ts                   — SourceError, ResponseMeta, withMeta()
      upstream-pulse.types.ts     — Upstream Pulse response types
      team-tracker.types.ts       — Team Tracker response types
  modules/
    upstream/routes.ts            — /api/upstream/* Fastify plugin
    internal/routes.ts            — /api/internal/* Fastify plugin
```

## Adding a new proxy route

1. **Add the response type** in `src/clients/types/upstream-pulse.types.ts` or `team-tracker.types.ts`. Model it from the actual source API response — hit the endpoint with `curl` and type what you see.

2. **Add the client method** in `src/clients/upstream-pulse.client.ts` or `team-tracker.client.ts`. Define params and return type. The base client handles fetch, timeout, and error wrapping.

3. **Add the route** in `src/modules/upstream/routes.ts` or `internal/routes.ts`. Extract query params from `request.query`, call the client method, wrap the result with `withMeta()`.

4. **Typecheck:** `npm run typecheck`

5. **Test:** `curl http://localhost:3002/api/upstream/your-new-route`

## Conventions

- **Logging** — use `fastify.log` and `request.log`, not `console.log`. Pino is bundled with Fastify.
- **Error handling** — throw `SourceError` from client code. The global error handler in `app.ts` maps it to the right HTTP status. Don't catch `SourceError` in route handlers unless you need to add context.
- **Query params** — parse numeric params with `Number()`, pass `undefined` (not `null`) for optional params so they're omitted from the URL.
- **Request ID** — always pass `request.id` to client methods. It propagates the `x-request-id` header to source APIs.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start with `tsx watch` (auto-reload on changes) |
| `npm run build` | TypeScript compile to `dist/` |
| `npm start` | Run compiled output |
| `npm run typecheck` | `tsc --noEmit` |
