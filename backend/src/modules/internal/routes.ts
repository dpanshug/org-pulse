import type { FastifyInstance } from 'fastify';
import { TeamTrackerClient } from '../../clients/team-tracker.client.js';
import { withMeta } from '../../clients/types/common.js';
import { config } from '../../shared/config/index.js';

export async function internalRoutes(app: FastifyInstance) {
  const client = new TeamTrackerClient({
    baseUrl: config.teamTrackerUrl,
    timeoutMs: config.sourceTimeoutMs,
    logger: app.log,
  });

  app.get('/roster', async (request) => {
    const { data, meta } = await client.getRoster(request.id);
    return withMeta(data, meta);
  });

  app.get<{ Params: { name: string } }>('/person/:name/metrics', async (request) => {
    const { name } = request.params;
    const { data, meta } = await client.getPersonMetrics(name, request.id);
    return withMeta(data, meta);
  });

  app.get('/people/metrics', async (request) => {
    const { data, meta } = await client.getPeopleMetrics(request.id);
    return withMeta(data, meta);
  });

  app.get<{ Params: { teamKey: string } }>('/team/:teamKey/metrics', async (request) => {
    const { teamKey } = request.params;
    const { data, meta } = await client.getTeamMetrics(teamKey, request.id);
    return withMeta(data, meta);
  });

  app.get('/github/contributions', async (request) => {
    const { data, meta } = await client.getGithubContributions(request.id);
    return withMeta(data, meta);
  });

  app.get('/gitlab/contributions', async (request) => {
    const { data, meta } = await client.getGitlabContributions(request.id);
    return withMeta(data, meta);
  });

  app.get('/trends', async (request) => {
    const { data, meta } = await client.getTrends(request.id);
    return withMeta(data, meta);
  });

  app.get('/last-refreshed', async (request) => {
    const { data, meta } = await client.getLastRefreshed(request.id);
    return withMeta(data, meta);
  });
}
