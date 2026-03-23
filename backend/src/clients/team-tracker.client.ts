import { BaseClient, type BaseClientOptions } from './base-client.js';
import type {
  RosterResponse,
  PersonMetricsResponse,
  PeopleMetricsResponse,
  TeamMetricsResponse,
  ContributionsResponse,
  TrendsResponse,
  LastRefreshedResponse,
} from './types/team-tracker.types.js';
import type { ResponseMeta } from './types/common.js';

export class TeamTrackerClient extends BaseClient {
  constructor(options: Omit<BaseClientOptions, 'source'>) {
    super({ ...options, source: 'team-tracker' });
  }

  async getRoster(
    requestId?: string,
  ): Promise<{ data: RosterResponse; meta: ResponseMeta }> {
    return this.get<RosterResponse>('/api/roster', undefined, requestId);
  }

  async getPersonMetrics(
    jiraDisplayName: string,
    requestId?: string,
  ): Promise<{ data: PersonMetricsResponse; meta: ResponseMeta }> {
    return this.get<PersonMetricsResponse>(
      `/api/person/${encodeURIComponent(jiraDisplayName)}/metrics`,
      undefined,
      requestId,
    );
  }

  async getPeopleMetrics(
    requestId?: string,
  ): Promise<{ data: PeopleMetricsResponse; meta: ResponseMeta }> {
    return this.get<PeopleMetricsResponse>('/api/people/metrics', undefined, requestId);
  }

  async getTeamMetrics(
    teamKey: string,
    requestId?: string,
  ): Promise<{ data: TeamMetricsResponse; meta: ResponseMeta }> {
    return this.get<TeamMetricsResponse>(
      `/api/team/${encodeURIComponent(teamKey)}/metrics`,
      undefined,
      requestId,
    );
  }

  async getGithubContributions(
    requestId?: string,
  ): Promise<{ data: ContributionsResponse; meta: ResponseMeta }> {
    return this.get<ContributionsResponse>('/api/github/contributions', undefined, requestId);
  }

  async getGitlabContributions(
    requestId?: string,
  ): Promise<{ data: ContributionsResponse; meta: ResponseMeta }> {
    return this.get<ContributionsResponse>('/api/gitlab/contributions', undefined, requestId);
  }

  async getTrends(
    requestId?: string,
  ): Promise<{ data: TrendsResponse; meta: ResponseMeta }> {
    return this.get<TrendsResponse>('/api/trends', undefined, requestId);
  }

  async getLastRefreshed(
    requestId?: string,
  ): Promise<{ data: LastRefreshedResponse; meta: ResponseMeta }> {
    return this.get<LastRefreshedResponse>('/api/last-refreshed', undefined, requestId);
  }
}
