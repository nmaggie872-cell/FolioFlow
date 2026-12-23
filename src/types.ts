export type TargetRole = 
  | 'Software Engineer' 
  | 'IT Support & Systems Administrator' 
  | 'Data & AI Specialist' 
  | 'Computational Designer';

export type UserMode = 'creator' | 'recruiter';

export type EventCategory = 
  | 'Academic Labs & Coursework'
  | 'Certifications & Credentials'
  | 'Technical Projects & Code'
  | 'Campus & Work Experience'
  | 'Research & Design';

export interface StatItem {
  number: string;
  label: string;
}

export interface PhaseItem {
  number: number;
  title: string;
  description: string;
}

export interface MetricItem {
  text: string;
  isVerifiedByUser: boolean;
}

export interface FourLenses {
  itSupport: string[];
  software: string[];
  dataAi: string[];
  clientLeadership: string[];
}

export interface LifeEventRecord {
  id: string;
  createdAt: string;
  rawInput: string;
  title: string;
  slug: string;
  filename: string;
  badge: string;
  subtitle: string;
  dateStr: string;
  institution: string;
  category: EventCategory;
  overview: string;
  coreInnovation?: string;
  stats: StatItem[];
  problemBullets: string[];
  phases: PhaseItem[];
  outcomes: string[];
  keywords: string[];
  indexCardSummary: string;
  metrics: MetricItem[];
  fourLenses: FourLenses;
  standaloneHtml: string;
  indexCardHtmlCol6: string;
  indexCardHtmlCol4: string;
  includeImage: boolean;
  imagePath?: string;
  recruiterTip?: string;
  linkedinPost?: string;
}

// Alias for backwards compatibility
export type LifeEvent = LifeEventRecord;

export interface PortfolioAuditRoadmapItem {
  week: string;
  action: string;
  reason: string;
}

export interface PortfolioAudit {
  readinessScore: number;
  readinessTier: string;
  standoutStrengths: string[];
  criticalGaps: string[];
  recommendedHomepageHero: {
    headline: string;
    subheading: string;
  };
  thirtyDayRoadmap: PortfolioAuditRoadmapItem[];
  recruiterAdvice: string;
}
