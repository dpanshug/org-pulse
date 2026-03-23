export type SourceName = 'upstream-pulse' | 'team-tracker';

export interface ResponseMeta {
  source: SourceName;
  fetchedAt: string;
  responseTimeMs: number;
}

export type SourceErrorCode =
  | 'SOURCE_4XX'
  | 'SOURCE_5XX'
  | 'SOURCE_TIMEOUT'
  | 'SOURCE_UNREACHABLE';

export class SourceError extends Error {
  constructor(
    public readonly source: SourceName,
    public readonly code: SourceErrorCode,
    public readonly statusCode: number,
    public readonly endpoint: string,
    message: string,
  ) {
    super(message);
    this.name = 'SourceError';
    Object.setPrototypeOf(this, SourceError.prototype);
  }
}

export interface SourceErrorResponse {
  error: {
    message: string;
    code: SourceErrorCode;
    source: SourceName;
    statusCode?: number;
    endpoint: string;
  };
}

export function withMeta<T>(
  data: T,
  meta: ResponseMeta,
): T & { _meta: ResponseMeta } {
  return { ...(data as object), _meta: meta } as T & { _meta: ResponseMeta };
}
