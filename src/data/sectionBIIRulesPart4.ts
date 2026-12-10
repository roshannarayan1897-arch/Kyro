import { BiologicRule } from '../types/regulatory';

export const SECTION_BII_RULES_PART_4: BiologicRule[] = [
  {
    id: 'B.II.f.1.a.1',
    code: 'B.II.f.1.a.1',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Reduction of DP shelf-life (as packaged for sale, or after first opening / reconstitution)',
    description:
      'Shortening/reduction of the approved finished Drug Product shelf-life as packaged for sale (or in-use period after first opening/reconstitution), distinguishing non-OOS operational reductions from OOS stability-failure reductions.',
    keywords: [
      'B.II.f.1.a.1',
      'B.II.f.1.a.2',
      'B.II.f.1.a.3',
      'reduction of DP shelf-life',
      'shorten DP expiry',
      'DP shelf life reduction',
      'as packaged for sale',
      '3.2.P.8',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Check subvisible particles, HMW aggregates, and potency trends across commercial lots before reducing DP shelf-life; assess market recall vs. prospective lot labelling.',
      'Recombinant Protein': 'Verify whether oxidation or clipping kinetics triggered the shelf-life reduction and evaluate marketed batches.',
      Vaccine: 'Confirm national immunization / cold-chain distribution expiry margins remain viable if DP shelf-life is shortened.',
      'Cell & Gene Therapy': 'Shortening ultra-low-temperature CGT product expiry due to viability/transduction loss requires immediate regulatory consultation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the DP shelf-life reduction NOT caused by an unexpected stability failure, OOS trend, or manufacturing defect (Conditions 1 & 5 under PAC/1108 Sec. 4.2.7.1)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.2.7.1, reducing DP shelf-life not caused by stability concerns is Level II Notifiable Change; reductions driven by OOS stability failures require Level I Supplement and quality investigation.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Proactive DP Shelf-Life Reduction)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7.1 (Cond. 1, 5)',
          filingTier: 'Level II — Notifiable Change (Moderate)',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.8.1 and product labelling/SmPC',
            'Declaration confirming reduction is NOT triggered by unexpected stability/OOS events',
            'Summary of approved ongoing DP stability data supporting the shortened expiry',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7.1 (Reduction of DP Shelf-Life — Conditions 1 & 5)',
            regulatoryExcerpt:
              'Reduction of Drug Product shelf-life not resulting from unexpected events during manufacture or stability concerns is evaluated as a Level II Notifiable Change.',
            ichReference: 'ICH Q5C & ICH Q1A(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (OOS / Stability-Driven DP Reduction)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7.1 (Outside Conditions — OOS)',
          filingTier: 'Level I — Supplement (Prior Approval + Marketed Lot Assessment)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review (+ rapid defect alert if distributed lots impacted)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & full OOS stability root-cause investigation',
            'Risk assessment of marketed/distributed batches and recall/CAPA plan if needed',
            'Updated Module 3.2.P.8.1, 3.2.P.8.3, and revised Package Insert / carton expiry',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7.1 (Reduction Outside Conditions)',
            regulatoryExcerpt:
              'Reduction of DP shelf-life arising from stability failures or OOS trends requires root-cause analysis, distributed batch risk evaluation, and Level I Supplement review.',
            ichReference: 'ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the DP shelf-life reduction NOT a consequence of unexpected events during manufacture or because of stability concerns (B.II.f.1.a.1 Condition 1)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.f.1.a.1, reducing DP shelf-life (as packaged for sale) is Type IA_IN (immediate notification) provided Condition 1 is met; stability-concern reductions require Type IB / Type II.',
        if_yes: {
          classification: 'EMA Type IA_IN (Immediate Notification — Non-OOS DP Shelf-Life Reduction)',
          subCode: 'EMA B.II.f.1.a.1 (Cond. 1 Met)',
          filingTier: 'Type IA_IN — Immediate Notification (SmPC Sec. 6.3 Update)',
          severity: 'minor',
          timeline: 'Implement & notify immediately upon change (IA_IN)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA_IN B.II.f.1.a.1) & updated SmPC Section 6.3 / Labelling / PL',
            'Updated Module 3.2.P.8.1 specifying revised shelf-life',
            'Signed confirmation that reduction is not due to unexpected manufacturing events or stability concerns',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.a.1 (Condition 1)',
            regulatoryExcerpt:
              'Reduction of the shelf life of the finished product as packaged for sale is classified as Type IA_IN provided the change is not a consequence of unexpected events during manufacture or because of stability concerns.',
            ichReference: 'ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Stability-Concern / OOS-Driven DP Shelf-Life Reduction)',
          subCode: 'EMA B.II.f.1.z (Type II — Stability / Safety Impact)',
          filingTier: 'Type II — Major Quality/Stability Investigation Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (+ Rapid Alert if marketed batches affected)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.II.f.1.z) & Module 2.3 Quality Overall Summary',
            'Complete OOS stability investigation, statistical degradation modeling, and batch disposition impact',
            'Updated SmPC Section 6.3, Labelling, and Module 3.2.P.8.3 stability data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.a.1 Condition 1 & B.II.f.1.z',
            regulatoryExcerpt:
              'Where DP shelf-life reduction is triggered by stability concerns or manufacturing deviations, Condition 1 of B.II.f.1.a.1 is not met and formal Type IB/Type II scientific review is mandatory.',
            ichReference: 'ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the DP expiration dating reduction occur with NO relaxation of acceptance criteria (and NOT involving an ultra-short Cell & Gene Therapy dating period)?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) p. 49, shortening the DP expiration dating period without relaxing acceptance criteria is CBE-0 under 21 CFR 601.12(c)(5); OOS-driven or CGT shelf-life reductions require PAS / Agency consultation.',
        if_yes: {
          classification: 'USFDA CBE-0 (Shortening DP Expiration Dating Period)',
          subCode: '21 CFR 601.12(c)(5) — CBE-0 (Sec. 3.2.P.8)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & updated Module 3.2.P.8.1 / carton & container labels',
            'Confirmation that all release and shelf-life acceptance criteria remain unchanged or tightened',
            'Updated DP stability summary supporting the shortened expiration dating',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Appendix (Examples — Stability: Shortening DP Expiration Dating)',
            regulatoryExcerpt:
              'Shortening the Drug Product expiration dating period without relaxing acceptance criteria is reportable as CBE-0 under 21 CFR 601.12(c)(5).',
            ichReference: '21 CFR 601.12(c)(5) & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA PAS / Agency Consultation (OOS / CGT Shelf-Life Reduction)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.P.8)',
          filingTier: 'Prior Approval Supplement (PAS) + BPDR Evaluation',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review) + immediate BPDR assessment if distributed',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & Biological Product Deviation Report (21 CFR 600.14) evaluation',
            'Root-cause stability investigation and risk assessment for distributed DP lots',
            'Revised Module 3.2.P.8 stability reports and USPI / carton labelling updates',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P.8 (Stability — OOS / Acceptance Criteria Impact)',
            regulatoryExcerpt:
              'Reductions in DP dating period associated with OOS stability trends, widened specifications, or critical CGT products require PAS review and direct Agency coordination.',
            ichReference: '21 CFR 601.12(b) & 21 CFR 600.14',
          },
        },
      },
    },
  },
  {
    id: 'B.II.f.1.b.1',
    code: 'B.II.f.1.b.1',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Extension of DP shelf-life (as packaged for sale, real-time data per protocol vs. extrapolated)',
    description:
      'Extension of the finished Drug Product shelf-life as packaged for sale supported by completed real-time stability data strictly in accordance with the approved stability protocol versus unapproved/extrapolated stability data.',
    keywords: [
      'B.II.f.1.b.1',
      'B.II.f.1.b.4',
      'B.II.f.1.b.5',
      'extension of DP shelf-life',
      'extend DP shelf life',
      'finished product shelf-life',
      'real-time stability',
      'approved stability protocol',
      '3.2.P.8',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'ICH Q5C mandates real-time stability data at the proposed expiry across >=3 representative commercial/production lots; accelerated data alone cannot justify extension.',
      'Recombinant Protein': 'Verify potency, SEC-HPLC monomer purity, subvisible particulates (USP <787>/<788>), and CCI at the extended timepoint.',
      Vaccine: 'Confirm potency, adjuvant adsorption, and container closure integrity through the full extended shelf-life.',
      'Cell & Gene Therapy': 'Verify vector titer, infectivity, and cryopreservation bag seal integrity across extended storage.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the DP shelf-life extension backed by full real-time data on >=3 commercial batches per an approved protocol, with unchanged CCS/storage conditions and initial approved shelf-life >=24 months (Cond. 1,2,3,5,6)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.2.7.1, real-time DP shelf-life extensions meeting Conditions 1,2,3,5,6 are Level III Annual Notification; extensions with <3 production lots or ICH Q1E extrapolation require Level II Notifiable Change / Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Real-Time Data Per Protocol)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7.1 (Cond. 1, 2, 3, 5, 6)',
          filingTier: 'Level III — Annual Notification (Notify & Implement)',
          severity: 'minor',
          timeline: 'Annual Notification (stability report ready within 15 days)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Updated Module 3.2.P.8.1 & 3.2.P.8.3 real-time DP stability tables (>=3 commercial lots)',
            'Cross-reference to approved stability protocol (no CCS or storage condition changes)',
            'Updated Package Insert / carton expiry text for notification archive',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7.1 (Extension of DP Shelf-Life — Conditions 1, 2, 3, 5, 6)',
            regulatoryExcerpt:
              'Extension of Drug Product shelf-life backed by full real-time stability data on at least three production batches per the approved protocol without CCS or storage condition changes is a Level III Annual Notification.',
            ichReference: 'ICH Q5C',
          },
        },
        if_no: {
          classification: 'CDSCO Level II Notifiable / Level I Supplement (<3 Lots or Extrapolated)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7.1 (Cond. 1, 4, 5, 6 / Outside Cond.)',
          filingTier: 'Level II Notifiable Change or Level I Supplement (Prior Approval)',
          severity: 'prior_approval',
          timeline: '15-day opinion (Level II) / 90–120 calendar days DCGI review (Level I)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.P.8.1 / 3.2.P.8.3 stability reports',
            'Scientific justification for <3 production batches, modified protocol, or extrapolation',
            'Updated post-approval commitment to complete real-time commercial lot stability',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7.1 (Conditions 1, 4, 5, 6 & Outside Conditions)',
            regulatoryExcerpt:
              'DP shelf-life extensions relying on fewer than three commercial batches, non-protocol data, or extrapolation require Level II Notifiable Change or Level I Supplement review.',
            ichReference: 'ICH Q5C & ICH Q1E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the biological DP shelf-life extension supported by full real-time stability data generated strictly per an EMA-approved stability protocol (B.II.f.1.b.1 / B.II.f.1.b.5)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, biological DP shelf-life extension supported by real-time data per an approved protocol is Type IB (B.II.f.1.b.1 / B.II.f.1.b.5); biological DP extensions NOT per an approved protocol (or extrapolated) require Type II (B.II.f.1.c / B.II.f.1.b.4).',
        if_yes: {
          classification: 'EMA Type IB (Real-Time Data Per Approved Stability Protocol)',
          subCode: 'EMA B.II.f.1.b.1 / B.II.f.1.b.5',
          filingTier: 'Type IB — Extension of Biological DP Shelf-Life (Protocol-Backed)',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.II.f.1.b.1 / B.II.f.1.b.5) & updated SmPC Section 6.3 / PL',
            'Updated Module 3.2.P.8.1 & 3.2.P.8.3 with completed real-time stability data',
            'Confirmation that all testing followed the approved post-approval stability protocol',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.b.1 & B.II.f.1.b.5 (Biological DP Per Approved Protocol)',
            regulatoryExcerpt:
              'Extension of the shelf-life of a biological/immunological finished product supported by real-time data in accordance with an approved stability protocol is classified as Type IB.',
            ichReference: 'ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — Not Per Approved Protocol / Extrapolated)',
          subCode: 'EMA B.II.f.1.c / B.II.f.1.b.4 (Type II)',
          filingTier: 'Type II — Major Stability Review for Biological Finished Product',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.II.f.1.c / B.II.f.1.b.4) & Module 2.3 Quality Overall Summary',
            'Full Module 3.2.P.8.3 stability dossier and scientific justification for non-protocol design',
            'Updated SmPC Section 6.3, Labelling, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.b.4 & B.II.f.1.c (Biological Product Not Per Approved Protocol)',
            regulatoryExcerpt:
              'Extension of shelf-life or change in storage conditions of a biological/immunological medicinal product not in accordance with an approved stability protocol requires a Type II variation.',
            ichReference: 'ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the DP expiration dating extension fully supported by completed real-time commercial-lot data generated strictly per an FDA-approved stability protocol?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) Section 3.2.P.8, extending DP expiration dating per an approved stability protocol using full real-time commercial data is Annual Report; extensions without an approved protocol or via extrapolation require PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (DP Expiration Extension Per Approved Protocol)',
          subCode: '21 CFR 601.12(d) — Annual Report (Sec. 3.2.P.8)',
          filingTier: 'Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Implement upon protocol completion; report in next BLA Annual Report',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Updated Module 3.2.P.8.1 & 3.2.P.8.3 real-time commercial batch data in BLA Annual Report',
            'Reference to FDA-approved post-approval stability protocol and date of approval',
            'Updated carton/container label dating period notation',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P.8 (Stability — Expiration Dating Extension Per Approved Protocol)',
            regulatoryExcerpt:
              'Extension of the DP expiration dating period based on real-time stability data from commercial batches generated under an approved stability protocol is reportable in an Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Unapproved Protocol / Extrapolated)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.P.8)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & complete Module 3.2.P.8 stability reports',
            'Justification for protocol deviations, supportive batches, or statistical extrapolation',
            'Updated USPI / carton labelling and Module 3.2.P.8.2 stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P.8 (Stability — Extension Without Approved Protocol)',
            regulatoryExcerpt:
              'Extension of DP expiration dating not supported by real-time commercial data under an approved stability protocol requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.II.f.1.c',
    code: 'B.II.f.1.c',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Extension of in-use shelf-life after reconstitution, dilution, or first opening',
    description:
      'Extension of finished Drug Product in-use stability / hold duration after reconstitution, IV infusion bag dilution, or first needle puncture of a multi-dose vial (covering EMA B.II.f.1.b.2/b.3 and biological non-protocol check under B.II.f.1.c).',
    keywords: [
      'B.II.f.1.c',
      'B.II.f.1.b.2',
      'B.II.f.1.b.3',
      'in-use shelf-life',
      'in use shelf life',
      'after reconstitution',
      'after dilution',
      'after first opening',
      'multi-dose',
      'IV bag compatibility',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Diluted IV bag stability (0.9% NaCl or 5% Dextrose, PVC/polyolefin bags) must confirm surfactant dilution does not cause agitation aggregation or adsorption, plus microbial challenge.',
      'Recombinant Protein': 'Verify reconstituted protein stability, pH, particulates, and antimicrobial preservative effectiveness (USP <51> / Ph. Eur. 5.1.3) if multi-dose.',
      Vaccine: 'Multi-dose vial open-vial policy / post-reconstitution stability requires microbial challenge and potency verification.',
      'Cell & Gene Therapy': 'Post-thaw / post-dilution infusion bag hold window directly governs clinical viability and endotoxin/sterility risk.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the extended in-use shelf-life supported by real-time chemical, physical, and microbiological stability data generated strictly per an approved in-use protocol without altering diluent or formulation?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.2.7, extending post-reconstitution/dilution or multi-dose in-use shelf-life updates the Package Insert/SmPC and generally requires Level II Notifiable Change (if protocol-backed) or Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Protocol-Backed In-Use Extension)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7.1 / Sec. 4.2.7.2 (In-Use Stability)',
          filingTier: 'Level II — Notifiable Change (PI Section Update)',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.8.3 in-use stability report',
            'Microbiological / antimicrobial effectiveness (AET) & physico-chemical data across worst-case dilution/age',
            'Tracked-changes Package Insert specifying extended reconstitution/dilution hold window',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7 (DP Stability — In-Use / Post-Reconstitution Stability)',
            regulatoryExcerpt:
              'Extension of in-use stability after reconstitution or dilution supported by approved-protocol real-time physico-chemical and microbiological data is submitted for Level II review with updated Package Insert instructions.',
            ichReference: 'ICH Q5C & CPMP/QWP/2934/99 (In-Use Stability)',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Prior Approval — Unapproved / New Diluent In-Use)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7 (Outside Conditions / Clinical Hold Extension)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & complete Module 3.2.P.8.3 / 3.2.P.2.6 compatibility dossier',
            'End-of-shelf-life vial testing across minimum/maximum clinical infusion concentrations and bag materials',
            'Sterility / bioburden challenge data & revised Prescribing Information',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7 & Section 4.2.1 (In-Use / Administration Compatibility)',
            regulatoryExcerpt:
              'In-use shelf-life extensions outside an approved protocol or involving new infusion bags/diluents require comprehensive compatibility and microbial stability data via a Level I Supplement.',
            ichReference: 'ICH Q5C & ICH Q8(R2)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the extended in-use / post-reconstitution / post-dilution shelf-life supported by real-time studies per an approved protocol (B.II.f.1.b.2 / B.II.f.1.b.3) rather than non-protocol biological stability changes (B.II.f.1.c)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, extending DP shelf-life after first opening (B.II.f.1.b.2) or after dilution/reconstitution (B.II.f.1.b.3) with real-time data is Type IB; biological DP stability/storage changes NOT per an approved protocol fall under B.II.f.1.c (Type II).',
        if_yes: {
          classification: 'EMA Type IB (In-Use Extension After First Opening / Reconstitution / Dilution)',
          subCode: 'EMA B.II.f.1.b.2 / B.II.f.1.b.3',
          filingTier: 'Type IB — In-Use Stability Extension (SmPC Sec. 6.3 Update)',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.II.f.1.b.2 or B.II.f.1.b.3) & updated SmPC Section 6.3 / 6.6 / PL',
            'Real-time in-use physico-chemical, biological potency, and microbial challenge data on aged batches',
            'Compatibility summary across approved infusion bags, tubing, and diluents',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.b.2 (First Opening) & B.II.f.1.b.3 (Dilution/Reconstitution)',
            regulatoryExcerpt:
              'Extension of shelf-life of the finished product after first opening or after dilution/reconstitution supported by real-time stability data is classified as Type IB.',
            ichReference: 'CPMP/QWP/2934/99 & ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Biological DP Stability/Storage Not Per Approved Protocol)',
          subCode: 'EMA B.II.f.1.c',
          filingTier: 'Type II — Biological Finished Product Stability / In-Use Review',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.II.f.1.c) & Module 2.3 Quality Overall Summary',
            'Full Module 3.2.P.8.3 in-use compatibility, particulate, potency, and sterility/AET report',
            'Updated SmPC Sections 4.2, 6.3, 6.6 and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.c (Biological/Immunological FP Not Per Approved Protocol)',
            regulatoryExcerpt:
              'Shelf-life extensions or storage condition modifications for a biological/immunological finished product not in accordance with an approved stability protocol are classified under B.II.f.1.c as Type II.',
            ichReference: 'ICH Q5C & CPMP/QWP/2934/99',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the extended in-use / post-reconstitution hold period strictly executed under an FDA-approved in-use stability protocol AND does NOT alter USPI Dosage & Administration instructions?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) Section 3.2.P.8 & 21 CFR 601.12(f)(1), extending in-use hold time almost always modifies USPI Section 2 (Dosage & Administration) or Section 16, requiring a PAS (or CBE-30/AR only if solely confirming an already-approved CP/protocol).',
        if_yes: {
          classification: 'USFDA CBE-30 / Annual Report (Protocol-Executed Without USPI Clinical Change)',
          subCode: '21 CFR 601.12(c) / 601.12(d) (Sec. 3.2.P.8 In-Use Protocol)',
          filingTier: 'CBE-30 or Annual Report (Approved Protocol Implementation)',
          severity: 'moderate',
          timeline: '30 days (CBE-30) or Annual Report per approved protocol',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h citing approved in-use stability protocol',
            'Module 3.2.P.8.3 physico-chemical and microbial challenge stability report',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P.8 (Stability — Approved Protocol Execution)',
            regulatoryExcerpt:
              'Stability data updates executed strictly under an approved stability protocol without substantive USPI administration changes may utilize the reduced protocol reporting category.',
            ichReference: '21 CFR 601.12(d) & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — USPI In-Use Hold Extension)',
          subCode: '21 CFR 601.12(b) & 601.12(f)(1) — PAS (Sec. 3.2.P.8 / USPI Sec. 2)',
          filingTier: 'Prior Approval Supplement (PAS — CMC + Labeling)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & redlined/clean USPI Section 2 (Dosage & Administration) and Section 16',
            'End-of-expiry DP in-use stability & infusion bag/diluent compatibility report (Module 3.2.P.2.6 / 3.2.P.8.3)',
            'Microbial growth / container-closure puncture challenge study justifying extended hold window',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P.8 (In-Use Stability) & 21 CFR 601.12(f)(1)',
            regulatoryExcerpt:
              'Extending post-reconstitution, post-dilution, or multi-dose in-use storage periods modifies approved USPI Dosage and Administration / Storage instructions and requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b)/(f)(1) & USP <797>/<51>',
          },
        },
      },
    },
  },
  {
    id: 'B.II.f.1.d',
    code: 'B.II.f.1.d',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in DP storage conditions (e.g., 2–8°C refrigerated to controlled room temperature)',
    description:
      'Modification or relaxation of finished Drug Product labelled storage conditions (e.g., adding up to 25°C controlled room-temperature allowance, removing "Do not freeze", or extending commercial cold-chain excursion tolerances).',
    keywords: [
      'B.II.f.1.d',
      'B.II.f.1.c',
      'DP storage conditions',
      '2-8 to room temperature',
      '2–8°C to 25°C',
      'controlled room temperature',
      'labelled storage',
      'excursion allowance',
      '3.2.P.8',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Adding a limited room-temperature allowance (e.g., up to 14 days at <=25°C within shelf-life) requires sequential end-of-shelf-life thermal cycling stability data across all CQAs.',
      'Recombinant Protein': 'Monitor deamidation, aggregation, and bioassay potency at 25°C/60% RH following 2–8°C storage.',
      Vaccine: 'Vaccine Controlled Temperature Chain (CTC) / ambient storage claims require WHO/regulatory thermal degradation and clinical immunogenicity/potency retention evidence.',
      'Cell & Gene Therapy': 'Transitioning CGT DP from cryogenic LN2 to -80°C or 2–8°C substantially alters product viability and requires full comparability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change limited to tightening storage temperature limits (or adding a storage condition strictly per an approved stability protocol without relaxing labelled expiry limits)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.2.7.2, tightening DP storage temperature is Level III Annual Notification, adding a validated condition is Level II Notifiable Change, and relaxing storage (e.g., 2–8°C to room temperature) without approved protocol requires Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Protocol-Validated Storage Addition)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7.2 (Cond. 1)',
          filingTier: 'Level II — Notifiable Change',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.8.1 / 3.2.P.8.3',
            'Real-time & thermal-cycling stability data supporting the additional validated storage condition',
            'Tracked-changes Package Insert and carton label storage statements',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7.2 (DP Labelled Storage Conditions — Cond. 1)',
            regulatoryExcerpt:
              'Addition of a validated DP storage condition or modification of cautionary storage statements backed by approved stability protocol data is classified as Level II Notifiable Change.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Prior Approval — Relaxed 2–8°C to Room Temp)',
          subCode: 'CDSCO PAC/1108 Sec. 4.2.7.2 (Outside Conditions)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & complete Module 3.2.P.8.3 comparative thermal stability dossier',
            'Sequential 2–8°C followed by 25°C/30°C end-of-shelf-life stability studies across >=3 lots',
            'Updated Package Insert, carton labelling, and cold-chain shipping validation report',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.7.2 (Storage Condition Relaxation Outside Conditions)',
            regulatoryExcerpt:
              'Relaxation of approved DP storage conditions (such as shifting from refrigerated 2–8°C to controlled room temperature) requires comprehensive real-time and thermal-cycling stability data via Level I Supplement.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the DP storage condition change supported by stability studies conducted strictly in accordance with an EMA-approved stability protocol (B.II.f.1.d)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, changing DP storage conditions per an approved stability protocol is Type IB (B.II.f.1.d); for biological/immunological products NOT per an approved stability protocol, Type II (B.II.f.1.c) applies.',
        if_yes: {
          classification: 'EMA Type IB (DP Storage Condition Change Per Approved Protocol)',
          subCode: 'EMA B.II.f.1.d',
          filingTier: 'Type IB — Protocol-Backed DP Storage Condition Change',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.II.f.1.d) & updated SmPC Section 6.4 / Labelling / PL',
            'Module 3.2.P.8.3 real-time & thermal-excursion stability data per approved protocol',
            'Cross-reference to approved stability protocol establishing the study design',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.d (Change in Storage Conditions Per Protocol)',
            regulatoryExcerpt:
              'Change in storage conditions of the finished product or the diluted/reconstituted product supported by studies in accordance with an approved stability protocol is classified as Type IB.',
            ichReference: 'ICH Q5C & EMA/CHMP/QWP/609/96 Rev. 2',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — Biological DP Storage Not Per Approved Protocol)',
          subCode: 'EMA B.II.f.1.c',
          filingTier: 'Type II — Biological DP Storage Condition Change (2–8°C to Room Temp)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.II.f.1.c) & Module 2.3 Quality Overall Summary',
            'Full Module 3.2.P.8.3 sequential cold-to-ambient stability studies (>=3 batches through end of shelf-life)',
            'ICH Q5E comparability on degradation products, potency, and updated SmPC Sec. 6.4 / Labelling / PL',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.f.1.c & B.II.f.1.d',
            regulatoryExcerpt:
              'Change in storage conditions of a biological/immunological medicinal product not supported by an approved stability protocol falls under B.II.f.1.c and requires a Type II variation.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the DP storage change strictly executed under an FDA-approved protocol with NO relaxation of USPI storage temperature or excursion limits?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) Section 3.2.P.8 (p. 34), changing DP storage conditions (e.g., 2–8°C to room temperature or adding ambient excursion limits) requires a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA CBE-0 / Annual Report (Tightened / Protocol-Confirmed Storage)',
          subCode: '21 CFR 601.12(c)(5) / 601.12(d) (Sec. 3.2.P.8)',
          filingTier: 'CBE-0 or Annual Report (No Relaxation of Labelled Storage)',
          severity: 'moderate',
          timeline: 'Implement upon submission / next Annual Report',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & Module 3.2.P.8.3 data confirming tighter or protocol-confirmed storage limits',
            'Confirmation that USPI Section 16 storage statements remain unaltered or stricter',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P.8 & Appendix (Stability Controls)',
            regulatoryExcerpt:
              'Confirming tighter storage controls or reporting protocol-scheduled data without relaxing USPI storage conditions may use reduced reporting tiers.',
            ichReference: '21 CFR 601.12(d) & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Change in DP Storage Conditions)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.P.8)',
          filingTier: 'Prior Approval Supplement (PAS — CMC + USPI Sec. 16)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & redlined USPI Section 16 (How Supplied/Storage and Handling) and carton labels',
            'Real-time and sequential 2–8°C -> 25°C stability data across 3 commercial batches (Module 3.2.P.8.3)',
            'ICH Q5E comparability assessment and cold-chain distribution qualification report',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.P.8 (Change in DP Storage Conditions)',
            regulatoryExcerpt:
              'A change in storage conditions (e.g., temperature, humidity, or orientation) for finished Drug Product requires submission of a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.II.g.1',
    code: 'B.II.g.1',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Submission of a new DP Design Space or DP Post-Approval Change Management Protocol (PACMP / CP)',
    description:
      'Prospective submission of a new Drug Product Design Space (or extension of an approved Design Space) or a new DP Post-Approval Change Management Protocol (PACMP) / Comparability Protocol (CP) covering aseptic fill-finish, lyophilization, CCS, or stability.',
    keywords: [
      'B.II.g.1',
      'B.II.g.1.a',
      'B.II.g.1.b',
      'B.II.g.2',
      'new DP PACMP',
      'DP comparability protocol',
      'DP design space',
      '21 CFR 601.12(e)',
      'ICH Q12',
    ],
    cmcImpact: 'PACMP / Comparability Protocol',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Useful for pre-approving secondary fill-finish lines, PFS/autoinjector additions, or lyophilization cycle transfers with predefined media-fill, CCI, and ICH Q5E gates.',
      'Recombinant Protein': 'Establish multivariate formulation/compounding PARs or DP container change protocols upfront.',
      Vaccine: 'Specify potency, particulate, sterility, and thermal stability gates for prospective DP vialing line expansions.',
      'Cell & Gene Therapy': 'Address closed-system aseptic transfer, cryo-bag integrity, and post-thaw recovery comparability within the CP.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the submission strictly a minor non-substantive edit to an already-approved DP protocol without relaxing acceptance criteria or validation scope?',
        conditionTooltip:
          'Submitting a new DP Comparability Protocol or Design Space requires CDSCO Level I Supplement approval; minor administrative clarifications to an approved protocol qualify as Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Minor Edit to Approved DP Protocol)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 (Minor DP Protocol Edit)',
          filingTier: 'Level II — Notifiable Change',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & tracked-changes DP protocol',
            'Rationale confirming unchanged acceptance criteria, sampling plan, and sterility assurance',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 (Level II Notifiable Change) & Section 4.2.7.3',
            regulatoryExcerpt:
              'Minor modifications to already-approved DP stability or comparability protocols that do not relax acceptance limits are reviewed as Level II Notifiable Changes.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Prior Approval — New DP PACMP / Design Space)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.1 (New DP Comparability Protocol / Design Space)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & Module 3.2.P.2 / 3.2.R prospective DP Comparability Protocol',
            'Media fill / aseptic validation design, CCI, E&L, and ICH Q5E acceptance criteria',
            'Proposed future implementation reporting tier once validation completes',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.1 (Level I Supplement) & Section 4.2',
            regulatoryExcerpt:
              'Introduction of a new Drug Product Design Space or prospective Post-Approval Change Management Protocol requires DCGI prior approval under a Level I Supplement.',
            ichReference: 'ICH Q8(R2) & ICH Q12',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the submission ONLY a minor modification to an already-approved DP PACMP that does not widen acceptance criteria or alter study strategy (B.II.g.4.b)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, introducing a new DP Design Space (B.II.g.1) or new DP PACMP (B.II.g.2) is Type II; minor changes to an approved DP PACMP are Type IB (B.II.g.4.b).',
        if_yes: {
          classification: 'EMA Type IB (Minor Change to Approved DP PACMP)',
          subCode: 'EMA B.II.g.4.b',
          filingTier: 'Type IB — Minor Change to Approved DP PACMP',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.II.g.4.b) & comparative table of old vs. revised DP PACMP',
            'Justification confirming no reduction in comparability or sterility assurance sensitivity',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.4.b (Minor Changes to Approved DP PACMP)',
            regulatoryExcerpt:
              'Minor changes to an approved Drug Product Post-Approval Change Management Protocol that do not alter strategy or relax acceptance criteria are classified as Type IB.',
            ichReference: 'ICH Q12',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — New DP Design Space / New DP PACMP)',
          subCode: 'EMA B.II.g.1 (Design Space) / B.II.g.2 (New DP PACMP)',
          filingTier: 'Type II — New DP Design Space or PACMP Submission',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.II.g.1 or B.II.g.2) & Module 2.3 Quality Overall Summary',
            'Full DP Design Space / PACMP dossier (Module 3.2.P.2 / 3.2.R) with DoE, risk assessment, and CQA/aseptic criteria',
            'Proposed step-2 implementation variation category (B.II.g.5.c Type IB for biologicals)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.1 (DP Design Space) & B.II.g.2 (New DP PACMP)',
            regulatoryExcerpt:
              'Introduction of a new Design Space (or extension thereof) or introduction of a Post-Approval Change Management Protocol related to the finished product requires a Type II variation.',
            ichReference: 'ICH Q8(R2) & ICH Q12',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the submission a purely editorial/restrictive clarification to an already-approved DP Comparability Protocol without altering reporting tier or relaxing criteria?',
        conditionTooltip:
          'Under 21 CFR 601.12(e) and USFDA CMC Guidance (June 2021) Sec. IV.D, submitting a new DP Comparability Protocol or modifying an approved CP requires a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA CBE-0 / Annual Report (Editorial / Restrictive DP CP Edit)',
          subCode: '21 CFR 601.12(e) / 601.12(d) (Minor DP CP Clarification)',
          filingTier: 'CBE-0 or Annual Report (Criteria Unchanged or Stricter)',
          severity: 'moderate',
          timeline: 'Implement upon submission / next Annual Report',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & redlined DP Comparability Protocol (Module 3.2.R)',
            'Justification confirming acceptance criteria, sterility/CCI tests, and reduced reporting tier remain unchanged',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols — 21 CFR 601.12(e))',
            regulatoryExcerpt:
              'Substantive new or modified Comparability Protocols require PAS approval under 21 CFR 601.12(e), whereas purely editorial or tightened clarifications do not relax approved criteria.',
            ichReference: '21 CFR 601.12(e) & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — New DP Comparability Protocol)',
          subCode: '21 CFR 601.12(e) — PAS (New / Modified DP CP)',
          filingTier: 'Prior Approval Supplement (PAS — 21 CFR 601.12(e))',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS — Comparability Protocol) & Module 3.2.R prospective DP CP',
            'Risk assessment, media fill / CCI / E&L / stability study plan, and predefined acceptance criteria',
            'Justification for requested step-2 reduced reporting tier (CBE-30, CBE-0, or Annual Report)',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols)',
            regulatoryExcerpt:
              'Applicants must submit new or modified DP Comparability Protocols as a Prior Approval Supplement (PAS) under 21 CFR 601.12(e) to establish a reduced reporting category for future implementation.',
            ichReference: '21 CFR 601.12(e) & FDA Comparability Protocols Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.II.g.2',
    code: 'B.II.g.2',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Implementation of an approved DP PACMP / Comparability Protocol (Step 2 Execution)',
    description:
      'Implementation of a Drug Product fill-finish, packaging, CCS, or stability change strictly pursuant to a previously approved Post-Approval Change Management Protocol (PACMP / Comparability Protocol), vs. execution with deviations or missed criteria.',
    keywords: [
      'B.II.g.2',
      'B.II.g.5',
      'B.II.g.5.a',
      'B.II.g.5.b',
      'B.II.g.5.c',
      'B.II.g.3',
      'implement DP PACMP',
      'approved DP PACMP',
      'approved DP comparability protocol',
      'Step 2 DP PACMP',
    ],
    cmcImpact: 'PACMP / Comparability Protocol',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Confirm aseptic media fills, CCI, subvisible particles, and ICH Q5E potency/purity data satisfy every criterion in the approved DP PACMP.',
      'Recombinant Protein': 'Verify surfactant concentration, reconstitution time, and 3-month stability match protocol thresholds.',
      Vaccine: 'Confirm sterile filling, residual moisture (if lyophilized), and potency meet all predefined protocol gates.',
      'Cell & Gene Therapy': 'Note EMA B.II.g.5.c mandates Type IB (never Type IA_IN) when implementing a PACMP for biological/immunological finished products.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Were 100% of the aseptic validation, CCI, stability, and ICH Q5E criteria predefined in the CDSCO-approved DP protocol met with NO deviations?',
        conditionTooltip:
          'Implementing a DP change strictly per a CDSCO-approved protocol with all acceptance criteria satisfied qualifies for the reduced Level II Notifiable Change (or Level III Annual Notification where specified); any missed criterion requires a Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II Notifiable / Level III Annual (DP Protocol Criteria Met)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 / Sec. 4.2 (Approved DP Protocol Implementation)',
          filingTier: 'Reduced Tier per Approved Protocol (Level II Notifiable or Level III Annual)',
          severity: 'moderate',
          timeline: '15 calendar days opinion (Level II) / Annual Notification (Level III)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 referencing DCGI protocol approval letter & date',
            'Executed DP validation, media fill, CCI, and ICH Q5E comparability data confirming 100% pass',
            'Updated Module 3.2.P sections reflecting the implemented DP change',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 & Section 4.2 (Implementation Under Approved DP Protocol)',
            regulatoryExcerpt:
              'Execution of a Drug Product change strictly within a CDSCO-approved protocol where every predefined acceptance criterion is satisfied qualifies for the reduced reporting category.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Protocol Deviation / Acceptance Criteria Missed)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.1 (DP Protocol Criteria Not Met)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & deviation/root-cause report',
            'Full ICH Q5E comparability, stability, and sterility assurance justification for missed protocol parameters',
            'Updated Module 3.2.P dossier',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.1 (Level I Supplement — Outside Approved DP Protocol)',
            regulatoryExcerpt:
              'When DP protocol validation or comparability results fail any pre-established criterion or involve deviations, full Level I Supplement approval is mandatory.',
            ichReference: 'ICH Q5E & ICH Q12',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Were all predefined conditions and comparability acceptance criteria in the EMA-approved DP PACMP fully satisfied (B.II.g.5.c for biological/immunological products)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.g.5.c, implementation of an approved DP PACMP for biological/immunological products is Type IB (never Type IA_IN); deviations or unmet criteria require Type II.',
        if_yes: {
          classification: 'EMA Type IB (Implementation of Approved Biological DP PACMP)',
          subCode: 'EMA B.II.g.5.c',
          filingTier: 'Type IB — Biological Finished Product PACMP Implementation',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.II.g.5.c) & copy of approved DP PACMP',
            'Executed DP validation, media fill, CCI, stability, and ICH Q5E comparability report meeting 100% of criteria',
            'Updated Module 3.2.P sections & Module 2.3 addendum',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c (Biological/Immunological Product DP PACMP)',
            regulatoryExcerpt:
              'Implementation of changes foreseen in an approved Post-Approval Change Management Protocol related to a biological/immunological finished product is classified as Type IB.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — DP PACMP Criteria Not Met / Deviation)',
          subCode: 'EMA B.II.g.5 (Outside Approved PACMP -> Type II)',
          filingTier: 'Type II — Full Assessment Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary explaining deviation from approved DP PACMP',
            'Full comparability, sterility/CCI, and stability evaluation for out-of-protocol attributes',
            'Updated Module 3.2.P sections',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5 & Chapter II (PACMP Implementation)',
            regulatoryExcerpt:
              'If validation or comparability data generated under an approved DP PACMP fail to meet predefined acceptance criteria, the variation must be filed as a Type II variation.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Were 100% of the studies, validation runs, and acceptance criteria specified in the FDA-approved DP Comparability Protocol met (allowing the CP-designated reduced CBE-30/CBE-0/AR tier)?',
        conditionTooltip:
          'Under 21 CFR 601.12(e) and USFDA CMC Guidance (June 2021) Sec. IV.D, implementing a DP change that meets every CP criterion uses the reduced reporting category designated in the approved CP (CBE-30, CBE-0, or AR); any failed criterion reverts to PAS.',
        if_yes: {
          classification: 'USFDA Reduced Tier per Approved CP (CBE-30 / CBE-0 / Annual Report)',
          subCode: '21 CFR 601.12(e) — Approved DP CP Implementation (CBE-30 / CBE-0 / AR)',
          filingTier: 'Reduced Reporting Category Designated in Approved DP CP',
          severity: 'moderate',
          timeline: '0–30 days (CBE-0 / CBE-30) or next Annual Report per approved CP',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h referencing FDA-approved DP Comparability Protocol supplement number',
            'Executed comparability, aseptic validation, CCI, and stability summary confirming 100% pass',
            'Updated Module 3.2.P sections',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols — Implementing Approved DP CP)',
            regulatoryExcerpt:
              'When all predefined acceptance criteria and studies in an FDA-approved DP Comparability Protocol are met, the change may be reported using the reduced category specified in the CP.',
            ichReference: '21 CFR 601.12(e) & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — DP CP Criteria Not Met)',
          subCode: '21 CFR 601.12(b) — PAS (DP CP Deviation)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) documenting non-conformance with approved DP CP criteria',
            'Full ICH Q5E comparability, stability, and aseptic bridging justification',
            'Updated Module 3.2.P sections',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols — Non-Conformance)',
            regulatoryExcerpt:
              'Failure to satisfy any acceptance criterion in an approved DP Comparability Protocol invalidates the reduced reporting category and requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & 601.12(e)',
          },
        },
      },
    },
  },
];
