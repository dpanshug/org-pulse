# Architecture

## Overview

The backend is a Fastify server that sits between the Org Pulse frontend and two source systems. It provides a single API surface so the frontend talks to one backend instead of two.

```
Browser → Org Pulse Backend (:3002)
              ├─→ Upstream Pulse (:3000)   /api/upstream/*
              └─→ Team Tracker (:3001)     /api/internal/*
```

In production, source URLs point to in-cluster Kubernetes DNS (`backend.upstream-pulse.svc.cluster.local`). Locally, everything runs on localhost.

## What the backend does today

The backend currently operates as a BFF (Backend-for-Frontend) with proxy routes to both source systems:

- **Typed HTTP clients** for Upstream Pulse and Team Tracker, each with typed methods and response types
- **Consistent error handling** — source failures return structured errors with machine-readable codes (`SOURCE_TIMEOUT`, `SOURCE_UNREACHABLE`, etc.)
- **Request ID propagation** — `x-request-id` flows from incoming requests through to source API calls for end-to-end tracing
- **Response metadata** — every proxied response includes `_meta` with source attribution and timing

Most routes are thin proxies in this phase. The real data transformation comes when the aggregation layer, hierarchy engine, and identity correlation are built on top of these typed clients.

## What's planned

- **Hierarchy engine** — LDAP-sourced org hierarchy cached in PostgreSQL
- **Identity correlation** — matching people across LDAP, Jira, and GitHub
- **Aggregation routes** — unified person profiles, dashboard KPIs, hierarchy drill-down that merge data from both sources
- **Frontend** — React + TypeScript + shadcn/ui

## Design decisions

**Why a backend at all (not frontend-only)?** Identity correlation requires server-side joins across LDAP, Jira, and GitHub data. The org hierarchy needs a database. Response shaping normalizes two different API formats. A frontend-only approach would mean multiple round-trips and fragile client-side join logic.

**Why Fastify + TypeScript?** Matches the Upstream Pulse stack (shared patterns, Drizzle ORM, BullMQ). The workload is I/O-bound (calling source APIs, waiting for responses) — TypeScript's async model handles this well. JSON reshaping is TypeScript's sweet spot.

**Why native fetch instead of axios/undici?** Node 20+ includes fetch built on undici. Three fewer dependencies. For the volume of requests this BFF handles, native fetch with AbortController timeouts is sufficient.

**Why three production dependencies?** `fastify`, `@fastify/cors`, `dotenv`. Fastify bundles Pino for logging. No separate HTTP client library. No separate logger. Fewer dependencies means less to maintain and audit.
