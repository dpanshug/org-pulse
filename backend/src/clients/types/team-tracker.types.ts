// Types modeled from team-tracker/server/dev-server.js
// specifically the deriveRoster(), person metrics, team metrics, and contribution shapes.

// --- Roster (GET /api/roster) ---

export interface RosterMember {
  name: string;
  jiraDisplayName: string;
  uid: string;
  email: string;
  title: string;
  specialty?: string;
  manager?: string;
  miroTeam?: string;
  jiraComponent?: string;
  jiraTeam?: string;
  status?: string;
  githubUsername?: string;
  gitlabUsername?: string;
  geo?: string;
  location?: string;
  country?: string;
  city?: string;
}

export interface RosterTeam {
  displayName: string;
  members: RosterMember[];
}

export interface RosterOrg {
  key: string;
  displayName: string;
  leader: {
    name: string;
    uid: string;
    title: string;
  };
  teams: Record<string, RosterTeam>;
}

export interface RosterResponse {
  vp: { name: string; uid: string };
  orgs: RosterOrg[];
}

// --- Person metrics (GET /api/person/:name/metrics) ---

export interface JiraIssue {
  key: string;
  summary: string;
  issueType: string;
  status: string;
  storyPoints: number | null;
  created: string;
  resolutionDate: string | null;
  components?: string[];
  cycleTimeDays?: number;
}

export interface PersonMetricsResponse {
  jiraDisplayName: string;
  fetchedAt: string;
  fieldsVersion?: number;
  lookbackDays?: number;
  projectKeysFingerprint?: string;
  lastFullRefreshAt?: string;
  resolved: {
    count: number;
    storyPoints: number;
    issues: JiraIssue[];
  };
  inProgress: {
    count: number;
    storyPoints: number;
    issues: JiraIssue[];
  };
  cycleTime: {
    avgDays: number;
    medianDays: number;
  };
  stale?: boolean;
  staleReason?: string;
  _error?: string;
}

// --- Aggregate people metrics (GET /api/people/metrics) ---

export interface PeopleMetricsSummary {
  resolvedCount: number;
  resolvedPoints: number;
  inProgressCount: number;
  avgCycleTimeDays: number;
  fetchedAt: string;
}

export type PeopleMetricsResponse = Record<string, PeopleMetricsSummary>;

// --- Team metrics (GET /api/team/:teamKey/metrics) ---

export interface TeamMetricsResponse {
  teamKey: string;
  displayName: string;
  memberCount: number;
  aggregate: {
    resolvedCount: number;
    resolvedPoints: number;
    inProgressCount: number;
    avgCycleTimeDays: number;
  };
  members: Array<{
    name: string;
    resolvedCount: number;
    resolvedPoints: number;
    inProgressCount: number;
    avgCycleTimeDays: number;
  }>;
  resolvedIssues: JiraIssue[];
}

// --- GitHub/GitLab contributions (GET /api/github/contributions) ---

export interface ContributionUser {
  totalContributions: number;
  months?: Record<string, number>;
  fetchedAt?: string;
  username?: string;
}

export interface ContributionsResponse {
  users: Record<string, ContributionUser>;
  fetchedAt: string;
}

// --- Trends (GET /api/trends) ---

export interface JiraTrendMonth {
  resolved: number;
  points: number;
  avgCycleTimeDays: number;
  byOrg?: Record<string, unknown>;
  byTeam?: Record<string, unknown>;
  byPerson?: Record<string, unknown>;
}

export interface TrendsResponse {
  jira: Record<string, JiraTrendMonth>;
  github: unknown;
  gitlab: unknown;
}

// --- Last refreshed (GET /api/last-refreshed) ---

export interface LastRefreshedResponse {
  timestamp: string;
  jiraConfigChangedAt?: string;
}
