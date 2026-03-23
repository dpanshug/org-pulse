# Org Pulse

Unified engineering dashboard that gives teams a single place to see how people, teams, and orgs are performing across both internal delivery (Jira) and upstream open-source engagement (GitHub), organized by org hierarchy.

Org Pulse aggregates data from two source systems:

- [Upstream Pulse](../upstream-pulse/) — open-source contribution tracking (PRs, reviews, governance, leadership)
- [Team Tracker](../team-tracker/) — Jira sprint metrics (resolved issues, story points, cycle time, velocity)

## Quick start

**Prerequisites:** Node 20+, both source apps running locally.

```bash
# Start Upstream Pulse on :3000 — see ../upstream-pulse/README.md
# Start Team Tracker on :3001 — see ../team-tracker/README.md

cd backend
cp ../.env.example ../.env
npm install
npm run dev
```

Verify:

```bash
curl http://localhost:3002/health
curl http://localhost:3002/ready
```

## Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3002` | Server port |
| `LOG_LEVEL` | `info` | `debug`, `info`, `warn`, `error` |
| `UPSTREAM_PULSE_URL` | `http://localhost:3000` | Upstream Pulse backend |
| `TEAM_TRACKER_URL` | `http://localhost:3001` | Team Tracker backend |
| `SOURCE_TIMEOUT_MS` | `10000` | HTTP timeout for source API calls (ms) |
| `NODE_ENV` | `development` | `production` hides error details |

## Documentation

- [Architecture](docs/architecture.md) — how the backend is structured, data flow, design decisions
- [API Reference](docs/api-reference.md) — all routes, response shapes, error codes
- [Development Guide](docs/development.md) — project structure, adding routes, conventions

## License

[Apache-2.0](LICENSE)
