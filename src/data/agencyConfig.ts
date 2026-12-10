import { Agency, Modality, SampleScenario } from '../types/regulatory';

export interface AgencyMetadata {
  id: Agency;
  label: string;
  shortLabel: string;
  jurisdiction: string;
  accentGradient: string;
  accentBorder: string;
  accentBadge: string;
  accentText: string;
  primaryGuidance: string;
  statutoryFramework: string;
  bundlingRuleTitle: string;
  bundlingCitation: string;
  bundlingGuidance: string;
  secondaryGuardrailLabel: string;
  secondaryGuardrailTooltip: string;
  concurrentLabel: string;
  concurrentTooltip: string;
  coverLetterAddressee: string;
  coverLetterFormatName: string;
}

export const AGENCY_CONFIG: Record<Agency, AgencyMetadata> = {
  CDSCO: {
    id: 'CDSCO',
    label: 'CDSCO (India)',
    shortLabel: 'CDSCO',
    jurisdiction: 'India · Central Drugs Standard Control Organization',
    accentGradient: 'from-teal-700 via-teal-600 to-amber-500',
    accentBorder: 'border-teal-600/30 dark:border-teal-500/30',
    accentBadge: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800',
    accentText: 'text-teal-700 dark:text-teal-400',
    primaryGuidance: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (Quality, Safety & Efficacy)',
    statutoryFramework: 'New Drugs and Clinical Trials (NDCT) Rules, 2019 & Drugs Rules, 1945',
    bundlingRuleTitle: 'CDSCO Concurrent Post-Approval Changes & Similar Biologics Comparability Alert',
    bundlingCitation: 'CDSCO Post-Approval Changes Guidance Section 3.4 & Guidelines on Similar Biologics (2016)',
    bundlingGuidance:
      'Multiple simultaneous CMC changes detected. Under CDSCO rules, concurrent changes cannot be evaluated in isolation; cumulative impact on product quality, safety, and biosimilarity/comparability must be submitted as a single consolidated Major Change application with integrated ICH Q5E comparability data.',
    secondaryGuardrailLabel: 'Analytical comparability demonstrated across all CQAs per ICH Q5E?',
    secondaryGuardrailTooltip:
      'If "No", CDSCO requires escalation to a Major Change (Prior Approval) with full preclinical/clinical bridging justification under NDCT Rules 2019.',
    concurrentLabel: 'Are concurrent DS/DP changes or Similar Biologics comparability updates included?',
    concurrentTooltip:
      'Concurrent post-approval changes affecting potency, glycosylation, or immunogenicity require consolidated CDSCO Prior Approval assessment.',
    coverLetterAddressee:
      'The Drugs Controller General (India)\nCentral Drugs Standard Control Organization (CDSCO HQ)\nFDA Bhawan, Kotla Road, New Delhi – 110002, India',
    coverLetterFormatName: 'CDSCO Post-Approval Change Submission (Form CT-21 / Biologicals Division)',
  },
  EMA: {
    id: 'EMA',
    label: 'EMA (Europe)',
    shortLabel: 'EMA',
    jurisdiction: 'European Union · European Medicines Agency',
    accentGradient: 'from-blue-700 via-blue-600 to-sky-500',
    accentBorder: 'border-blue-600/30 dark:border-blue-500/30',
    accentBadge: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800',
    accentText: 'text-blue-700 dark:text-blue-400',
    primaryGuidance: 'EMA Variations Classification Guidelines (2013/C 223/01) & Commission Regulation (EC) No 1234/2008',
    statutoryFramework: 'Commission Regulation (EC) No 1234/2008 (as amended by Reg. (EU) 712/2012)',
    bundlingRuleTitle: 'EMA Grouping of Variations Guardrail (Annex III of Reg. (EC) No 1234/2008)',
    bundlingCitation: 'Commission Regulation (EC) No 1234/2008, Article 7 & Annex III',
    bundlingGuidance:
      'Multiple variations detected in your description. Under Article 7 and Annex III of Regulation (EC) No 1234/2008, unrelated variations cannot be grouped unless directly consequential or listed in Annex III; otherwise, the highest classification tier (e.g., Type II) governs the grouped submission.',
    secondaryGuardrailLabel: 'Analytical comparability demonstrated across all CQAs per ICH Q5E?',
    secondaryGuardrailTooltip:
      'Under EMA Variations Guidelines, failure to demonstrate ICH Q5E comparability across critical quality attributes escalates the filing to a Type II variation requiring full CHMP assessment.',
    concurrentLabel: 'Is an EMA Approved Post-Approval Change Management Protocol (PACMP) in place?',
    concurrentTooltip:
      'An approved PACMP (Q12) allows pre-agreed comparability criteria to downgrade subsequent implementation steps to Type IA_IN or Type IB.',
    coverLetterAddressee:
      'European Medicines Agency (EMA)\nDomenico Scarlattilaan 6\n1083 HS Amsterdam, The Netherlands',
    coverLetterFormatName: 'EMA eCTD Module 1.0 Cover Letter (Regulation (EC) No 1234/2008)',
  },
  USFDA: {
    id: 'USFDA',
    label: 'USFDA (USA)',
    shortLabel: 'USFDA',
    jurisdiction: 'United States · FDA CDER / CBER',
    accentGradient: 'from-indigo-700 via-indigo-600 to-violet-500',
    accentBorder: 'border-indigo-600/30 dark:border-indigo-500/30',
    accentBadge: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800',
    accentText: 'text-indigo-700 dark:text-indigo-400',
    primaryGuidance: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
    statutoryFramework: '21 CFR 601.12 (BLA Supplements and Other Changes to an Approved Application)',
    bundlingRuleTitle: 'USFDA Bundled Supplements & Multiple Related Changes Alert',
    bundlingCitation: '21 CFR 601.12(a) & FDA Guidance on Bundling Multiple Submissions (MDUFA/PDUFA)',
    bundlingGuidance:
      'Multiple changes detected. Under 21 CFR 601.12, bundled CMC changes in a single supplement take the reporting category of the highest-risk change (e.g., PAS overrides CBE-30/CBE-0/Annual Report) and must assess cumulative impact on identity, strength, quality, purity, and potency.',
    secondaryGuardrailLabel: 'Analytical comparability demonstrated across all CQAs per ICH Q5E?',
    secondaryGuardrailTooltip:
      'Under 21 CFR 601.12(b) and FDA Comparability Guidance, absence of complete ICH Q5E CQA comparability mandates a Prior Approval Supplement (PAS).',
    concurrentLabel: 'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e)?',
    concurrentTooltip:
      'An approved Comparability Protocol (21 CFR 601.12(e)) enables a reduced reporting category (e.g., CBE-30 or CBE-0 instead of PAS) when predefined acceptance criteria are met.',
    coverLetterAddressee:
      'Food and Drug Administration\nCenter for Drug Evaluation and Research (CDER) / Center for Biologics Evaluation and Research (CBER)\nDocument Control Center, 10903 New Hampshire Ave, Silver Spring, MD 20993',
    coverLetterFormatName: 'USFDA eCTD Module 1.2 Cover Letter (Form FDA 356h · 21 CFR 601.12)',
  },
};

