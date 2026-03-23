import type { FastifyInstance } from 'fastify';
import { UpstreamPulseClient } from '../../clients/upstream-pulse.client.js';
import { withMeta } from '../../clients/types/common.js';
import { config } from '../../shared/config/index.js';

export async function upstreamRoutes(app: FastifyInstance) {
  const client = new UpstreamPulseClient({
    baseUrl: config.upstreamPulseUrl,
    timeoutMs: config.sourceTimeoutMs,
    logger: app.log,
  });

  app.get('/dashboard', async (request) => {
    const { days, projectId, githubOrg } = request.query as {
      days?: string; projectId?: string; githubOrg?: string;
    };
    const { data, meta } = await client.getDashboard(
      { days: days ? Number(days) : undefined, projectId, githubOrg },
      request.id,
    );
    return withMeta(data, meta);
  });

  app.get('/contributors', async (request) => {
    const { days, projectId, githubOrg, limit } = request.query as {
      days?: string; projectId?: string; githubOrg?: string; limit?: string;
    };
    const { data, meta } = await client.getContributors(
      {
        days: days ? Number(days) : undefined,
        projectId,
        githubOrg,
        limit: limit ? Number(limit) : undefined,
      },
      request.id,
    );
    return withMeta(data, meta);
  });

  app.get('/leadership', async (request) => {
    const { data, meta } = await client.getLeadership(request.id);
    const { raw: _raw, ...rest } = data;
    return withMeta(rest, meta);
  });

  app.get('/orgs', async (request) => {
    const { days } = request.query as { days?: string };
    const { data, meta } = await client.getOrgs(
      { days: days ? Number(days) : undefined },
      request.id,
    );
    return withMeta(data, meta);
  });

  app.get('/trend', async (request) => {
    const { days, projectId } = request.query as { days?: string; projectId?: string };
    const { data, meta } = await client.getTrend(
      { days: days ? Number(days) : undefined, projectId },
      request.id,
    );
    return withMeta(data, meta);
  });

  app.get('/projects', async (request) => {
    const { githubOrg } = request.query as { githubOrg?: string };
    const { data, meta } = await client.getProjects({ githubOrg }, request.id);
    return withMeta(data, meta);
  });

  app.get('/contributions', async (request) => {
    const { days, projectId } = request.query as { days?: string; projectId?: string };
    const { data, meta } = await client.getContributions(
      { days: days ? Number(days) : undefined, projectId },
      request.id,
    );
    return withMeta(data, meta);
  });

  app.get<{ Params: { projectId: string } }>('/projects/:projectId', async (request) => {
    const { projectId } = request.params;
    const { days } = request.query as { days?: string };
    const { data, meta } = await client.getProjectDetail(
      projectId,
      { days: days ? Number(days) : undefined },
      request.id,
    );
    return withMeta(data, meta);
  });
}
