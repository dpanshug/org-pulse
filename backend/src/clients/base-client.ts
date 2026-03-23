import { SourceError, type SourceName, type ResponseMeta } from './types/common.js';

export interface BaseClientOptions {
  baseUrl: string;
  source: SourceName;
  timeoutMs: number;
  logger?: { debug: (...args: unknown[]) => void };
}

export class BaseClient {
  protected baseUrl: string;
  protected source: SourceName;
  protected timeoutMs: number;
  protected logger?: BaseClientOptions['logger'];

  constructor(options: BaseClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, '');
    this.source = options.source;
    this.timeoutMs = options.timeoutMs;
    this.logger = options.logger;
  }

  protected async get<T>(
    path: string,
    params?: Record<string, string | number | undefined>,
    requestId?: string,
  ): Promise<{ data: T; meta: ResponseMeta }> {
    const url = new URL(path, this.baseUrl);

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const endpoint = `${this.source} ${url.pathname}${url.search}`;
    const start = Date.now();

    this.logger?.debug(`→ GET ${endpoint}`);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);

    let response: Response;
    try {
      const headers: Record<string, string> = { 'Accept': 'application/json' };
      if (requestId) {
        headers['x-request-id'] = requestId;
      }

      response = await fetch(url.toString(), {
        signal: controller.signal,
        headers,
      });
    } catch (error) {
      clearTimeout(timeout);
      const elapsed = Date.now() - start;
      this.logger?.debug(`✗ ${endpoint} — ${elapsed}ms`);

      if (error instanceof Error && error.name === 'AbortError') {
        throw new SourceError(
          this.source,
          'SOURCE_TIMEOUT',
          0,
          path,
          `${this.source} timed out after ${this.timeoutMs}ms on ${path}`,
        );
      }

      throw new SourceError(
        this.source,
        'SOURCE_UNREACHABLE',
        0,
        path,
        `${this.source} is unreachable at ${this.baseUrl}${path}`,
      );
    } finally {
      clearTimeout(timeout);
    }

    const elapsed = Date.now() - start;
    this.logger?.debug(`← ${endpoint} — ${response.status} ${elapsed}ms`);

    if (!response.ok) {
      let message: string;
      try {
        const body = await response.json() as Record<string, unknown>;
        message = (body.error as string) || (body.message as string) || response.statusText;
      } catch {
        message = response.statusText;
      }

      const code = response.status >= 500 ? 'SOURCE_5XX' : 'SOURCE_4XX';
      throw new SourceError(this.source, code, response.status, path, message);
    }

    const data = (await response.json()) as T;
    const meta: ResponseMeta = {
      source: this.source,
      fetchedAt: new Date().toISOString(),
      responseTimeMs: elapsed,
    };

    return { data, meta };
  }
}