export const MODALITIES: { id: Modality; label: string; shortNote: string }[] = [
  { id: 'mAb', label: 'mAb', shortNote: 'Monoclonal Antibodies & Fc-Fusion Proteins' },
  { id: 'Recombinant Protein', label: 'Recombinant Protein', shortNote: 'Cytokines, Hormones, Enzymes & Biosimilars' },
  { id: 'Vaccine', label: 'Vaccine', shortNote: 'Recombinant, Conjugate, mRNA & Viral Vector Vaccines' },
  { id: 'Cell & Gene Therapy', label: 'Cell & Gene Therapy', shortNote: 'CAR-T, AAV / Lentiviral Vectors & Tissue Products' },
];

export const SAMPLE_SCENARIOS: SampleScenario[] = [
  {
    id: 'scen-mcb',
    label: 'New Master Cell Bank (MCB)',
    modality: 'mAb',
    description:
      'Establishment of a new CHO-K1 Master Cell Bank (MCB) for our approved monoclonal antibody biosimilar due to depletion of the legacy MCB, with full genetic stability, adventitious virus testing, and comparability planned.',
    suggestedRuleCode: 'B.I.a.2.a',
    defaultAnswers: {
      agencyPrimaryCondition: true,
      ichQ5eComparability: true,
      concurrentChanges: false,
    },
  },
  {
    id: 'scen-resin',
    label: 'Protein A Resin & Viral Filter Update',
    modality: 'mAb',
    description:
      'Replacement of the Protein A affinity chromatography resin and nanofiltration viral removal membrane in the downstream Drug Substance purification suite due to supplier discontinuation.',
    suggestedRuleCode: 'B.I.a.2.f',
    defaultAnswers: {
      agencyPrimaryCondition: false,
      ichQ5eComparability: true,
      concurrentChanges: true,
    },
  },
  {
    id: 'scen-potency',
    label: 'Cell-Based Potency Assay Replacement',
    modality: 'Cell & Gene Therapy',
    description:
      'Replacement of the existing cell-based bioassay potency method for CAR-T drug substance release with an automated luminescence reporter gene assay.',
    suggestedRuleCode: 'B.I.b.2.d',
    defaultAnswers: {
      agencyPrimaryCondition: false,
      ichQ5eComparability: true,
      concurrentChanges: false,
    },
  },
  {
    id: 'scen-wcb',
    label: 'Working Cell Bank (WCB) Renewal',
    modality: 'Recombinant Protein',
    description:
      'Preparation and qualification of a new Working Cell Bank (WCB-04) derived from the currently approved Master Cell Bank following the pre-approved cell bank qualification protocol.',
    suggestedRuleCode: 'B.I.a.2.b',
    defaultAnswers: {
      agencyPrimaryCondition: true,
      ichQ5eComparability: true,
      concurrentChanges: false,
    },
  },
  {
    id: 'scen-qc-site',
    label: 'New Immunochemical QC Release Lab',
    modality: 'Vaccine',
    description:
      'Addition of a secondary contract Quality Control testing site to perform ELISA antigenic potency and host-cell protein batch release testing for our recombinant vaccine drug substance.',
    suggestedRuleCode: 'A.5.b',
    defaultAnswers: {
      agencyPrimaryCondition: false,
      ichQ5eComparability: true,
      concurrentChanges: false,
    },
  },
  {
    id: 'scen-mah',
    label: 'MAH Corporate Name & Address Update',
    modality: 'Recombinant Protein',
    description:
      'Update to the legal corporate name and registered headquarters address of the Marketing Authorization Holder following corporate restructuring, with no change to manufacturing sites or legal entity ownership.',
    suggestedRuleCode: 'A.1',
    defaultAnswers: {
      agencyPrimaryCondition: true,
      ichQ5eComparability: true,
      concurrentChanges: false,
    },
  },
];
