export interface TeamMember {
  name?: string;
  position?: string;
  email?: string;
  linkedin?: string;
}

export interface CompanyProfile {
  name?: string;
  description?: string;
  location?: string;
  industry?: string;
  foundingYear?: number;
  emails: string[];
  phones: string[];
  services: string[];
  team: TeamMember[];
  history?: string;
  socialLinks: Record<string, string>;
  completionScore: number;
  loginProtected?: boolean;
  logoSourceUrl?: string;
  companyNameFromLogo?: string;
  sloganFromLogo?: string;
  logoNameConfidence?: number;
}

export interface PersonalizedContent {
  emailSubject?: string;
  openingLine?: string;
  valueProposition?: string;
  fullMessage?: string;
  status?: string;
}

export interface Company {
  id: string;
  domain: string;
  name?: string;
  crawlStatus: 'PENDING' | 'CRAWLING' | 'COMPLETED' | 'FAILED' | 'BLOCKED';
  crawlNote?: string;
  lastCrawledAt?: string;
  profile?: CompanyProfile;
  personalizedContents?: PersonalizedContent[];
}

export type RegionRunStatus = 'pending' | 'running' | 'done' | 'failed' | 'aborted';

export interface SearchQuery {
  persona: string;
  location: string;
  keywords?: string;
  maxResults?: number;
  emailLanguage?: string;
  _errorNote?: string;
  /** True when this batch fans out to all 28 Bulgarian oblasts. */
  nationwide?: boolean;
  budgetRemaining?: number;
  regionsTotal?: number;
  regionsFinished?: number;
  regionStatus?: Record<string, RegionRunStatus>;
  regionErrors?: Record<string, string>;
  providerAbort?: boolean;
}

export interface Batch {
  id: string;
  fileName?: string;
  sourceType?: 'UPLOAD' | 'PERSONA_SEARCH';
  searchQuery?: SearchQuery;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  totalCompanies: number;
  /** Discovery candidates waiting in "За преглед". Present on persona searches. */
  reviewCount?: number;
  processedCompanies: number;
  completionPercentage: number;
  createdAt: string;
}

export interface PersonaSearchResult {
  batchId: string;
  message: string;
}

export interface PaginatedCompanies {
  data: Company[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface UploadResult {
  batchId: string;
  totalCompanies: number;
  jobsEnqueued: number;
  skipped: number;
  invalidRows?: number;
}

/** REVIEW is the middle tier: uncertain candidates, never crawled automatically. */
export type CandidateStatus = 'KEPT' | 'REVIEW' | 'FILTERED' | 'BLOCKED' | 'EXCLUDED';

/** What one criterion argued for, independently of the final verdict. */
export type DecisionEffect = 'ACCEPT' | 'REVIEW' | 'REJECT';

/** Which part of the pipeline produced a signal. Matches DecisionStage on the API. */
export type DecisionStage =
  | 'search' | 'blocklist' | 'llm' | 'classifier'
  | 'location' | 'qualifier' | 'post_crawl';

/** One criterion that fired, with the evidence behind it. */
export interface DecisionSignal {
  /** Stable ReasonCode from the API; translated via `reason_<criterion>`. */
  criterion: string;
  effect: DecisionEffect;
  stage: DecisionStage;
  /** Human-readable evidence, already in Bulgarian. */
  detail?: string;
  weight?: number;
}

export interface DiscoveryCandidate {
  id: string;
  batchId: string;
  domain: string;
  url: string;
  title?: string;
  snippet?: string;
  status: CandidateStatus;
  createdAt: string;
  confidence?: number | null;
  pageType?: string | null;
  /** ReasonCode for the verdict — populated for accepted candidates too. */
  rejectedReason?: string | null;
  /** Every criterion that produced the verdict, in evaluation order. */
  decisionSignals?: DecisionSignal[] | null;
  decidedAt?: string | null;
}

export interface TenantProfile {
  name: string;
  website: string | null;
  contactPersonName: string | null;
  contactPersonTitle: string | null;
  contactPersonEmail: string | null;
  contactPersonPhone: string | null;
  aboutUs: string | null;
  productsServices: string | null;
  portfolio: string | null;
}

export interface EmailTemplate {
  id: string;
  tenantId: string;
  name: string;
  subject: string;
  body: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResult {
  token: string;
  user: {
    id: string;
    email: string;
    emailVerified: boolean;
    tenantId: string;
    role?: string;
  };
  /** Only present in development (NODE_ENV !== 'production' and EMAIL_HOST unset). Never in production. */
  devVerificationUrl?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: 'USER' | 'ADMIN';
  monthlyDomainLimit: number | null;
  createdAt: string;
  tenantId: string;
  domainsUsedThisMonth: number;
}

export interface AuditLogEntry {
  id: string;
  createdAt: string;
  action: string;
  field: string | null;
  oldValue: string | null;
  newValue: string | null;
  adminUser: { id: string; email: string };
  targetUser: { id: string; email: string };
}

export interface PaginatedAuditLog {
  data: AuditLogEntry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
