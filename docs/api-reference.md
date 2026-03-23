# API Reference

## Health

| Route | Description |
| --- | --- |
| `GET /health` | Always-fast health check. No dependency checks. Returns `{ status, timestamp, uptime }`. |
| `GET /ready` | Pings both sources. Returns per-source status and latency. Status: `ready` (both up), `degraded` (one down), `not ready` (both down). |

## Upstream Pulse (`/api/upstream`)

Proxied from Upstream Pulse — open-source community data.

| Route | Source endpoint | Query params |
| --- | --- | --- |
| `GET /api/upstream/dashboard` | `/api/metrics/dashboard` | `days`, `projectId`, `githubOrg` |
| `GET /api/upstream/contributors` | `/api/metrics/contributors` | `days`, `projectId`, `githubOrg`, `limit` |
| `GET /api/upstream/leadership` | `/api/metrics/leadership` | — |
| `GET /api/upstream/orgs` | `/api/orgs` | `days` |
| `GET /api/upstream/trend` | `/api/metrics/trend` | `days`, `projectId` |
| `GET /api/upstream/projects` | `/api/projects` | `githubOrg` |
| `GET /api/upstream/contributions` | `/api/metrics/contributions` | `days`, `projectId` |
| `GET /api/upstream/projects/:id` | `/api/metrics/projects/:id` | `days` |

The leadership route drops the `raw` array (DB row dump) from the source response.

## Team Tracker (`/api/internal`)

Proxied from Team Tracker — Jira sprint metrics, org roster.

| Route | Source endpoint | Notes |
| --- | --- | --- |
| `GET /api/internal/roster` | `/api/roster` | Full org hierarchy (VP → orgs → teams → people) |
| `GET /api/internal/person/:name/metrics` | `/api/person/:name/metrics` | `:name` is a Jira display name, URL-encoded |
| `GET /api/internal/people/metrics` | `/api/people/metrics` | Aggregate metrics for all people |
| `GET /api/internal/team/:teamKey/metrics` | `/api/team/:teamKey/metrics` | |
| `GET /api/internal/github/contributions` | `/api/github/contributions` | |
| `GET /api/internal/gitlab/contributions` | `/api/gitlab/contributions` | |
| `GET /api/internal/trends` | `/api/trends` | |
| `GET /api/internal/last-refreshed` | `/api/last-refreshed` | Data freshness timestamp |

## Response metadata

Every proxy route adds `_meta` to the response body:

```json
{
  "_meta": {
    "source": "upstream-pulse",
    "fetchedAt": "2026-03-23T10:30:00.000Z",
    "responseTimeMs": 45
  }
}
```

## Errors

Source failures return structured error responses:

```json
{
  "error": {
    "message": "upstream-pulse timed out after 10000ms on /api/metrics/dashboard",
    "code": "SOURCE_TIMEOUT",
    "source": "upstream-pulse",
    "endpoint": "/api/metrics/dashboard"
  }
}
```

| Code | HTTP status | Meaning |
| --- | --- | --- |
| `SOURCE_4XX` | Forwarded as-is | Source returned a client error (e.g., 404 not found) |
| `SOURCE_5XX` | 502 | Source returned a server error |
| `SOURCE_TIMEOUT` | 504 | Source didn't respond within `SOURCE_TIMEOUT_MS` |
| `SOURCE_UNREACHABLE` | 503 | Source is down or DNS failed |
