import { BaseClient, type BaseClientOptions } from './base-client.js';
import type {
  DashboardResponse,
  ContributorsResponse,
  LeadershipResponse,
  OrgsResponse,
  TrendResponse,
  ProjectsResponse,
  ContributionBreakdownResponse,
  ProjectDetailResponse,
} from './types/upstream-pulse.types.js';
import type { ResponseMeta } from './types/common.js';

export class UpstreamPulseClient extends BaseClient {
  constructor(options: Omit<BaseClientOptions, 'source'>) {
    super({ ...options, source: 'upstream-pulse' });
  }

  async getDashboard(
    params?: { days?: number; projectId?: string; githubOrg?: string },
    requestId?: string,
  ): Promise<{ data: DashboardResponse; meta: ResponseMeta }> {
    return this.get<DashboardResponse>('/api/metrics/dashboard', {
      days: params?.days,
      projectId: params?.projectId,
      githubOrg: params?.githubOrg,
    }, requestId);
  }

  async getContributors(
    params?: { days?: number; projectId?: string; githubOrg?: string; limit?: number },
    requestId?: string,
  ): Promise<{ data: ContributorsResponse; meta: ResponseMeta }> {
    return this.get<ContributorsResponse>('/api/metrics/contributors', {
      days: params?.days,
      projectId: params?.projectId,
      githubOrg: params?.githubOrg,
      limit: params?.limit,
    }, requestId);
  }

  async getLeadership(
    requestId?: string,
  ): Promise<{ data: LeadershipResponse; meta: ResponseMeta }> {
    return this.get<LeadershipResponse>('/api/metrics/leadership', undefined, requestId);
  }

  async getOrgs(
    params?: { days?: number },
    requestId?: string,
  ): Promise<{ data: OrgsResponse; meta: ResponseMeta }> {
    return this.get<OrgsResponse>('/api/orgs', { days: params?.days }, requestId);
  }

  async getTrend(
    params?: { days?: number; projectId?: string },
    requestId?: string,
  ): Promise<{ data: TrendResponse; meta: ResponseMeta }> {
    return this.get<TrendResponse>('/api/metrics/trend', {
      days: params?.days,
      projectId: params?.projectId,
    }, requestId);
  }

  async getProjects(
    params?: { githubOrg?: string },
    requestId?: string,
  ): Promise<{ data: ProjectsResponse; meta: ResponseMeta }> {
    return this.get<ProjectsResponse>('/api/projects', {
      githubOrg: params?.githubOrg,
    }, requestId);
  }

  async getContributions(
    params?: { days?: number; projectId?: string },
    requestId?: string,
  ): Promise<{ data: ContributionBreakdownResponse; meta: ResponseMeta }> {
    return this.get<ContributionBreakdownResponse>('/api/metrics/contributions', {
      days: params?.days,
      projectId: params?.projectId,
    }, requestId);
  }

  async getProjectDetail(
    projectId: string,
    params?: { days?: number },
    requestId?: string,
  ): Promise<{ data: ProjectDetailResponse; meta: ResponseMeta }> {
    return this.get<ProjectDetailResponse>(`/api/metrics/projects/${encodeURIComponent(projectId)}`, {
      days: params?.days,
    }, requestId);
  }
}
