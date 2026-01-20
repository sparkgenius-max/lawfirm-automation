export enum CasePriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export enum CaseStatus {
  NEW = 'New',
  REVIEWING = 'Reviewing',
  ACCEPTED = 'Accepted',
  REJECTED = 'Rejected'
}

export interface CaseData {
  id: string;
  clientName: string;
  email: string;
  selectedCaseType: string; // What client selected
  description: string;
  state: string;
  clientUrgency: string; // What client selected
  timestamp: number;
  
  // AI Enriched Data
  aiSummary?: string;
  aiPriority?: CasePriority;
  aiCategory?: string; // AI corrected category
  aiAnalysis?: string; // Short reasoning
}

export interface AIAnalysisResult {
  summary: string;
  priority: CasePriority;
  category: string;
  analysis: string;
}
