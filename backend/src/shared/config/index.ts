import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '../../../../.env'), override: true });

export const config = {
  port: parseInt(process.env.PORT || '3002', 10),
  logLevel: process.env.LOG_LEVEL || 'info',
  nodeEnv: process.env.NODE_ENV || 'development',

  upstreamPulseUrl: process.env.UPSTREAM_PULSE_URL || 'http://localhost:3000',
  teamTrackerUrl: process.env.TEAM_TRACKER_URL || 'http://localhost:3001',
  sourceTimeoutMs: parseInt(process.env.SOURCE_TIMEOUT_MS || '10000', 10),
} as const;

export function validateConfig() {
  if (config.sourceTimeoutMs < 1000) {
    throw new Error('SOURCE_TIMEOUT_MS must be at least 1000');
  }

  try {
    new URL(config.upstreamPulseUrl);
  } catch {
    throw new Error(`Invalid UPSTREAM_PULSE_URL: ${config.upstreamPulseUrl}`);
  }

  try {
    new URL(config.teamTrackerUrl);
  } catch {
    throw new Error(`Invalid TEAM_TRACKER_URL: ${config.teamTrackerUrl}`);
  }
}
