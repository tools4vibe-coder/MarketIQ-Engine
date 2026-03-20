
export enum Platform {
  META = 'Meta Ads',
  GOOGLE = 'Google Ads',
  LINKEDIN = 'LinkedIn Ads',
  MULTICHANNEL = 'Multi-Channel'
}

export interface MarketingMetrics {
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  cpa?: number;
  roas?: number;
  ctr?: number;
  cvr?: number;
}

export interface AnalysisContext {
  companyName: string;
  platform: Platform;
  industry: string;
  objective: string;
  budget: string;
  additionalContext: string;
  rawDataTable: string;
}

export interface ActionItem {
  timeframe: 'Immediate' | 'Short-term' | 'Mid-term';
  action: string;
  reason: string;
  expectedImpact: string;
}

export interface AnalysisOutput {
  companyName?: string;
  summary: string;
  verdict: 'Excellent' | 'Average' | 'Risky' | 'Failing';
  keyInsights: string[];
  problems: string[];
  actionPlan: ActionItem[];
  optimizationLoop: string[];
}
