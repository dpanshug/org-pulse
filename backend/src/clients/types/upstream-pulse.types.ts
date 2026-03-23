// Types modeled from upstream-pulse/backend/src/modules/metrics/types.ts
// and the route handlers in upstream-pulse/backend/src/app.ts

export interface ContributionTypeMetric {
  total: number;
  team: number;
  teamPercent: number;
}

export interface ContributionsByType {
  commits: ContributionTypeMetric;
  pullRequests: ContributionTypeMetric;
  reviews: ContributionTypeMetric;
  issues: ContributionTypeMetric;
  all: ContributionTypeMetric;
}

export interface TrendMetric {
  current: number;
  previous: number;
  changePercent: number;
  direction: 'up' | 'down' | 'flat';
}

export interface DailyDataPoint {
  date: string;
  commits: { total: number; team: number };
  pullRequests: { total: number; team: number };
  reviews: { total: number; team: number };
  issues: { total: number; team: number };
}

export interface ContributorRanking {
  rank: number;
  id: string;
  name: string;
  githubUsername: string | null;
  avatarUrl?: string;
  commits: number;
  pullRequests: number;
  reviews: number;
  issues: number;
  total: number;
}

export interface ProjectMetric {
  id: string;
  name: string;
  githubOrg: string;
  githubRepo: string;
  contributions: ContributionsByType;
  activeContributors: number;
}

export interface DashboardSummary {
  periodDays: number;
  periodStart: string;
  periodEnd: string;
  trackedProjects: number;
  activeContributors: number;
}

export interface OrgActivityItem {
  org: string;
  orgName: string;
  total: number;
  commits: number;
  prs: number;
  reviews: number;
  issues: number;
  trend: Array<{ date: string; count: number }>;
  totalTrend: Array<{ date: string; count: number }>;
  percentChange: number;
  leadershipCount: number;
  maintainerCount: number;
  totalContributions: number;
  teamSharePercent: number;
  activeTeamMembers: number;
}

export interface LeadershipMember {
  id: string;
  name: string;
  githubUsername: string | null;
  avatarUrl?: string;
  groupName: string;
  votingRights: boolean;
}

export interface LeadershipByOrg {
  org: string;
  orgName: string;
  positions: Array<{
    positionType: string;
    roleTitle: string;
    groupName?: string;
    teamCount: number;
    totalCount: number;
    members: LeadershipMember[];
  }>;
}

export interface MaintainerCounts {
  teamApprovers: number;
  teamReviewers: number;
  totalApprovers: number;
  totalReviewers: number;
  rootApprovers: number;
  rootReviewers: number;
  componentApprovers: number;
  componentReviewers: number;
  teamRootApprovers: number;
  teamRootReviewers: number;
  teamComponentApprovers: number;
  teamComponentReviewers: number;
}

export interface TeamLeader {
  id: string;
  name: string;
  githubUsername: string | null;
  avatarUrl?: string;
  roles: Array<{
    projectId: string;
    projectName: string;
    roleType: string;
    roleLabel: string;
    scope: string;
    isActive: boolean;
  }>;
  leadershipRoles: Array<{
    positionType: string;
    groupName: string;
    roleTitle: string;
    votingRights: boolean;
  }>;
}

export interface LeadershipSummaryResponse {
  byOrg: LeadershipByOrg[];
  maintainers: MaintainerCounts;
  teamLeaders: TeamLeader[];
}

// GET /api/metrics/dashboard
export interface DashboardResponse {
  summary: DashboardSummary;
  contributions: ContributionsByType;
  trends: {
    contributions: TrendMetric;
    activeContributors: TrendMetric;
  };
  topContributors: ContributorRanking[];
  topProjects: ProjectMetric[];
  dailyBreakdown: DailyDataPoint[];
  leadership: LeadershipSummaryResponse;
  orgActivity?: OrgActivityItem[];
}

// GET /api/metrics/contributions
export interface ContributionCounts {
  commits: number;
  prs: number;
  reviews: number;
  issues: number;
  total: number;
}

export interface ContributionBreakdownResponse {
  all: ContributionCounts;
  team: ContributionCounts;
  percentage: number;
}

// GET /api/metrics/contributors
export interface ContributorSummary {
  id: string;
  name: string;
  githubUsername: string | null;
  contributions: ContributionCounts;
}

export interface ContributorsResponse {
  contributors: ContributorSummary[];
  count: number;
  days: number;
}

// GET /api/metrics/leadership (raw response includes `raw` which we drop)
export interface LeadershipResponse {
  summary: {
    teamApprovers: number;
    teamReviewers: number;
    totalApprovers: number;
    totalReviewers: number;
    approverPercent: number;
    reviewerPercent: number;
    projectsWithTeamLeadership: number;
  };
  members: Array<{
    id: string;
    name: string;
    githubUsername: string | null;
    roles: Array<{
      projectId: string;
      projectName: string;
      role: 'Approver' | 'Reviewer';
      paths?: string;
      evidenceUrl?: string;
    }>;
  }>;
  raw: unknown[];
}

// GET /api/metrics/trend
export interface DailyContribution {
  date: string;
  all: ContributionCounts;
  team: ContributionCounts;
}

export interface TrendResponse {
  trend: DailyContribution[];
  days: number;
}

// GET /api/orgs
export interface OrgEntry {
  name: string;
  githubOrg: string;
  governanceModel: string;
  hasCommunityRepo: boolean;
  contributionCount: number;
  trend: Array<{ date: string; count: number }>;
  totalTrend: Array<{ date: string; count: number }>;
  percentChange: number;
  leadershipCount: number;
  maintainerCount: number;
  totalContributions: number;
  teamSharePercent: number;
  activeTeamMembers: number;
  projectCount: number;
}

export interface OrgsResponse {
  orgs: OrgEntry[];
}

// GET /api/projects
export interface ProjectEntry {
  id: string;
  name: string;
  ecosystem: string | null;
  githubOrg: string;
  githubRepo: string;
  primaryLanguage: string | null;
  governanceType: string | null;
  trackingEnabled: boolean;
  lastSyncAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectsResponse {
  projects: ProjectEntry[];
  total: number;
}

// GET /api/metrics/projects/:projectId
export interface ProjectDetailResponse {
  projectId: string;
  days: number;
  contributions: ContributionBreakdownResponse;
  trend: TrendMetric;
  topContributors: ContributorSummary[];
}
