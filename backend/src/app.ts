import Fastify from 'fastify';
import cors from '@fastify/cors';
import { config, validateConfig } from './shared/config/index.js';
import { SourceError } from './clients/types/common.js';
import { upstreamRoutes } from './modules/upstream/routes.js';
import { internalRoutes } from './modules/internal/routes.js';

try {
  validateConfig();
} catch (error) {
  console.error('Configuration validation failed:', error);
  process.exit(1);
}

const app = Fastify({
  logger: {
    level: config.logLevel,
  },
  requestIdHeader: 'x-request-id',
  disableRequestLogging: false,
});

await app.register(cors, {
  origin: true,
  credentials: true,
});

// --- Health and readiness ---

app.get('/health', async () => {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  };
});

app.get('/ready', async () => {
  const checkSource = async (name: string, url: string, healthPath: string) => {
    const start = Date.now();
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3000);
      const res = await fetch(`${url}${healthPath}`, { signal: controller.signal });
      clearTimeout(timeout);
      return { status: res.ok ? 'up' as const : 'down' as const, latencyMs: Date.now() - start };
    } catch {
      return { status: 'down' as const, latencyMs: Date.now() - start };
    }
  };

  const [upstreamPulse, teamTracker] = await Promise.all([
    checkSource('upstream-pulse', config.upstreamPulseUrl, '/health'),
    checkSource('team-tracker', config.teamTrackerUrl, '/healthz'),
  ]);

  const bothUp = upstreamPulse.status === 'up' && teamTracker.status === 'up';
  const bothDown = upstreamPulse.status === 'down' && teamTracker.status === 'down';

  return {
    status: bothUp ? 'ready' : bothDown ? 'not ready' : 'degraded',
    timestamp: new Date().toISOString(),
    sources: { upstreamPulse, teamTracker },
  };
});

// --- Global error handler (must be set before route registration) ---

app.setErrorHandler((error, request, reply) => {
  if (error instanceof SourceError) {
    const statusMap: Record<string, number> = {
      SOURCE_4XX: error.statusCode,
      SOURCE_5XX: 502,
      SOURCE_TIMEOUT: 504,
      SOURCE_UNREACHABLE: 503,
    };

    const status = statusMap[error.code] || 502;

    return reply.status(status).send({
      error: {
        message: error.message,
        code: error.code,
        source: error.source,
        ...(error.code === 'SOURCE_4XX' || error.code === 'SOURCE_5XX'
          ? { statusCode: error.statusCode }
          : {}),
        endpoint: error.endpoint,
      },
    });
  }

  request.log.error(error);
  const statusCode = (error as { statusCode?: number }).statusCode ?? 500;
  const message = error instanceof Error ? error.message : 'Internal Server Error';
  return reply.status(statusCode).send({
    error: {
      message: config.nodeEnv === 'production' ? 'Internal Server Error' : message,
      code: 'INTERNAL_ERROR',
    },
  });
});

// --- Route modules ---

await app.register(upstreamRoutes, { prefix: '/api/upstream' });
await app.register(internalRoutes, { prefix: '/api/internal' });

// --- Start server ---

const start = async () => {
  try {
    await app.listen({ port: config.port, host: '0.0.0.0' });
    app.log.info(`Org Pulse listening on port ${config.port}`);
    app.log.info(`Environment: ${config.nodeEnv}`);
    app.log.info(`Upstream Pulse: ${config.upstreamPulseUrl}`);
    app.log.info(`Team Tracker: ${config.teamTrackerUrl}`);
  } catch (error) {
    app.log.error(error, 'Error starting server');
    process.exit(1);
  }
};

process.on('SIGINT', async () => {
  app.log.info('SIGINT received, shutting down');
  await app.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  app.log.info('SIGTERM received, shutting down');
  await app.close();
  process.exit(0);
});

start();
