# Org Pulse - Quick Start Guide

## Prerequisites

- Node.js 20+
- [Upstream Pulse](https://github.com/dpanshug/upstream-pulse) running locally (requires Docker for Postgres + Redis)
- [Team Tracker](https://github.com/accorvin/team-tracker) cloned locally

## Setup

```bash
git clone https://github.com/dpanshug/org-pulse.git
cd org-pulse/backend
cp ../.env.example ../.env
npm install
```

Edit `.env` if your source apps run on non-default ports:
```bash
UPSTREAM_PULSE_URL=http://localhost:4321   # check your upstream-pulse PORT
TEAM_TRACKER_URL=http://localhost:3001     # default
```

## Start the source apps

### Terminal 1 — Upstream Pulse

```bash
cd upstream-pulse
npm run dev
```

See the [Upstream Pulse Quick Start](https://github.com/dpanshug/upstream-pulse/blob/main/QUICKSTART.md) if this is your first time setting it up.

### Terminal 2 — Team Tracker

```bash
cd team-tracker
DEMO_MODE=true node server/dev-server.js
```

`DEMO_MODE=true` uses fixture data — no Jira or GitHub credentials needed.

## Start Org Pulse

### Terminal 3

```bash
cd org-pulse/backend
npm run dev
```

## Verify

```bash
# Health check
curl http://localhost:3002/health

# Ready check — should show both sources as "up"
curl http://localhost:3002/ready

# Upstream data (open-source projects)
curl http://localhost:3002/api/upstream/projects

# Internal data (org roster)
curl http://localhost:3002/api/internal/roster

# Person metrics (URL-encode the Jira display name)
curl http://localhost:3002/api/internal/person/Alice%20Chen/metrics
```

## Troubleshooting

### Ready check shows sources as "down"

```bash
# Check Upstream Pulse is running and what port it's on
curl http://localhost:4321/health

# Check Team Tracker
curl http://localhost:3001/healthz

# If the ports don't match your .env, update UPSTREAM_PULSE_URL / TEAM_TRACKER_URL
```

### Source unreachable errors

The source apps need to be running before Org Pulse can proxy to them. Start Upstream Pulse and Team Tracker first, then start Org Pulse.

### Port already in use

```bash
# Check what's using port 3002
lsof -i :3002

# Or change the port in .env
PORT=3003
```

## What to read next

- [Architecture](docs/architecture.md) — how the backend is structured
- [API Reference](docs/api-reference.md) — all routes and error codes
- [Development Guide](docs/development.md) — adding routes, conventions
