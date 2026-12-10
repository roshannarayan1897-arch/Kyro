import { BiologicRule } from '../types/regulatory';

export const SECTION_CI_RULES: BiologicRule[] = [
  {
    id: 'C.I.1.a',
    code: 'C.I.1.a',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Alignment of SmPC / USPI / Prescribing Information with an Urgent Safety Restriction (USR) or referral (agreed wording)',
    description:
      'Implementation of an Urgent Safety Restriction (USR) or regulatory referral / Class Safety Directive in the Summary of Product Characteristics (SmPC), USPI, or Package Insert using exact agency-mandated wording within defined scope.',
    keywords: [
      'C.I.1.a',
      'urgent safety restriction',
      'USR',
      'Article 22',
      'referral outcome',
      'agreed wording',
      'safety warning',
      'boxed warning',
      'Annexure A Clause 6',
      '21 CFR 601.12(f)(2)',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Urgent Safety Restrictions for mAbs typically address infusion-related reactions (IRRs), cytokine release syndrome (CRS), PML, or opportunistic infections.',
      'Recombinant Protein': 'Ensure immunogenicity neutralizing-antibody warnings or dosing adjustments are aligned verbatim across SmPC/PI/carton.',
      Vaccine: 'Immediate alignment for adverse events following immunization (AEFI), anaphylaxis, or contraindicated populations.',
      'Cell & Gene Therapy': 'Urgent boxed warnings for CRS, ICANS, secondary T-cell malignancy, or insertional mutagenesis require rapid USR/CBE-0 execution.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the update strictly implementing an urgent safety restriction / regulatory directive verbatim with NO additional local clinical claims or unapproved indication edits?',
        conditionTooltip:
          'Under CDSCO Guidance (Annexure A Clause 6, p. 57), safety-triggered market restrictions abroad or DCGI safety directives require immediate notification/halt if applicable and immediate PI alignment; non-urgent additional PI edits follow Level I/II review.',
        if_yes: {
          classification: 'CDSCO Immediate Safety Notification / USR Implementation',
          subCode: 'CDSCO PAC/1108 Annexure A Clause 6 (USR / Directive Alignment)',
          filingTier: 'Immediate Urgent Safety Notification + PI Alignment (Within 48h / Immediate)',
          severity: 'moderate',
          timeline: 'Immediate notification to DCGI; implement safety restriction within 24–48 hours',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Immediate formal communication to DCGI / CDSCO Pharmacovigilance Division (Annexure A Clause 6)',
            'Copy of reference NRA/WHO/DCGI Urgent Safety Restriction or referral order',
            'Clean and tracked-changes Indian Package Insert (PI) & Dear Healthcare Professional Letter (DHPL) if directed',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108 / MA/71108)',
            sectionClause: 'Annexure A Clause 6 (Urgent Safety Restriction / Foreign Regulatory Action)',
            regulatoryExcerpt:
              'If a product is withdrawn or restricted on safety grounds by an authority abroad, the license holder must immediately stop despatch/notify CDSCO and implement equivalent safety action promptly (or within 48 hours if directed).',
            ichReference: 'ICH E2C(R2) & NDCT Rules 2019',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Non-Verbatim / Expanded Safety Labeling)',
          subCode: 'CDSCO NDCT Rules 2019 / PAC/1108 (PI Safety Modification)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI clinical/PV review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT application with full clinical safety rationale and pharmacovigilance data',
            'Tracked-changes Package Insert and Risk Management Plan (RMP) / PVP update',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.3 / Module 1.2 (Clinical & Prescribing Information Changes)',
            regulatoryExcerpt:
              'Safety labeling modifications going beyond verbatim regulatory directives or introducing revised clinical interpretation require formal CDSCO clinical assessment.',
            ichReference: 'NDCT Rules 2019 & ICH E2E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the variation strictly implementing agreed wording from an EMA referral/USR within defined product scope with NO new MAH data required (C.I.1.a)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 Section 2.6 (Art. 22 USR) and Annex C.I.1.a, an Urgent Safety Restriction is notified immediately (24h tacit acceptance) followed by a Type IA_IN variation within 15 days when exact agreed wording is used.',
        if_yes: {
          classification: 'EMA Type IA_IN (USR / Referral Outcome — Exact Agreed Wording)',
          subCode: 'EMA C.I.1.a (+ Art. 22 Sec. 2.6 USR)',
          filingTier: 'Type IA_IN — Immediate Notification (Within 15 Days of USR)',
          severity: 'minor',
          timeline: 'Immediate USR (24h tacit acceptance) + Type IA_IN submission within 15 days',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA_IN C.I.1.a) & Module 1.0 Cover Letter',
            'Copy of CHMP/PRAC/Commission Decision or Article 22 USR notification',
            'Clean and tracked-changes SmPC, Labelling, and Package Leaflet matching agreed wording verbatim',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Section 2.6 (Urgent Safety Restrictions, Art. 22) & Annex C.I.1.a',
            regulatoryExcerpt:
              'An Urgent Safety Restriction takes effect within 24 hours if no EMA objection is raised, and the corresponding Type IA_IN variation (C.I.1.a) implementing agreed wording must be submitted within 15 days.',
            ichReference: 'Commission Regulation (EC) No 1234/2008 Art. 22',
          },
        },
        if_no: {
          classification: 'EMA Type IB / Type II (Outside Scope or New Data Required)',
          subCode: 'EMA C.I.1.b (IB — No New Data) / C.I.1.c (II — New Data)',
          filingTier: 'Type IB (Unagreed Text, No Data) or Type II (MAH Data Submitted)',
          severity: 'prior_approval',
          timeline: '30 days (Type IB) or 60–90 days CHMP assessment (Type II)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB C.I.1.b or Type II C.I.1.c) & Clinical Overview (Module 2.5)',
            'Supporting safety/clinical data or class-effect justification where wording deviates from referral text',
            'Tracked-changes SmPC, Annex II, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.1.b & C.I.1.c',
            regulatoryExcerpt:
              'Implementation of referral safety outcomes for products outside the defined scope without new data is Type IB (C.I.1.b), whereas submission of new MAH data requires Type II (C.I.1.c).',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the safety update strictly add or strengthen Contraindications, Warnings & Precautions, or Adverse Reactions based on newly acquired info or an FDA CBE directive (21 CFR 601.12(f)(2))?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(2), adding/strengthening clinically significant safety warnings or FDA-requested CBE safety updates qualify as CBE-0; removing safety warnings or adding broader efficacy claims requires PAS under 601.12(f)(1).',
        if_yes: {
          classification: 'USFDA CBE-0 (Safety Labeling Addition / Strengthening)',
          subCode: '21 CFR 601.12(f)(2) — CBE-0 (Safety USPI Update)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0 Labeling)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt (with SPL submission)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0 Labeling) & Structured Product Labeling (SPL) XML',
            'Annotated and clean USPI + Medication Guide highlighting strengthened Warnings/Precautions/ARs',
            'Summary of newly acquired safety data or copy of FDA Safety Labeling Change (SLC) directive',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021) & 21 CFR 601.12(f)',
            sectionClause: '21 CFR 601.12(f)(2) (Changes Being Effected — Safety Labeling)',
            regulatoryExcerpt:
              'Labeling changes that add or strengthen a contraindication, warning, precaution, or adverse reaction based on newly acquired information (or FDA-directed changes) are submitted as CBE-0 under 21 CFR 601.12(f)(2).',
            ichReference: '21 CFR 601.12(f)(2) & 21 CFR 201.57',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Efficacy / Risk Deletion / Non-CBE)',
          subCode: '21 CFR 601.12(f)(1) — PAS (Labeling)',
          filingTier: 'Prior Approval Supplement (PAS — Labeling)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS Labeling) & SPL / tracked-changes USPI',
            'Clinical safety/efficacy justification for weakening/deleting warnings or modifying non-CBE labeling sections',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) (Changes to an Approved Application — Labeling)',
            sectionClause: '21 CFR 601.12(f)(1) (Prior Approval Labeling Supplement)',
            regulatoryExcerpt:
              'Any labeling change not qualifying under CBE-0 (f)(2) or Annual Report (f)(3)—including removal of safety warnings or revised clinical claims—requires Prior Approval Supplement review.',
            ichReference: '21 CFR 601.12(f)(1)',
          },
        },
      },
    },
  },
  {
    id: 'C.I.1.b',
    code: 'C.I.1.b',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Class safety / referral alignment outside defined scope (without vs. with new MAH data)',
    description:
      'Harmonization of SmPC / USPI / Package Insert with a regulatory referral or class-wide safety signal for a biological product not directly named in the referral scope, distinguishing pure text alignment vs. submission of new MAH clinical/safety data.',
    keywords: [
      'C.I.1.b',
      'C.I.1.c',
      'class labeling',
      'referral outside scope',
      'safety alignment',
      'PRAC signal',
      'safety communication',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Applies when class safety updates (e.g., anti-TNF, anti-CD20, checkpoint inhibitors) are adopted across related innovator or biosimilar mAbs.',
      'Recombinant Protein': 'Verify whether product-specific excipient or PEGylation differences warrant customized safety text.',
      Vaccine: 'Class safety updates (e.g., mRNA myocarditis, viral-vector TTS) require prompt class-wide PI harmonization.',
      'Cell & Gene Therapy': 'Class-wide CAR-T or AAV hepatotoxicity/oncogenicity alerts require full clinical safety evaluation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the class safety alignment purely adopting CDSCO/global class safety wording WITHOUT submitting new local clinical or PK/PD data?',
        conditionTooltip:
          'Pure adoption of CDSCO class-safety wording is reviewed as a Level II Notifiable Change / Labeling alignment; submitting new clinical/safety studies requires a Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Class Safety Wording Alignment)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 / PV Class Labeling Alignment',
          filingTier: 'Level II — Notifiable Change (Class Safety PI Update)',
          severity: 'moderate',
          timeline: '15–30 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & reference class-safety directive/EMA PRAC/FDA communication',
            'Clean and tracked-changes Package Insert & SmPC',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products & NDCT Rules 2019',
            sectionClause: 'Section 2.1.2 & Annexure A Clause 6 (Class Safety Alignment)',
            regulatoryExcerpt:
              'Class safety wording updates aligned with established regulatory communications without new sponsor clinical studies are processed expeditiously via Notifiable Change review.',
            ichReference: 'NDCT Rules 2019 & ICH E2C(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Class Labeling With New MAH Clinical/Safety Data)',
          subCode: 'CDSCO NDCT Rules 2019 — Level I Clinical/PV Supplement',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI / SEC review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT application & Module 2.5 Clinical Overview',
            'New safety/pharmacovigilance/real-world evidence studies justifying modified PI language',
            'Updated Indian Package Insert and Risk Management Plan (RMP)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products & NDCT Rules 2019',
            sectionClause: 'Section 4.3 (Clinical / Safety Data Submission)',
            regulatoryExcerpt:
              'Safety labeling variations accompanied by new sponsor clinical, non-clinical, or pharmacovigilance data require full Level I clinical evaluation.',
            ichReference: 'NDCT Rules 2019 & ICH E2E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the class/referral alignment implemented WITHOUT the need for new additional MAH data (C.I.1.b vs. C.I.1.c)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, implementing referral/class outcomes outside defined scope with NO new MAH data is Type IB (C.I.1.b); if new data are submitted or requested, Type II (C.I.1.c) applies.',
        if_yes: {
          classification: 'EMA Type IB (Referral / Class Safety Outcome — No New Data)',
          subCode: 'EMA C.I.1.b',
          filingTier: 'Type IB — Class / Referral Alignment Without New MAH Data',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB C.I.1.b) & Module 1.0 Cover Letter',
            'Reference to EMA/CHMP/CMDh referral text and justification for applicability to product',
            'Tracked-changes and clean SmPC, Labelling, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.1.b (Referral Alignment — No Additional Data)',
            regulatoryExcerpt:
              'Implementation of change(s) requested following a referral procedure for products not covered by the defined scope is Type IB where no new additional data are submitted by the MAH.',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — Class Alignment With New MAH Data)',
          subCode: 'EMA C.I.1.c',
          filingTier: 'Type II — Referral / Class Alignment Requiring Assessment of New Data',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP/PRAC assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.1.c) & Module 2.5 Clinical Overview / Module 5 data',
            'New safety, registry, or immunogenicity dataset justifying alternative wording',
            'Tracked-changes SmPC, Annex II, RMP, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.1.c (Additional Data Submitted by MAH)',
            regulatoryExcerpt:
              'Where implementation of a referral or class safety outcome requires assessment of new data submitted by the MAH, a Type II variation (C.I.1.c) is mandatory.',
            ichReference: 'Regulation (EC) No 1234/2008 & GVP Module V',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the class safety labeling update adding/strengthening warnings/precautions/ARs based on newly acquired safety information (21 CFR 601.12(f)(2) CBE-0)?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(2), adding or strengthening class safety warnings/precautions qualifies for CBE-0; submitting new clinical study efficacy/safety data or modifying indications requires PAS (601.12(f)(1)).',
        if_yes: {
          classification: 'USFDA CBE-0 (Class Safety Warning / Precaution Strengthening)',
          subCode: '21 CFR 601.12(f)(2) — CBE-0 (Class Safety Alignment)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & SPL XML + annotated/clean USPI',
            'Summary of newly acquired class safety evidence or FDA Drug Safety Communication',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(2) (Changes Being Effected — Safety Labeling)',
            sectionClause: '21 CFR 601.12(f)(2)(i)(A) & (E)',
            regulatoryExcerpt:
              'Adding or strengthening a contraindication, warning, precaution, or adverse reaction based on newly acquired class safety evidence is submitted via CBE-0.',
            ichReference: '21 CFR 601.12(f)(2)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — New Clinical Data / Alternative Text)',
          subCode: '21 CFR 601.12(f)(1) — PAS (Labeling With Clinical Data)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '180 calendar days (6-month FDA clinical labeling review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS Labeling) & Module 2.5 / Module 5 clinical safety justification',
            'Annotated USPI comparing proposed text with reference class labeling',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) (Prior Approval Labeling Supplement)',
            sectionClause: '21 CFR 601.12(f)(1)',
            regulatoryExcerpt:
              'Class labeling modifications proposing alternative clinical interpretations, study data, or modified risk language outside CBE-0 scope require Prior Approval Supplement review.',
            ichReference: '21 CFR 601.12(f)(1)',
          },
        },
      },
    },
  },
  {
    id: 'C.I.2.a',
    code: 'C.I.2.a',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Biosimilar SmPC / USPI / PI update to align with Reference Biologic Product (no new data)',
    description:
      'Harmonization of a Similar Biologic / Biosimilar SmPC, USPI, or Package Insert to match updated safety, dosing, or clinical pharmacology text of the Reference Biologic Product (RBP) WITHOUT submitting new biosimilar comparability or clinical data.',
    keywords: [
      'C.I.2.a',
      'biosimilar labeling',
      'reference biologic product',
      'RBP alignment',
      'similar biologic PI',
      'reference product update',
      '351(k)',
      'no additional data',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Biosimilar mAb labels must track RBP safety warnings, immunogenicity text, and non-patent-carved-out indications verbatim.',
      'Recombinant Protein': 'Align insulin, filgrastim, epoetin, or somatropin biosimilar PI safety and administration instructions with RBP.',
      Vaccine: 'If applicable to recombinant subunit biosimilar products, maintain exact alignment with RBP contraindications and stability-in-use exclusions.',
      'Cell & Gene Therapy': 'Note: Cell & Gene Therapies rarely follow biosimilar pathways; if aligned to a reference product, consult agency directly.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the Similar Biologic PI update strictly aligning safety/prescribing text verbatim to the approved Reference Biologic Product (RBP) with NO new indication or clinical bridging data?',
        conditionTooltip:
          'Under CDSCO Guidelines on Similar Biologics (2016) & PAC/1108, verbatim alignment of a Similar Biologic Package Insert with RBP safety updates without new clinical data is Level II Notifiable Change; adding new indications/data requires Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Verbatim Similar Biologic RBP Alignment)',
          subCode: 'CDSCO Similar Biologics 2016 / PAC/1108 Sec. 2.1.2 (RBP Alignment)',
          filingTier: 'Level II — Notifiable Change (RBP PI Synchronization)',
          severity: 'moderate',
          timeline: '15–30 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & copy of updated Reference Biologic Product (RBP) SmPC/USPI',
            'Side-by-side comparison table confirming verbatim alignment (excluding device/excipient differences)',
            'Clean and tracked-changes Indian Package Insert for the Similar Biologic',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products & Guidelines on Similar Biologics (2016)',
            sectionClause: 'Similar Biologics Post-Marketing Labeling Synchronization (Sec. 2.1.2)',
            regulatoryExcerpt:
              'Marketing Authorization Holders of Similar Biologics must periodically align Package Insert safety updates with the Reference Biologic Product; pure textual synchronization without new clinical studies is handled via Notifiable Change.',
            ichReference: 'WHO Similar Biotherapeutic Products (SBP) Guidelines',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Biosimilar PI Update With New Data / Indication)',
          subCode: 'CDSCO PAC/1108 Sec. 4.3 / Similar Biologics 2016 (Level I)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI / SEC review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT application & scientific/clinical comparability justification',
            'Updated Package Insert, RMP, and pharmacovigilance plan',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidelines on Similar Biologics (2016) & PAC/1108',
            sectionClause: 'Section 4.3 (Clinical / Labeling Changes Requiring Data)',
            regulatoryExcerpt:
              'Biosimilar labeling changes introducing extrapolated indications or supported by new PK/immunogenicity data require formal Level I Supplement approval.',
            ichReference: 'WHO SBP Guidelines & NDCT Rules 2019',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the biosimilar SmPC/PL update strictly adopting published changes from the Reference Medicinal Product without submitting new additional comparability or clinical data (C.I.2.a)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 C.I.2.a, updating a generic/hybrid/biosimilar SmPC/PL following changes to the reference medicinal product without new data is Type IB (Condition 1: no new data; Condition 2: submitted within 2 months for safety updates); if new data are needed, C.I.2.b (Type II) applies.',
        if_yes: {
          classification: 'EMA Type IB (Biosimilar SmPC/PL Alignment With Reference Product — No New Data)',
          subCode: 'EMA C.I.2.a',
          filingTier: 'Type IB — Biosimilar Alignment With Reference Product (Without New Data)',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB C.I.2.a) & Module 1.0 Cover Letter',
            'Copy of Reference Medicinal Product updated SmPC / EPAR change log',
            'Clean and tracked-changes Biosimilar SmPC, Annex II, Labelling, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.2.a (Generic/Hybrid/Biosimilar Following Reference Product)',
            regulatoryExcerpt:
              'Change(s) in the SmPC, Labelling or Package Leaflet of a generic/hybrid/biosimilar medicinal product following assessment of the same change for the reference product is Type IB where no new additional data are submitted.',
            ichReference: 'Directive 2001/83/EC & CHMP/437/04 Rev. 1',
          },
        },
        if_no: {
          classification: 'EMA Type II (Biosimilar RBP Alignment Requiring New Additional Data)',
          subCode: 'EMA C.I.2.b',
          filingTier: 'Type II — Biosimilar Alignment With Additional Comparability / Clinical Data',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.2.b) & Quality/Clinical Overviews (Module 2.3 / 2.5)',
            'Additional analytical, functional, PK, or immunogenicity comparability data supporting the RBP update',
            'Tracked-changes SmPC and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.2.b (Biosimilar With Additional Data)',
            regulatoryExcerpt:
              'Implementation of change(s) requested for the reference product that require new additional data (e.g., comparability, clinical, or PK bridging) by the biosimilar MAH is classified as Type II (C.I.2.b).',
            ichReference: 'CHMP/437/04 Rev. 1 & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the 351(k) biosimilar USPI update strictly adding/strengthening safety warnings/ARs to match the FDA-approved Reference Product labeling (21 CFR 601.12(f)(2) CBE-0)?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(2) & FDA Biosimilar Labeling Guidance, adding/strengthening safety information to align a 351(k) biosimilar USPI with the Reference Product qualifies for CBE-0; adding previously carved-out indications or non-safety efficacy updates requires PAS (601.12(f)(1)).',
        if_yes: {
          classification: 'USFDA CBE-0 (351(k) Biosimilar Safety Alignment With Reference Product)',
          subCode: '21 CFR 601.12(f)(2) — CBE-0 (351(k) Biosimilar Safety Labeling)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt (with SPL)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & SPL XML + annotated/clean 351(k) USPI',
            'Side-by-side comparison to Reference Product FDA-approved labeling supplement',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance: Labeling for Biosimilar Products & 21 CFR 601.12(f)(2)',
            sectionClause: '21 CFR 601.12(f)(2) & FDA Biosimilar Labeling Guidance',
            regulatoryExcerpt:
              'A 351(k) biosimilar applicant may submit a CBE-0 supplement to add or strengthen safety warnings, contraindications, or adverse reactions to align with updated Reference Product labeling.',
            ichReference: '21 CFR 601.12(f)(2) & PHS Act Sec. 351(k)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — 351(k) Efficacy / Indication / Non-CBE)',
          subCode: '21 CFR 601.12(f)(1) — PAS (351(k) Labeling)',
          filingTier: 'Prior Approval Supplement (PAS — BsUFA Review)',
          severity: 'prior_approval',
          timeline: '180–300 calendar days (6–10 month BsUFA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & annotated 351(k) USPI + SPL',
            'Scientific justification for indication extrapolation, efficacy text, or patent-expiry uncarving',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) & Guidance for Industry: Labeling for Biosimilar Products',
            sectionClause: '21 CFR 601.12(f)(1) & BsUFA Supplement Classification',
            regulatoryExcerpt:
              'Updates to a 351(k) biosimilar USPI incorporating new efficacy claims, uncarved indications, or clinical data require a Prior Approval Supplement (PAS).',
            ichReference: 'PHS Act Sec. 351(k) & 21 CFR 601.12(f)(1)',
          },
        },
      },
    },
  },
  {
    id: 'C.I.2.b',
    code: 'C.I.2.b',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Biosimilar labeling or RBP alignment requiring new comparability, PK, or clinical data',
    description:
      'Biosimilar SmPC, USPI, or Package Insert modification following a Reference Biologic Product (RBP) update (or biosimilar-specific change) that requires submission and regulatory evaluation of new analytical, functional, PK/PD, or immunogenicity comparability data.',
    keywords: [
      'C.I.2.b',
      'biosimilar comparability data',
      'RBP new data',
      '351(k) comparability',
      'similar biologic new data',
      'biosimilar PK bridging',
      'biosimilar immunogenicity',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Required when an RBP adds a new dosing regimen (e.g., high-dose/subcutaneous induction) or immunogenicity assay refinement needing biosimilar analytical/PK bridging.',
      'Recombinant Protein': 'Confirm device delivery accuracy, bioassay potency, and PK equivalence if RBP updates administration or dosing parameters.',
      Vaccine: 'Verify comparative immunogenicity titers if reference product updates schedule or target population.',
      'Cell & Gene Therapy': 'N/A for standard 351(k)/EMA biosimilars unless a complex reference-aligned biological requires comparative bridging.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the additional biosimilar data strictly confirmatory analytical/in-vitro characterization without human PK/clinical bridging studies?',
        conditionTooltip:
          'Under CDSCO Guidelines on Similar Biologics (2016), biosimilar labeling updates backed by new analytical/PK/immunogenicity data require Level I Supplement approval (full clinical/SEC review when human data are included).',
        if_yes: {
          classification: 'CDSCO Level I — Supplement (Analytical/In-Vitro Bridging for RBP Update)',
          subCode: 'CDSCO PAC/1108 Sec. 4.3 / Similar Biologics 2016 (In-Vitro Bridging)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & Module 3.2.R analytical/functional comparability package',
            'Scientific justification demonstrating no clinical PK/PD study is needed for RBP update',
            'Updated Indian Package Insert and SmPC',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidelines on Similar Biologics (2016) & PAC/1108',
            sectionClause: 'Section 4.3 & Similar Biologics Comparability Framework',
            regulatoryExcerpt:
              'Biosimilar updates requiring new analytical or functional comparability studies to support alignment with a Reference Biologic Product must be submitted for DCGI prior approval.',
            ichReference: 'ICH Q5E & WHO SBP Guidelines',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (With Human PK / Immunogenicity / Clinical Data)',
          subCode: 'CDSCO NDCT Rules 2019 — Level I Clinical Supplement',
          filingTier: 'Level I — Supplement (DCGI + Subject Expert Committee Review)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days DCGI / SEC review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT Clinical Supplement & Module 5 PK/PD/immunogenicity study reports',
            'ICH Q5E analytical comparability report & updated Package Insert + RMP',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidelines on Similar Biologics (2016) & NDCT Rules 2019',
            sectionClause: 'Section 4.3 (Clinical / PK / Immunogenicity Supplement)',
            regulatoryExcerpt:
              'Biosimilar labeling updates supported by new human PK, clinical efficacy, or immunogenicity bridging trials require full Level I Supplement and SEC evaluation.',
            ichReference: 'NDCT Rules 2019 & ICH E5 / Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Has EMA/CHMP already agreed in scientific advice that the proposed additional data are limited to quality/in-vitro comparability (still Type II under C.I.2.b, without full clinical study)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 C.I.2.b, whenever new additional data (quality comparability, PK, or clinical) are submitted by the biosimilar MAH to align with the reference product, the variation is always Type II.',
        if_yes: {
          classification: 'EMA Type II (Biosimilar RBP Alignment — Analytical/Quality Bridging Data)',
          subCode: 'EMA C.I.2.b (Quality / In-Vitro Comparability Data)',
          filingTier: 'Type II — Prior Approval (C.I.2.b)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.2.b) & Module 2.3 / Module 2.5 Overviews',
            'ICH Q5E analytical/functional comparability study & CHMP scientific advice letter (if obtained)',
            'Tracked-changes SmPC, Labelling, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.2.b (Biosimilar With Additional Data)',
            regulatoryExcerpt:
              'Changes in SmPC/PL of a biosimilar medicinal product following reference product changes where additional data are submitted by the MAH are classified as Type II.',
            ichReference: 'CHMP/437/04 Rev. 1 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Biosimilar RBP Alignment — Clinical / PK / Immunogenicity Data)',
          subCode: 'EMA C.I.2.b (Clinical / PK Bridging Data)',
          filingTier: 'Type II — Prior Approval (Extended Clinical Assessment)',
          severity: 'prior_approval',
          timeline: '90 calendar days CHMP/PRAC assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.2.b) & Module 2.5 Clinical Overview / Module 2.7 Clinical Summary',
            'Module 5 PK/PD, immunogenicity, or clinical bridging study reports + Module 3 ICH Q5E data',
            'Updated SmPC, Annex II, Risk Management Plan (RMP), and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.2.b',
            regulatoryExcerpt:
              'Biosimilar labeling updates requiring assessment of new clinical, PK, or immunogenicity comparability studies submitted by the MAH must be filed as a Type II variation.',
            ichReference: 'CHMP/437/04 Rev. 1 & ICH E5',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the additional biosimilar data strictly supporting a minor analytical/stability alignment without clinical PK or new dosing/indication claims?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(1) and FDA BsUFA guidelines, 351(k) biosimilar supplements containing new clinical, PK, or comparability data to modify USPI labeling require a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA Prior Approval Supplement (PAS — 351(k) Analytical Bridging)',
          subCode: '21 CFR 601.12(f)(1) & 601.12(b) — PAS (351(k) Quality/Labeling)',
          filingTier: 'Prior Approval Supplement (PAS — CMC + Labeling)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & Module 3.2.R comparative analytical/functional bridging package',
            'Annotated and clean 351(k) USPI + SPL',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) & CMC Postapproval Changes Guidance (June 2021)',
            sectionClause: '21 CFR 601.12(b)/(f)(1) (PAS — Comparability + Labeling)',
            regulatoryExcerpt:
              'Labeling supplements requiring review of comparative analytical bridging data to support Reference Product alignment must be submitted as a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(f)(1) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — 351(k) Clinical / PK Bridging)',
          subCode: '21 CFR 601.12(f)(1) — PAS (351(k) Efficacy / Clinical Data)',
          filingTier: 'Prior Approval Supplement (PAS — 10-Month BsUFA Clinical Review)',
          severity: 'prior_approval',
          timeline: '300 calendar days (10-month BsUFA standard review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & Module 2.5 / Module 5 clinical PK, PD, and immunogenicity bridging reports',
            'ICH Q5E analytical comparability summary & updated 351(k) USPI + Medication Guide (SPL)',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) & BsUFA III Commitment Letter',
            sectionClause: '21 CFR 601.12(f)(1) (351(k) Supplement With Clinical Data)',
            regulatoryExcerpt:
              'A 351(k) biosimilar labeling supplement containing new clinical, PK, or immunogenicity data to support Reference Product updates requires a Prior Approval Supplement (PAS).',
            ichReference: 'PHS Act Sec. 351(k) & 21 CFR 601.12(f)(1)',
          },
        },
      },
    },
  },
  {
    id: 'C.I.3.a',
    code: 'C.I.3.a',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Implementation of changes requested by CDSCO / EMA / USFDA following PSUR / PBRER or pharmacovigilance assessment',
    description:
      'Update of SmPC / USPI / Package Insert mandated by the regulatory authority following assessment of a Periodic Safety Update Report (PSUR / PBRER), Post-Authorization Safety Study (PASS), or signal evaluation (exact agreed wording vs. new MAH data required).',
    keywords: [
      'C.I.3.a',
      'C.I.3.b',
      'PSUR',
      'PBRER',
      'pharmacovigilance',
      'PASS',
      'PRAC outcome',
      'periodic safety update',
      'PvPI',
      'FAERS',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'PSUR/PBRER updates commonly add post-marketing adverse drug reactions (ADRs), hypersensitivity rates, or pregnancy/lactation warnings.',
      'Recombinant Protein': 'Ensure post-marketing neutralizing antibody or off-label risk statements match PRAC/FDA/CDSCO PSUR assessment verbatim.',
      Vaccine: 'Incorporate post-marketing AEFI surveillance frequencies into SmPC Section 4.8 / USPI Section 6.2.',
      'Cell & Gene Therapy': 'Long-term 15-year follow-up / PASS registry findings mandated via PSUR require immediate verbatim labeling alignment.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the PI update implement exact wording directed by CDSCO / PvPI following PSUR/PBRER assessment with NO new unreviewed sponsor clinical studies?',
        conditionTooltip:
          'Under CDSCO NDCT Rules 2019 (Schedule Y / PSUR requirements) & PAC/1108, implementing CDSCO/PvPI-directed PI wording from PSUR review is handled via immediate Notifiable / administrative alignment; proposing alternative text with new data requires Level I clinical review.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable / Directed PV Alignment (Exact PSUR Wording)',
          subCode: 'CDSCO NDCT Rules 2019 (PSUR / PvPI Directed PI Update)',
          filingTier: 'Directed Pharmacovigilance Notification / Level II Alignment',
          severity: 'moderate',
          timeline: 'Submit within agency-stipulated window (15–30 days review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Cover letter referencing CDSCO / PvPI PSUR/PBRER assessment letter',
            'Clean and tracked-changes Indian Package Insert implementing mandated ADR/warning text verbatim',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry & NDCT Rules 2019 (Pharmacovigilance / PSUR)',
            sectionClause: 'NDCT Rules 2019 (Post-Marketing PSUR Follow-Up) & Sec. 2.1.2',
            regulatoryExcerpt:
              'Implementation of exact prescribing information updates mandated by CDSCO following PSUR/PBRER pharmacovigilance assessment proceeds via expedited regulatory notification.',
            ichReference: 'ICH E2C(R2) PBRER',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (PSUR Follow-Up With New Sponsor Data)',
          subCode: 'CDSCO NDCT Rules 2019 — Level I PV Supplement',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI clinical/PV review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT submission & Module 2.5 Clinical Overview',
            'Additional post-marketing safety/PASS analysis supporting proposed PI wording',
            'Updated Package Insert and Risk Management Plan (RMP)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry & NDCT Rules 2019',
            sectionClause: 'NDCT Rules 2019 (Clinical / PV Data Assessment)',
            regulatoryExcerpt:
              'Where PSUR follow-up includes new sponsor clinical/observational datasets or alternative PI wording, formal Level I Supplement assessment is required.',
            ichReference: 'ICH E2C(R2) & ICH E2E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the MAH implementing exact agreed wording from an EMA PRAC/CHMP PSUR (PSUSA), PASS, or Paediatric Art. 45/46 outcome with NO new MAH data required (C.I.3.a)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 C.I.3.a, implementing agreed wording requested by EMA following a PSUR/PASS/Art. 45–46 assessment (no new data) is Type IA_IN; if new data are submitted by the MAH, Type II (C.I.3.b) applies.',
        if_yes: {
          classification: 'EMA Type IA_IN (PSUR / PASS Outcome — Exact Agreed Wording)',
          subCode: 'EMA C.I.3.a',
          filingTier: 'Type IA_IN — Immediate Notification (Within Stipulated Timetable)',
          severity: 'minor',
          timeline: 'Implement & notify immediately per PSUSA/PRAC timetable (IA_IN)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA_IN C.I.3.a) & copy of PRAC/CHMP/CMDh PSUR outcome',
            'Clean and tracked-changes SmPC, Annex II, and Package Leaflet matching agreed wording verbatim',
            'Confirmation that no new data are submitted',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.3.a (PSUR / PASS / Art. 45–46 Agreed Wording)',
            regulatoryExcerpt:
              'Implementation of change(s) requested by EMA/NCA following assessment of a PSUR, PASS, or Art. 45/46 paediatric data is Type IA_IN when exact agreed wording is implemented without additional data.',
            ichReference: 'Regulation (EC) No 1234/2008 & GVP Module VII',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — PSUR/PASS Outcome Requiring New Data)',
          subCode: 'EMA C.I.3.b',
          filingTier: 'Type II — PSUR/PASS Follow-Up With Additional MAH Data',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP/PRAC assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.3.b) & Module 2.5 Clinical Overview',
            'New safety, epidemiology, or PASS datasets justifying proposed SmPC/PL changes',
            'Updated SmPC, RMP, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.3.b (Additional Data Submitted)',
            regulatoryExcerpt:
              'Where implementation of changes requested following PSUR or PASS evaluation requires submission and assessment of additional data by the MAH, a Type II variation (C.I.3.b) is required.',
            ichReference: 'GVP Module VII & Regulation (EC) No 1234/2008',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the PBRER/PSUR-derived labeling update strictly add or strengthen safety warnings, precautions, or postmarketing adverse reactions (21 CFR 601.12(f)(2) CBE-0)?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(2), adding postmarketing adverse reactions (Section 6.2) or strengthening warnings/precautions following PBRER/PSUR review or FDA SLC notice qualifies for CBE-0; broader clinical/safety modifications require PAS (601.12(f)(1)).',
        if_yes: {
          classification: 'USFDA CBE-0 (Postmarketing Safety / PBRER Labeling Update)',
          subCode: '21 CFR 601.12(f)(2) — CBE-0 (PSUR / Postmarketing Safety)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt (with SPL)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & SPL XML + redlined/clean USPI Section 5 / Section 6.2',
            'PBRER/PSUR signal evaluation summary or FDA Safety Labeling Change letter',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(2) & Postmarketing Safety Reporting Rules',
            sectionClause: '21 CFR 601.12(f)(2)(i)(A) & (E)',
            regulatoryExcerpt:
              'Adding postmarketing adverse reactions or strengthening safety warnings identified in PBRER/PSUR surveillance or requested by FDA is submitted via CBE-0.',
            ichReference: '21 CFR 601.12(f)(2) & ICH E2C(R2)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Non-CBE PBRER Labeling Change)',
          subCode: '21 CFR 601.12(f)(1) — PAS (PSUR Follow-Up)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '180 calendar days (6-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & Module 2.5 / Module 5 postmarketing safety study datasets',
            'Annotated and clean USPI + Medication Guide / REMS update if applicable',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1)',
            sectionClause: '21 CFR 601.12(f)(1) (Prior Approval Labeling Supplement)',
            regulatoryExcerpt:
              'PSUR/PBRER labeling modifications extending beyond CBE-0 safety strengthening (e.g., clinical study updates or REMS modifications) require Prior Approval Supplement review.',
            ichReference: '21 CFR 601.12(f)(1)',
          },
        },
      },
    },
  },
  {
    id: 'C.I.4',
    code: 'C.I.4',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Change(s) in SmPC / USPI / Package Insert due to new quality, preclinical, clinical, or immunogenicity data',
    description:
      'Substantive revision of the Summary of Product Characteristics (SmPC), USPI, or Package Insert driven by new sponsor-generated quality, non-clinical, clinical Phase III/IV, PK/PD, or anti-drug antibody (ADA) immunogenicity data (outside new indication/Line Extension).',
    keywords: [
      'C.I.4',
      'new clinical data',
      'immunogenicity',
      'anti-drug antibody',
      'ADA',
      'preclinical data',
      'SmPC update',
      'USPI update',
      'Package Insert update',
      'Phase IV',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Covers updates to Section 4.8/5.1 immunogenicity ADA/NAb incidence rates, subcutaneous dosing regimens, or long-term Phase IV extension data.',
      'Recombinant Protein': 'Update pharmacokinetics, neutralizing antibody impact on efficacy, or drug-drug interaction warnings.',
      Vaccine: 'Incorporate booster persistence, concomitant vaccine co-administration clinical trial data, or pediatric/elderly immunogenicity readouts.',
      'Cell & Gene Therapy': 'Incorporate updated durability of response, vector shedding, or long-term safety follow-up data into SmPC/USPI.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are the new data strictly limited to adding newly acquired safety warnings/ADRs to the Package Insert without altering clinical efficacy, posology, or immunogenicity claims?',
        conditionTooltip:
          'Under CDSCO NDCT Rules 2019 & PAC/1108 Section 4.3, updating PI with new clinical, preclinical, or immunogenicity data requires Level I Supplement (DCGI + SEC review); urgent safety additions follow safety notification.',
        if_yes: {
          classification: 'CDSCO Level II — Safety PI Update (New Postmarketing Safety Data Only)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 / NDCT PV PI Update',
          filingTier: 'Level II — Notifiable Safety PI Update',
          severity: 'moderate',
          timeline: '30 calendar days DCGI clinical/PV review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 & summary of newly acquired safety/ADR data',
            'Clean and tracked-changes Package Insert (Warnings/ADR sections)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry & NDCT Rules 2019',
            sectionClause: 'NDCT Rules 2019 (Safety PI Amendments)',
            regulatoryExcerpt:
              'PI amendments strictly adding newly identified safety warnings without altering posology, efficacy, or clinical pharmacology claims undergo expedited PV review.',
            ichReference: 'ICH E2E & NDCT Rules 2019',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (New Clinical / Preclinical / Immunogenicity Data)',
          subCode: 'CDSCO PAC/1108 Sec. 4.3 (Level I Clinical / Preclinical / Quality PI Update)',
          filingTier: 'Level I — Supplement (Prior Approval — DCGI & SEC Review)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days DCGI / Subject Expert Committee review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / Form CT-22 application & Module 2.5 Clinical Overview / Module 2.4 Non-clinical Overview',
            'Complete Phase IIIb/IV clinical, PK, or ADA/NAb immunogenicity study reports (Module 5 / Module 4)',
            'Tracked-changes Indian Package Insert, SmPC, and updated RMP',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.3 (Efficacy / Clinical & Prescribing Information Changes)',
            regulatoryExcerpt:
              'Modifications to Prescribing Information supported by new quality, preclinical, clinical, or immunogenicity data require comprehensive Level I Supplement review before implementation.',
            ichReference: 'NDCT Rules 2019 & ICH E3 / E6',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change ONLY an administrative alignment with zero new clinical, preclinical, quality, or immunogenicity data (Wait: under C.I.4, new data are ALWAYS Type II)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 Annex C.I.4, any change to SmPC, Labelling, or Package Leaflet due to new quality, preclinical, clinical, or pharmacovigilance data is classified as Type II (prior approval).',
        if_yes: {
          classification: 'EMA Type IB / Type IA (Only If No New Data — See C.I.1 / C.I.2 / C.I.z)',
          subCode: 'EMA C.I.z / C.I.2.a (No New Sponsor Data)',
          filingTier: 'Type IB (If Purely Textual/No New Data)',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF & justification confirming zero new clinical/preclinical/immunogenicity data',
            'Tracked-changes SmPC and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.4 Scope Note',
            regulatoryExcerpt:
              'Variations not introducing new quality, preclinical, clinical, or pharmacovigilance data fall outside C.I.4.',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — New Quality / Preclinical / Clinical / Immunogenicity Data)',
          subCode: 'EMA C.I.4',
          filingTier: 'Type II — Major Variation (SmPC / Labelling / PL Update)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP/PRAC assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.4) & Module 2.5 Clinical / Module 2.4 Non-Clinical Overviews',
            'Module 4 / Module 5 study reports (e.g., Phase IIIb/IV, co-administration, or ADA/NAb immunogenicity)',
            'Updated SmPC, Annex II, Risk Management Plan (RMP), and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.4',
            regulatoryExcerpt:
              'Change(s) in the Summary of Product Characteristics, Labelling or Package Leaflet due to new quality, preclinical, clinical or pharmacovigilance data are classified as a Type II variation.',
            ichReference: 'Regulation (EC) No 1234/2008 & EMA Immunogenicity Guideline (EMEA/CHMP/BMWP/14327/2006)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the new data ONLY add or strengthen a safety Contraindication, Warning, Precaution, or Adverse Reaction (21 CFR 601.12(f)(2) CBE-0) without modifying Clinical Studies/Pharmacology/Posology?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(2), adding/strengthening safety risks from newly acquired data qualifies as CBE-0; updating USPI Section 2 (Posology), Section 12.6 (Immunogenicity), or Section 14 (Clinical Studies) requires a Prior Approval Supplement (PAS) under 601.12(f)(1).',
        if_yes: {
          classification: 'USFDA CBE-0 (Newly Acquired Safety Warning / ADR Strengthening Only)',
          subCode: '21 CFR 601.12(f)(2) — CBE-0 (Safety Data)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt (with SPL)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & SPL XML + annotated/clean USPI',
            'Summary of newly acquired safety findings supporting Warning/Precaution/AR update',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(2) (Changes Being Effected — Safety Labeling)',
            sectionClause: '21 CFR 601.12(f)(2)(i)',
            regulatoryExcerpt:
              'Adding or strengthening a contraindication, warning, precaution, or adverse reaction based on newly acquired clinical/safety information may be submitted as CBE-0.',
            ichReference: '21 CFR 601.12(f)(2)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Efficacy / Immunogenicity / Clinical Data)',
          subCode: '21 CFR 601.12(f)(1) — PAS (Clinical / Preclinical / Immunogenicity)',
          filingTier: 'Prior Approval Supplement (PAS — PDUFA Efficacy/Labeling Supplement)',
          severity: 'prior_approval',
          timeline: '180–300 calendar days (6–10 month PDUFA/BsUFA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & Module 2.5 / Module 5 clinical, PK, or ADA immunogenicity reports',
            'Annotated and clean USPI (Sections 2, 12.3, 12.6 Immunogenicity, 14 Clinical Studies) + SPL XML',
            'Debarment certification & financial disclosure forms (FDA 3454/3455) if clinical trials included',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) & Guidance: Immunogenicity Information in Human Prescription Therapeutic Protein Labeling',
            sectionClause: '21 CFR 601.12(f)(1) (Prior Approval Supplement — Clinical/Immunogenicity Data)',
            regulatoryExcerpt:
              'Updates to USPI Clinical Studies, Clinical Pharmacology, Immunogenicity (Section 12.6), or Dosage and Administration supported by new preclinical/clinical data require a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(f)(1) & 21 CFR 201.57',
          },
        },
      },
    },
  },
  {
    id: 'C.I.6.a',
    code: 'C.I.6.a',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Addition of a new therapeutic indication, biosimilar indication extrapolation, or modification of an approved indication',
    description:
      'Addition of a new therapeutic indication (including pediatric or oncology line expansion), biosimilar indication extrapolation across reference indications, or substantive modification/broadening of an approved therapeutic indication.',
    keywords: [
      'C.I.6.a',
      'new therapeutic indication',
      'addition of indication',
      'biosimilar extrapolation',
      'indication extrapolation',
      'modification of indication',
      'Sec. 4.3',
      '21 CFR 601.12(f)(1)',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Biosimilar mAb indication extrapolation requires robust mechanism-of-action (MoA) & Fc effector function comparability; innovator new indications require pivotal Phase III efficacy data.',
      'Recombinant Protein': 'Verify whether new indication alters target dosing or duration (requiring chronic tox/stability support).',
      Vaccine: 'Expanding age cohort (e.g., pediatric or maternal immunization) is treated as a new/modified indication requiring clinical immunogenicity & safety trials.',
      'Cell & Gene Therapy': 'Expanding CAR-T or AAV vector therapy to earlier lines of therapy or new tumor/genetic populations requires full efficacy/safety PAS / Type II review.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the filing strictly biosimilar indication extrapolation based on already-approved RBP indications without new local Phase III trials (still Level I Supplement in India)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.3 (p. 140) & NDCT Rules 2019, adding a new therapeutic indication (or biosimilar extrapolation) ALWAYS requires a Level I Supplement (Prior Approval) with clinical/SEC review.',
        if_yes: {
          classification: 'CDSCO Level I — Supplement (Biosimilar Indication Extrapolation)',
          subCode: 'CDSCO PAC/1108 Sec. 4.3 & Similar Biologics 2016 (Extrapolation)',
          filingTier: 'Level I — Supplement (Prior Approval — DCGI & SEC Review)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days DCGI / SEC review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT application & scientific rationale for indication extrapolation (MoA, PK/PD, immunogenicity)',
            'Proof of RBP approval in the target indication (CDSCO / EMA / USFDA)',
            'Updated Indian Package Insert & Risk Management Plan',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.3 (Efficacy — New Indication / Similar Biologics Extrapolation)',
            regulatoryExcerpt:
              'Addition of a therapeutic indication (including extrapolation for Similar Biologics) requires DCGI prior approval under Section 4.3 with scientific/clinical justification.',
            ichReference: 'CDSCO Similar Biologics 2016 & NDCT Rules 2019',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (New Therapeutic Indication — Pivotal Clinical Data)',
          subCode: 'CDSCO PAC/1108 Sec. 4.3 (New Indication — Data 1–4)',
          filingTier: 'Level I — Supplement (Prior Approval — Full Clinical Review)',
          severity: 'prior_approval',
          timeline: '150–180+ calendar days DCGI / SEC evaluation',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'NDCT Form CT-22 / Form 44 equivalent & complete Phase I/II/III clinical study reports (Data 1)',
            'Supporting preclinical pharmacology/toxicology data if applicable (Data 2)',
            'Regulatory approval status in reference countries (EMA/USFDA/UK/Japan) (Data 3) & updated PI (Data 4)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.3 (Efficacy — New Indication, pp. 140–141)',
            regulatoryExcerpt:
              'Addition of a new therapeutic indication requires Level I Supplement approval supported by Data 1–4: Phase I/II/III trials, preclinical rationale, NRA approval status, and revised Prescribing Information.',
            ichReference: 'NDCT Rules 2019 & ICH E3',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the filing ONLY a pediatric/extrapolated indication update (still Type II under C.I.6.a, unless it is an Art. 46 paediatric assessment outcome under C.I.3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 Annex C.I.6.a, adding a new therapeutic indication or modifying an existing approved indication is ALWAYS a Type II variation (and may trigger 1-year data exclusivity extension for significant clinical benefit).',
        if_yes: {
          classification: 'EMA Type II (Biosimilar Extrapolation / Pediatric Indication Addition)',
          subCode: 'EMA C.I.6.a',
          filingTier: 'Type II — New / Extrapolated Therapeutic Indication',
          severity: 'prior_approval',
          timeline: '90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.6.a) & Module 2.5 Clinical Overview',
            'Scientific justification for extrapolation / PIP compliance report (Art. 7/8)',
            'Updated SmPC Section 4.1, 4.2, 5.1, RMP, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.6.a (Addition or Modification of Therapeutic Indication)',
            regulatoryExcerpt:
              'Addition of a new therapeutic indication or modification of an approved indication is classified as a Type II variation (C.I.6.a).',
            ichReference: 'Regulation (EC) No 1234/2008 & CHMP/437/04 Rev. 1',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — New Therapeutic Indication Pivotal Data)',
          subCode: 'EMA C.I.6.a (Full Clinical Efficacy Dossier)',
          filingTier: 'Type II — Major Efficacy Extension (CHMP / PRAC Review)',
          severity: 'prior_approval',
          timeline: '90 calendar days CHMP assessment (up to 6 months if extended clock-stops)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.6.a) & Module 2.5 / 2.7 / Module 5 pivotal Phase III clinical dossier',
            'Environmental Risk Assessment (ERA) / Pediatric Investigation Plan (PIP) compliance check',
            'Updated SmPC Sections 4.1, 4.2, 4.8, 5.1, Annex II, Risk Management Plan, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.6.a',
            regulatoryExcerpt:
              'Any addition of a new therapeutic indication or substantive modification of an approved indication requires a Type II variation and CHMP scientific opinion.',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the filing a 351(k) biosimilar indication extrapolation / uncarving relying on existing Reference Product clinical data rather than new Phase III trials?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(1) and PDUFA/BsUFA, adding a new therapeutic indication or biosimilar extrapolated indication ALWAYS requires a Prior Approval Supplement (PAS — Efficacy Supplement).',
        if_yes: {
          classification: 'USFDA Prior Approval Supplement (PAS — 351(k) Indication Extrapolation)',
          subCode: '21 CFR 601.12(f)(1) — PAS (351(k) Efficacy / Extrapolation)',
          filingTier: 'Prior Approval Supplement (PAS — Efficacy Supplement)',
          severity: 'prior_approval',
          timeline: '180–300 calendar days (6–10 month BsUFA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS Efficacy Supplement) & scientific justification for extrapolation',
            'Analytical/functional MoA & PK comparability cross-reference + patent/exclusivity certification',
            'Annotated and clean 351(k) USPI Section 1 (Indications & Usage) + SPL XML',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) & Scientific Considerations in Demonstrating Biosimilarity',
            sectionClause: '21 CFR 601.12(f)(1) & PHS Act Sec. 351(k)',
            regulatoryExcerpt:
              'Addition of an extrapolated indication to a 351(k) biosimilar USPI requires a Prior Approval Supplement (PAS) with scientific justification for each condition of use.',
            ichReference: '21 CFR 601.12(f)(1) & PHS Act Sec. 351(k)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — New Indication Efficacy Supplement)',
          subCode: '21 CFR 601.12(f)(1) — PAS (PDUFA Efficacy Supplement)',
          filingTier: 'Prior Approval Supplement (PAS — 10-Month PDUFA Efficacy Review)',
          severity: 'prior_approval',
          timeline: '300 calendar days (10 months standard / 6 months Priority Review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS Efficacy Supplement) & PDUFA user-fee verification (Form FDA 3397)',
            'Module 2.5 / 2.7 / Module 5 pivotal clinical efficacy and safety study datasets (CDISC SDTM/ADaM)',
            'PREA pediatric assessment / waiver and updated USPI Sections 1, 2, 6, 14 + SPL XML',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) & PDUFA VII Efficacy Supplement Guidance',
            sectionClause: '21 CFR 601.12(f)(1)',
            regulatoryExcerpt:
              'Addition of a new therapeutic indication or modification of approved Indications and Usage (USPI Section 1) requires submission and approval of a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(f)(1) & 21 CFR 201.57(c)(2)',
          },
        },
      },
    },
  },
  {
    id: 'C.I.6.b',
    code: 'C.I.6.b',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Deletion of an approved therapeutic indication',
    description:
      'Removal/deletion of a previously approved therapeutic indication (or sub-population) from the SmPC, USPI, or Package Insert, distinguishing voluntary commercial/accelerated-approval withdrawals from safety/lack-of-efficacy deletions.',
    keywords: [
      'C.I.6.b',
      'deletion of indication',
      'remove therapeutic indication',
      'withdraw indication',
      'indication deletion',
      'accelerated approval withdrawal',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Commonly triggered when a post-marketing confirmatory oncology Phase III trial fails to confirm accelerated approval benefit or for commercial rationalization.',
      'Recombinant Protein': 'Ensure dosing, preparation, and remaining indications in PI remain internally consistent after deletion.',
      Vaccine: 'Removing an age-group or booster indication requires clear communication to public health immunization schedules.',
      'Cell & Gene Therapy': 'Deleting an indication in CGT requires updating REMS / restricted distribution center eligibility criteria.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the indication deletion strictly voluntary/commercial and NOT triggered by safety concerns or failed confirmatory clinical benefit?',
        conditionTooltip:
          'Voluntary deletion of an indication without safety triggers is reviewed as a Level II Notifiable / Administrative PI update; deletions triggered by safety or failed efficacy require Level I clinical/PV review & DHPL.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Voluntary Indication Deletion)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 (Voluntary PI Indication Deletion)',
          filingTier: 'Level II — Notifiable Change',
          severity: 'moderate',
          timeline: '15–30 calendar days DCGI acknowledgement',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & rationale confirming deletion is non-safety / commercial',
            'Clean and tracked-changes Indian Package Insert removing the indication and associated dosing text',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 & Module 1.2 (Prescribing Information Modification)',
            regulatoryExcerpt:
              'Voluntary deletion of an approved therapeutic indication unrelated to safety or efficacy failure is processed with revised Package Insert documentation.',
            ichReference: 'NDCT Rules 2019',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement / Safety Withdrawal (Safety / Failed Trial)',
          subCode: 'CDSCO PAC/1108 Annexure A Clause 6 / NDCT Rules 2019',
          filingTier: 'Level I — Supplement + Immediate Safety/PV Notification',
          severity: 'prior_approval',
          timeline: 'Immediate PV notification; 60–90 calendar days DCGI clinical review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Immediate notification to DCGI + clinical/confirmatory trial summary explaining unfavorable risk-benefit',
            'Tracked-changes Package Insert, RMP update, and Dear Healthcare Professional Letter (DHPL)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry & NDCT Rules 2019',
            sectionClause: 'Annexure A Clause 6 & Section 4.3 (Safety / Benefit-Risk Withdrawal)',
            regulatoryExcerpt:
              'Deletion of an indication arising from safety findings or failed confirmatory benefit-risk requires immediate CDSCO notification, DHPL communication, and Level I review.',
            ichReference: 'NDCT Rules 2019 & ICH E2E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the indication deletion submitted proactively without conflicting safety/benefit-risk assessment disputes (C.I.6.b Type IB)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 Annex C.I.6.b, deletion of a therapeutic indication is classified as Type IB (note: if deletion is triggered by new safety/clinical data assessment, Type II C.I.4 or Art. 20/31 referral may run concurrently).',
        if_yes: {
          classification: 'EMA Type IB (Deletion of Therapeutic Indication)',
          subCode: 'EMA C.I.6.b',
          filingTier: 'Type IB — Deletion of a Therapeutic Indication',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB C.I.6.b) & Module 1.0 Cover Letter explaining reason for deletion',
            'Clean and tracked-changes SmPC (Sections 4.1, 4.2, 4.8, 5.1) and Package Leaflet',
            'Confirmation of whether any safety/benefit-risk signal prompted the removal',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.6.b (Deletion of a Therapeutic Indication)',
            regulatoryExcerpt:
              'Deletion of a therapeutic indication from the Summary of Product Characteristics and Package Leaflet is classified as a Type IB variation (C.I.6.b).',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
        if_no: {
          classification: 'EMA Type II (Safety / Failed-Trial Indication Deletion Under C.I.4 / Art. 20)',
          subCode: 'EMA C.I.4 / C.I.6.b (With New Clinical/Safety Data)',
          filingTier: 'Type II — Benefit-Risk & Labeling Assessment',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP/PRAC assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II C.I.4) & Module 2.5 Clinical Overview summarizing negative trial/safety data',
            'Updated SmPC, Annex II, Risk Management Plan (RMP), DHPC, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.6.b Note & C.I.4',
            regulatoryExcerpt:
              'Where deletion of a therapeutic indication accompanies submission of new negative clinical or safety data requiring CHMP evaluation, Type II assessment applies.',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the indication deletion strictly an FDA-requested CBE-0 removal OR must all indication deletions under 21 CFR 601.12(f)(1) go through PAS (FDA requires PAS for removing approved Indications & Usage)?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(1) and FDORA Section 3210, removing an approved indication from USPI Section 1 (Indications & Usage) requires a Prior Approval Supplement (PAS) unless FDA specifically directs a CBE-0 safety/accelerated-approval notice.',
        if_yes: {
          classification: 'USFDA CBE-0 (Only When Explicitly Directed by FDA Under 601.12(f)(2)(i)(E))',
          subCode: '21 CFR 601.12(f)(2)(i)(E) — FDA-Directed CBE-0',
          filingTier: 'Changes Being Effected in 0 Days (FDA-Directed Only)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA directive',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & copy of written FDA CBE labeling directive',
            'Annotated and clean USPI + SPL XML removing specified indication text',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(2)(i)(E)',
            sectionClause: '21 CFR 601.12(f)(2)(i)(E)',
            regulatoryExcerpt:
              'Labeling changes requested by FDA in writing to strengthen safety or remove unconfirmed risk exposure may be filed via CBE-0 when explicitly authorized by the Agency.',
            ichReference: '21 CFR 601.12(f)(2)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Deletion of Approved Indication)',
          subCode: '21 CFR 601.12(f)(1) — PAS (Indication Withdrawal)',
          filingTier: 'Prior Approval Supplement (PAS — Labeling)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS Labeling) & clinical/commercial rationale for withdrawing indication',
            'Annotated and clean USPI (Sections 1, 2, 6, 14) + Medication Guide / REMS alignment + SPL XML',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1) & FDORA Accelerated Approval Provisions',
            sectionClause: '21 CFR 601.12(f)(1)',
            regulatoryExcerpt:
              'Deletion of an approved therapeutic indication from USPI Section 1 (Indications and Usage) requires submission and approval of a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(f)(1)',
          },
        },
      },
    },
  },
  {
    id: 'C.I.7.a',
    code: 'C.I.7.a',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Change in or deletion of a pharmaceutical form or route of administration (e.g., IV infusion to Subcutaneous injection)',
    description:
      'Addition/change of pharmaceutical form or route of administration (such as switching or adding Subcutaneous [SC] injection/co-formulated hyaluronidase alongside Intravenous [IV] infusion, or lyophilized powder to liquid solution) vs. simple deletion of an existing pharmaceutical form.',
    keywords: [
      'C.I.7.a',
      'route of administration',
      'pharmaceutical form',
      'dosage form',
      'IV to SC',
      'intravenous to subcutaneous',
      'subcutaneous',
      'line extension',
      'Annex I',
      'deletion of pharmaceutical form',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Transitioning IV mAb to high-concentration SC formulation (often with rHuPH20 or autoinjector) requires viscosity/injection-force CMC, PK bridging, and immunogenicity assessment.',
      'Recombinant Protein': 'Changing lyophilized cake to ready-to-use liquid PFS alters stability, primary CCS, and bioavailability.',
      Vaccine: 'Switching intramuscular (IM) to intradermal (ID) or intranasal route requires clinical immunogenicity & safety bridging trials.',
      'Cell & Gene Therapy': 'Changing intrathecal/intracerebral/IV infusion route in gene therapy fundamentally alters biodistribution, shedding, and safety.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly DELETING an obsolete pharmaceutical form (with no impact on remaining approved forms) rather than adding/changing dosage form or route of administration?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.2.1 (pp. 107–108) & Section 4.3 (p. 141), adding a new dosage form or new route of administration (e.g., IV to SC) requires a Level I Supplement (with stability + clinical/BA bridging); deleting an obsolete form is Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Deletion of Pharmaceutical Form)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 (Deletion of Dosage Form)',
          filingTier: 'Level II — Notifiable Change (Market Discontinuation / PI Cleanup)',
          severity: 'moderate',
          timeline: '15–30 calendar days DCGI notification',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change confirming deletion of specified pharmaceutical form',
            'Updated Package Insert & SmPC removing deleted form while keeping remaining forms intact',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 (Deletion of Approved Dosage Form)',
            regulatoryExcerpt:
              'Discontinuation/deletion of an approved pharmaceutical form where other approved forms remain unaffected is handled via Notifiable Change and updated Package Insert.',
            ichReference: 'NDCT Rules 2019',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (New Dosage Form / New Route of Administration)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.1 & Sec. 4.3 (New Form / Route IV->SC)',
          filingTier: 'Level I — Supplement / New Drug Application (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days DCGI / SEC review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT application + complete Module 3 CMC & 6-month accelerated/real-time stability (Sec. 4.2.1)',
            'PK/PD comparability, local tolerance, and clinical bridging trials for new route (e.g., IV to SC) (Sec. 4.3 Data 1–4)',
            'ICH Q5E comparability report & updated Package Insert + RMP',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (New Dosage Form, pp. 107–108) & Section 4.3 (New Route of Administration, p. 141)',
            regulatoryExcerpt:
              'Addition of a new pharmaceutical form or change in route of administration (such as IV to Subcutaneous) requires Level I prior approval with 6-month stability, preclinical/clinical bridging, and updated PI.',
            ichReference: 'ICH Q5E, ICH Q5C & NDCT Rules 2019',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the variation strictly DELETING an existing pharmaceutical form (EMA C.I.7.a Type IB) rather than ADDING or CHANGING a pharmaceutical form or route of administration (Annex I Line Extension)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, C.I.7.a covers ONLY deletion of a pharmaceutical form (Type IB); adding or changing a pharmaceutical form or route of administration (e.g., IV to SC) is an Annex I Line Extension (evaluated under full MAA/Extension procedure per Sec. 2.4, pp. 14–15).',
        if_yes: {
          classification: 'EMA Type IB (Deletion of a Pharmaceutical Form)',
          subCode: 'EMA C.I.7.a',
          filingTier: 'Type IB — Deletion of Pharmaceutical Form',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB C.I.7.a) & Module 1.0 Cover Letter',
            'Clean and tracked-changes SmPC, Labelling, and Package Leaflet deleting the pharmaceutical form',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.7.a (Deletion of a Pharmaceutical Form)',
            regulatoryExcerpt:
              'Deletion of a pharmaceutical form from the marketing authorization is classified as a Type IB variation under C.I.7.a.',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
        if_no: {
          classification: 'EMA Annex I Line Extension (New Pharmaceutical Form / Route of Administration)',
          subCode: 'EMA Reg. 1234/2008 Annex I Sec. 2(c)/(e) — Line Extension (Sec. 2.4)',
          filingTier: 'Annex I Line Extension (210-Day Full MAA-Equivalent Procedure)',
          severity: 'prior_approval',
          timeline: 'Up to 210 active days CHMP assessment (Line Extension Procedure)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Line Extension Application Form (NOT a simple Type IB/II variation) & full Module 3 DP dossier',
            'ICH Q5E comparability, local tolerance, and Phase I/III PK/efficacy/immunogenicity bridging (e.g., IV vs. SC)',
            'New/updated SmPC, Labelling, Package Leaflet, and Risk Management Plan (RMP)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Section 2.4 (Extensions of Marketing Authorisations — Annex I Sec. 2(c)/(e), pp. 14–15)',
            regulatoryExcerpt:
              'Change or addition of a new pharmaceutical form or change/addition of a new route of administration (e.g., IV to SC) is an Annex I Line Extension evaluated via the initial marketing authorization procedure.',
            ichReference: 'Commission Regulation (EC) No 1234/2008 Annex I & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change strictly DISCONTINUING / DELETING an existing dosage form or presentation from the BLA without altering remaining presentations (Annual Report / labeling cleanup)?',
        conditionTooltip:
          'Under USFDA CMC Guidance & 21 CFR 601.12(f)(1), adding a new dosage form or changing the route of administration (e.g., IV to SC) requires a Prior Approval Supplement (PAS — Efficacy/CMC, or new BLA if distinct); discontinuing a commercial presentation is reported in the Annual Report (with labeling PAS/AR cleanup).',
        if_yes: {
          classification: 'USFDA Annual Report / Labeling Cleanup (Discontinuation of Dosage Form)',
          subCode: '21 CFR 601.12(d) & 601.12(f)(3) (Presentation Discontinuation)',
          filingTier: 'Annual Report (With Drug Shortage Notification Check under 21 CFR 600.82)',
          severity: 'minor',
          timeline: 'Report in next Annual Report (+ 6-month advance notice if sole-source shortage risk)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report notice of discontinued presentation/dosage form + 21 CFR 600.82 shortage check',
            'Updated USPI Section 16 (How Supplied) & SPL XML',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes & 21 CFR 601.12(d)/(f)(3)',
            sectionClause: '21 CFR 601.12(d)/(f)(3) & 21 CFR 600.82',
            regulatoryExcerpt:
              'Discontinuing an approved dosage form or package presentation without modifying remaining active presentations is reported in the Annual Report with How Supplied labeling updates.',
            ichReference: '21 CFR 601.12(d) & 21 CFR 600.82',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — New Dosage Form / Route IV->SC)',
          subCode: '21 CFR 601.12(b) & 601.12(f)(1) — PAS (New Form / Route of Administration)',
          filingTier: 'Prior Approval Supplement (PAS — CMC + Clinical Bridging, 10-Month Review)',
          severity: 'prior_approval',
          timeline: '300 calendar days (10-month PDUFA efficacy/CMC review; or separate BLA if distinct formulation)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & complete Module 3.2.P CMC, formulation, CCS/device, and stability dossier',
            'ICH Q5E analytical comparability + clinical PK, local tolerability, and immunogenicity bridging studies (IV vs. SC)',
            'Updated USPI (Sections 1, 2, 3, 11, 12, 14, 16) + Instructions for Use (IFU) + SPL XML',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(b)/(f)(1) & CMC Postapproval Manufacturing Changes Guidance (June 2021)',
            sectionClause: '21 CFR 601.12(b) & 601.12(f)(1) (New Dosage Form / Route of Administration)',
            regulatoryExcerpt:
              'Adding a new pharmaceutical dosage form or changing the route of administration (e.g., IV infusion to Subcutaneous injection) requires a Prior Approval Supplement (PAS) with full CMC, stability, and clinical bridging data.',
            ichReference: '21 CFR 601.12(b)/(f)(1) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'C.I.7.b',
    code: 'C.I.7.b',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Change in or deletion of a strength (new fill concentration/vial strength vs. strength deletion)',
    description:
      'Addition or change of a biological product strength / fill concentration (e.g., adding a 300 mg/2 mL pre-filled syringe alongside 150 mg/mL vial) versus deletion of an approved strength.',
    keywords: [
      'C.I.7.b',
      'deletion of strength',
      'new strength',
      'change in strength',
      'fill concentration',
      'dosage strength',
      'line extension',
      'Sec. 4.2.1',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Adding a higher-concentration mAb strength (e.g., 100 mg/mL to 150 mg/mL) alters viscosity, opalescence, syringeability, and aggregation kinetics.',
      'Recombinant Protein': 'Verify concentration-dependent self-association, extractable volume, and bioequivalence/PK bridging across new strengths.',
      Vaccine: 'Changing antigen dose/strength per vial (e.g., pediatric half-dose vs. adult full-dose presentation) requires clinical immunogenicity confirmation.',
      'Cell & Gene Therapy': 'Changing vector genome dose strength (vg/mL) or cell dose range directly affects clinical efficacy/toxicity and requires PAS / Line Extension.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly DELETING an approved strength with NO alteration to remaining strengths or manufacturing process?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.2.1 (pp. 108–109), adding a new strength requires a Level I Supplement (with 6-month stability and clinical/BA or waiver justification); deleting an obsolete strength is Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Deletion of Approved Strength)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 (Deletion of Strength)',
          filingTier: 'Level II — Notifiable Change',
          severity: 'moderate',
          timeline: '15–30 calendar days DCGI notification',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change confirming discontinuation of the strength',
            'Tracked-changes Package Insert and carton mock-up removing deleted strength',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 (Deletion of Strength)',
            regulatoryExcerpt:
              'Deletion of a previously approved strength where remaining strengths are unchanged is submitted as a Notifiable Change with updated Package Insert.',
            ichReference: 'NDCT Rules 2019',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Addition / Change of Strength)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.1 (Addition of Strength, pp. 108–109)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & complete Module 3.2.P formulation, fill-finish validation, and CCI data',
            '6-month accelerated and 6-month real-time stability data on new strength (Sec. 4.2.1)',
            'ICH Q5E comparability & clinical PK/bioequivalence bridging (or scientific waiver justification)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Addition of Strength, pp. 108–109)',
            regulatoryExcerpt:
              'Addition of a new strength of a biological product requires a Level I Supplement supported by Module 3 manufacturing validation, 6-month stability data, and clinical/BA data or scientific waiver.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the variation strictly DELETING an existing strength (EMA C.I.7.b Type IB) rather than ADDING or CHANGING a strength (Annex I Line Extension)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, C.I.7.b covers ONLY deletion of a strength (Type IB); adding or changing a strength/potency is an Annex I Line Extension (evaluated under full MAA/Extension procedure per Sec. 2.4, pp. 14–15).',
        if_yes: {
          classification: 'EMA Type IB (Deletion of a Strength)',
          subCode: 'EMA C.I.7.b',
          filingTier: 'Type IB — Deletion of Strength',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB C.I.7.b) & Module 1.0 Cover Letter',
            'Clean and tracked-changes SmPC, Labelling, and Package Leaflet removing the strength',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.7.b (Deletion of a Strength)',
            regulatoryExcerpt:
              'Deletion of a strength from the marketing authorization is classified as a Type IB variation under C.I.7.b.',
            ichReference: 'Regulation (EC) No 1234/2008',
          },
        },
        if_no: {
          classification: 'EMA Annex I Line Extension (Addition or Change of Strength)',
          subCode: 'EMA Reg. 1234/2008 Annex I Sec. 2(b) — Line Extension (Sec. 2.4)',
          filingTier: 'Annex I Line Extension (Full Extension Assessment Procedure)',
          severity: 'prior_approval',
          timeline: 'Up to 210 active days CHMP assessment (Line Extension Procedure)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Line Extension Application Form & complete Module 3.2.P DP data for new strength',
            'ICH Q5E comparability, stability (6 months), and clinical PK/biowaiver justification',
            'New/updated SmPC, Labelling, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Section 2.4 (Extensions of Marketing Authorisations — Annex I Sec. 2(b), pp. 14–15)',
            regulatoryExcerpt:
              'Change or addition of a new strength/potency is an Annex I Line Extension requiring evaluation via the full marketing authorization extension procedure.',
            ichReference: 'Commission Regulation (EC) No 1234/2008 Annex I & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change strictly DISCONTINUING / DELETING an existing strength from the BLA without altering remaining strengths (Annual Report + 21 CFR 600.82 shortage check)?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) & 21 CFR 601.12, adding a new strength or changing protein concentration/fill strength requires a Prior Approval Supplement (PAS); discontinuing a strength is reported in the Annual Report.',
        if_yes: {
          classification: 'USFDA Annual Report (Discontinuation of Approved Strength)',
          subCode: '21 CFR 601.12(d) & 601.12(f)(3) (Strength Discontinuation)',
          filingTier: 'Annual Report (With Drug Shortage Check under 21 CFR 600.82)',
          severity: 'minor',
          timeline: 'Report in next Annual Report (+ 6-month advance notice if sole-source shortage risk)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report notification of discontinued strength + 21 CFR 600.82 shortage confirmation',
            'Updated USPI Section 3 (Dosage Forms and Strengths) / Section 16 (How Supplied) + SPL XML',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes & 21 CFR 601.12(d)',
            sectionClause: '21 CFR 601.12(d) & 21 CFR 600.82',
            regulatoryExcerpt:
              'Discontinuing an approved product strength or container fill presentation without modifying remaining strengths is reportable in an Annual Report.',
            ichReference: '21 CFR 601.12(d) & 21 CFR 600.82',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Addition / Change of Strength)',
          subCode: '21 CFR 601.12(b) & 601.12(f)(1) — PAS (New Strength / Concentration)',
          filingTier: 'Prior Approval Supplement (PAS — CMC + Labeling)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review; 10 months if clinical PK needed)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.P (composition, validation, CCI, and 6-month stability)',
            'ICH Q5E comparability & human-factors/medication-error risk assessment (distinctive carton colors/strength)',
            'Updated USPI Sections 2, 3, 11, 16 + container/carton mock-ups + SPL XML',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P (New Strength) & 21 CFR 601.12(b)/(f)(1)',
            regulatoryExcerpt:
              'Addition of a new strength or change in nominal concentration/total content per container requires a Prior Approval Supplement (PAS) with stability, comparability, and labeling evaluation.',
            ichReference: '21 CFR 601.12(b)/(f)(1) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'C.I.z',
    code: 'C.I.z',
    section: 'C.I',
    sectionTitle: 'Clinical, Safety & Biosimilar Labeling',
    title: 'Artwork: Changes to Patient Information Leaflet (PIL), carton mock-ups, or barcode/serialization artwork without clinical impact',
    description:
      'Editorial, graphical, layout, QR code, 2D GS1 serialization barcode, or non-clinical Patient Information Leaflet (PIL) / carton mock-up artwork updates that do NOT alter the approved SmPC, USPI clinical text, strength, or safety warnings.',
    keywords: [
      'C.I.z',
      'Artwork',
      'PIL',
      'Patient Information Leaflet',
      'carton mock-up',
      'mockup',
      'barcode',
      'serialization',
      'Art. 61(3)',
      'Article 61(3)',
      '21 CFR 601.12(f)(3)',
    ],
    cmcImpact: 'Clinical, Safety & Labeling',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Verify carton differentiation (color coding, Tall Man lettering) to prevent medication mix-ups across mAb strengths and biosimilars.',
      'Recombinant Protein': 'Ensure Instructions for Use (IFU) illustrations for pens/PFS remain crystal-clear and user-tested after layout changes.',
      Vaccine: 'Confirm 2D barcode / serialization compliance (GS1 / DSCSA / EU FMD) and Vaccine Vial Monitor (VVM) readability.',
      'Cell & Gene Therapy': 'Verify cryogenic label adhesive legibility and chain-of-identity (COI) barcode scanning under LN2 storage.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are the PIL / carton artwork / serialization barcode updates strictly non-clinical editorial/layout changes complying with Drug Rules Rule 96 with NO change to approved PI text, strength, or storage conditions?',
        conditionTooltip:
          'Under CDSCO PAC/1108 & Drugs Rules Rule 96, pure artwork/barcode/serialization layout updates that do not alter approved PI clinical/storage claims qualify as Level III Annual Notification (or Level II Notifiable Change if readability/brand-layout changes materially).',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Non-Clinical Artwork / Serialization)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.3 / Drugs Rules Rule 96 (Artwork / Barcode)',
          filingTier: 'Level III — Annual Notification (Notify & Implement)',
          severity: 'minor',
          timeline: 'Annual Notification (specimen labels ready within 15 days)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Comparison of current vs. revised carton/vial/PIL mock-ups confirming 100% Rule 96 compliance',
            'Declaration confirming zero changes to approved PI text, safety warnings, strength, or storage conditions',
            'Barcode/serialization grade verification summary (if applicable)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.3 (Level III Annual Notification) & Drugs Rules Rule 96',
            regulatoryExcerpt:
              'Editorial, graphical, or serialization barcode updates to outer/inner packaging artwork and PIL that do not alter approved prescribing text, strength, or storage statements are reported via Annual Notification.',
            ichReference: 'Drugs and Cosmetics Rules Rule 96',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Substantive PIL / Readability / Text Change)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 (Substantive Artwork / PIL Modification)',
          filingTier: 'Level II — Notifiable Change',
          severity: 'moderate',
          timeline: '15–30 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & annotated mock-ups / PIL',
            'Readability or medication-error risk assessment justifying revised text/graphics',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 (Level II Notifiable Change)',
            regulatoryExcerpt:
              'Artwork or PIL modifications that materially alter instructional diagrams, brand presentation, or textual statements require Level II Notifiable Change review.',
            ichReference: 'NDCT Rules 2019',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the PIL / carton mock-up / serialization change NOT connected with the Summary of Product Characteristics (SmPC) and free of clinical/safety impact (Article 61(3) Notification)?',
        conditionTooltip:
          'Under EMA Variations Guideline (2013/C 223/01, p. 5) & Directive 2001/83/EC Art. 61(3), changes to Labelling or Package Leaflet NOT connected with the SmPC are submitted as an Art. 61(3) Notification (90-day tacit acceptance); if connected with SmPC or clinical readability, Type IB (C.I.z) applies.',
        if_yes: {
          classification: 'EMA Article 61(3) Notification (PIL / Mock-Up / Barcode Not Connected With SmPC)',
          subCode: 'EMA Directive 2001/83/EC Art. 61(3) Notification',
          filingTier: 'Article 61(3) Notification (90-Day Tacit Acceptance)',
          severity: 'minor',
          timeline: '90 calendar days tacit acceptance (implement if EMA raises no objection)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Article 61(3) Notification cover letter & QRD/mock-up checklist',
            'Clean and tracked-changes Package Leaflet and/or outer carton/vial mock-ups',
            'Confirmation that SmPC text and safety/clinical meaning remain completely unchanged',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Chapter I / Procedural Scope (p. 5 — Article 61(3) Notifications)',
            regulatoryExcerpt:
              'Changes to an aspect of the labelling or package leaflet not connected with the Summary of Product Characteristics do not fall under the Variations Regulation and are notified under Article 61(3) of Directive 2001/83/EC (90 days).',
            ichReference: 'Directive 2001/83/EC Art. 61(3) & EMA QRD Template',
          },
        },
        if_no: {
          classification: 'EMA Type IB (C.I.z — Artwork / PIL Update Connected With SmPC / Readability)',
          subCode: 'EMA C.I.z (Type IB)',
          filingTier: 'Type IB — Other Labeling / PIL Variation Connected With SmPC',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB C.I.z) & Module 1.3.1 / 1.3.2 clean and tracked-changes PI + mock-ups',
            'User readability bridging report (if IFU/PIL layout impacts patient comprehension)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section C.I.z (Type IB — Default Safety/Labeling Variation)',
            regulatoryExcerpt:
              'Labelling or Package Leaflet updates connected with the SmPC or requiring evaluation of patient comprehension/readability are processed as Type IB under C.I.z.',
            ichReference: 'Regulation (EC) No 1234/2008 & EMA Readability Guideline',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the artwork / barcode / DSCSA serialization / editorial update strictly minor without altering USPI safety, efficacy, strength, or Medication Guide instructions (21 CFR 601.12(f)(3))?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(3) and USFDA CMC Guidance (June 2021), editorial labeling edits, DSCSA 2D barcode/serialization additions, and minor carton graphic updates with unchanged clinical content qualify for Annual Report; substantive IFU/prominence changes require CBE-0 or PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (Editorial / Artwork / DSCSA Serialization)',
          subCode: '21 CFR 601.12(f)(3) — Annual Report (Minor Labeling / Artwork)',
          filingTier: 'Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Implement immediately; report in next BLA Annual Report (with updated SPL)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annotated and clean carton/container labels & SPL XML included in BLA Annual Report',
            'Confirmation of DSCSA 2D DataMatrix barcode compliance and unchanged clinical/safety text',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(3) (Labeling Changes — Annual Report)',
            sectionClause: '21 CFR 601.12(f)(3)(i) (Editorial / Graphical / Barcode Updates)',
            regulatoryExcerpt:
              'Minor editorial corrections, corporate logo/color updates, and DSCSA barcode/serialization additions that do not change substantive clinical, safety, or dosing information are reportable in an Annual Report.',
            ichReference: '21 CFR 601.12(f)(3) & DSCSA',
          },
        },
        if_no: {
          classification: 'USFDA CBE-0 / PAS (Substantive Carton Prominence / IFU Layout Change)',
          subCode: '21 CFR 601.12(f)(2) CBE-0 or 601.12(f)(1) PAS',
          filingTier: 'CBE-0 (Prominent Safety Highlight) or PAS (Substantive IFU / Graphic Redesign)',
          severity: 'prior_approval',
          timeline: 'Immediate (CBE-0) or 120–180 calendar days (PAS)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h & annotated carton/vial/IFU mock-ups + SPL XML',
            'Human factors / medication-error assessment if Instructions for Use (IFU) or strength prominence changed',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA 21 CFR 601.12(f)(1)/(2) & FDA Safety Considerations for Container Labels and Carton Labeling',
            sectionClause: '21 CFR 601.12(f)(1) & (f)(2)',
            regulatoryExcerpt:
              'Artwork or labeling redesigns affecting strength prominence, route differentiation, or Instructions for Use comprehension require CBE-0 (if safety-strengthening) or PAS review.',
            ichReference: '21 CFR 601.12(f)(1)–(2)',
          },
        },
      },
    },
  },
];
