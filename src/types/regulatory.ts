export type Agency = 'CDSCO' | 'EMA' | 'USFDA';

export type Modality =
  | 'mAb'
  | 'Recombinant Protein'
  | 'Vaccine'
  | 'Cell & Gene Therapy';

export type SeverityTier = 'prior_approval' | 'moderate' | 'minor';

export interface SourceAttribution {
  documentTitle: string;
  sectionClause: string;
  regulatoryExcerpt: string;
  ichReference: string;
}

export interface AgencyBranchOutcome {
  classification: string;
  subCode: string;
  filingTier: string;
  severity: SeverityTier;
  timeline: string;
  implementationRule: 'Prior Approval Required' | 'Notify & Implement';
  dossierChecklist: string[];
  sourceAttribution: SourceAttribution;
}

export interface AgencyRuleSpec {
  conditionQuestion: string;
  conditionTooltip: string;
  if_yes: AgencyBranchOutcome;
  if_no: AgencyBranchOutcome;
}

export type RuleSection = 'A' | 'B.I' | 'B.II' | 'C.I';

export interface BiologicRule {
  id: string;
  code: string;
  section: RuleSection;
  sectionTitle: string;
  title: string;
  description: string;
  keywords: string[];
  cmcImpact:
    | 'Administrative'
    | 'Cell Bank & Raw Material'
    | 'Upstream / Downstream Process'
    | 'Analytical & Specifications'
    | 'Formulation & Excipients'
    | 'DP Manufacturing & Fill-Finish'
    | 'Container Closure & Devices'
    | 'DS Container Closure'
    | 'Stability & Cold-Chain'
    | 'PACMP / Comparability Protocol'
    | 'Clinical, Safety & Labeling';
  requiresIchQ5e: boolean;
  modalityNotes: Partial<Record<Modality, string>>;
  agencies: Record<Agency, AgencyRuleSpec>;
}

export interface ConditionAnswers {
  agencyPrimaryCondition: boolean;
  ichQ5eComparability: boolean;
  concurrentChanges: boolean;
}

export interface AuditLogEntry {
  step: string;
  condition: string;
  value: boolean;
  effect: string;
}

export interface BundlingDetection {
  isBundled: boolean;
  detectedClauses: string[];
  agencyWarningTitle: string;
  agencyWarningBody: string;
  regulatoryCitation: string;
}

export interface PredictionResult {
  rule: BiologicRule;
  agency: Agency;
  modality: Modality;
  outcome: AgencyBranchOutcome;
  escalatedByIchQ5e: boolean;
  escalationReason?: string;
  matchScore: number;
  matchedTerms: string[];
  engineSource: 'hybrid-ai' | 'deterministic';
  aiConfidenceRationale?: string;
  auditLog: AuditLogEntry[];
  bundling: BundlingDetection;
}

export interface SampleScenario {
  id: string;
  label: string;
  modality: Modality;
  description: string;
  suggestedRuleCode: string;
  defaultAnswers: ConditionAnswers;
}

export interface SubmissionProfile {
  companyName: string;
  productName: string;
  licenseNumber: string;
  applicationNumber: string;
  signatoryName: string;
  signatoryTitle: string;
}

export interface AISettings {
  hybridMode: boolean;
  detailLevel: 'concise' | 'comprehensive';
  autoSuggestConditions: boolean;
  analyticsWebhookUrl?: string;
  profile: SubmissionProfile;
}
