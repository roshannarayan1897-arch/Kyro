import { BiologicRule } from '../types/regulatory';

export const SECTION_BII_RULES_PART_3: BiologicRule[] = [
  {
    id: 'B.II.d.1.a',
    code: 'B.II.d.1.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Tightening of DP release or shelf-life specification limits (including OCABR tightening)',
    description:
      'Tightening (narrowing) of approved Drug Product release or end-of-shelf-life specification limits (e.g., narrowing potency window, reducing aggregate/HMW impurity cap, tightening sub-visible particle or endotoxin limit) using an unchanged validated test procedure.',
    keywords: [
      'B.II.d.1.a',
      'B.II.d.1.b',
      'tightening dp specification',
      'narrowing release limit',
      'shelf-life limit',
      'ocabr tightening',
      'tighten specification',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Confirm tightened monomer/HMW aggregate or charge-variant shelf-life limits remain supported across full 24–36 month stability.',
      'Recombinant Protein': 'Verify historical release and stability trend capability (Cpk) prior to locking tighter release specs.',
      Vaccine: 'For vaccines subject to EU OCABR / CDL Kasauli testing, tightened specs require immediate notification (B.II.d.1.b Type IA_IN).',
      'Cell & Gene Therapy': 'Ensure tightened DP potency or viability limits accommodate donor/patient biological variability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the specification limit strictly tightened using the existing validated analytical procedure (not triggered by an unexpected manufacturing/stability failure, Conditions 1–2)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, tightening DP specification limits meeting Conditions 1–2 qualifies as a Level III Annual Notification.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level III (Tightening DP Spec)',
          filingTier: 'Level III Annual Notification — Tightening of DP Specification Limits',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.5.1 (DP Specifications)',
            'Comparative old vs. tightened limit table & 3-lot historical batch/stability trend summary',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Tightening of Specification Limits)',
            regulatoryExcerpt:
              'Tightening of an approved Drug Product release or shelf-life specification limit (Conditions 1–2, unchanged analytical method) qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q6B',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Spec Tightening — Remediation / Method Change)',
          filingTier: 'Level II Notifiable Change — Tightening With CAPA or Method Update',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.5.1 / 3.2.P.5.6',
            'Root-cause / stability reassessment & 3-lot batch release verification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Conditions Not Met)',
            regulatoryExcerpt:
              'When tightening of a DP specification limit arises from an unexpected quality event or accompanies an analytical procedure modification, a Level II Notifiable Change applies.',
            ichReference: 'ICH Q6B & ICH Q10',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the DP product NOT subject to Official Control Authority Batch Release (OCABR) AND not triggered by a safety/quality issue (Conditions 1–3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, tightening DP limits is Type IA (B.II.d.1.a) for standard biologicals, Type IA_IN (B.II.d.1.b) with immediate notification for OCABR vaccines/blood products, or Type IB (B.II.d.1.g) if triggered by a safety/quality issue.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.d.1.a',
          filingTier: 'Type IA — Tightening of DP Specification Limits',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF (B.II.d.1.a) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.5.1 & comparative specification table',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.a (Tightening of Specification Limits)',
            regulatoryExcerpt:
              'Tightening of specification limits of the finished product (not triggered by unexpected events/safety issues and not subject to OCABR) is classified as Type IA.',
            ichReference: 'ICH Q6B',
          },
        },
        if_no: {
          classification: 'EMA Type IA_IN (OCABR) / Type IB (Safety-Quality Issue)',
          subCode: 'EMA B.II.d.1.b (OCABR) / B.II.d.1.g (Safety Issue)',
          filingTier: 'Type IA_IN (OCABR Immediate Notification) or Type IB (Quality Remediation)',
          severity: 'moderate',
          timeline: 'Immediate Notification (B.II.d.1.b) / 30 calendar days (B.II.d.1.g)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (B.II.d.1.b or B.II.d.1.g) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.5.1 & OCABR / CAPA technical justification',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.b (OCABR) & B.II.d.1.g',
            regulatoryExcerpt:
              'Tightening of specification limits for medicinal products subject to Official Control Authority Batch Release (OCABR) requires immediate notification (Type IA_IN, B.II.d.1.b); safety/quality remediation triggers Type IB.',
            ichReference: 'EU Directive 2001/83/EC Art. 114 & ICH Q6B',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the tightening strictly narrow an existing DP release or stability limit due to improved process/analytical capability without altering the method?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.4 / 3.2.P.5, tightening an acceptance criterion to provide greater assurance of quality is reported in the Annual Report (AR).',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.5 (Tightening DP Spec)',
          filingTier: 'Minor Change — Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.5.1 / 3.2.P.8.1',
            'Comparative old vs. tightened DP specification table & stability trend summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.S.4 / 3.2.P.5 (Tightening Acceptance Criteria)',
            regulatoryExcerpt:
              'Tightening an existing Drug Product acceptance criterion to reflect improved performance or process capability may be submitted in the Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q6B',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (If Coupled With Method Change or Deviation)',
          subCode: '21 CFR 601.12(c)/(b) — Spec Tightening + Method/CAPA',
          filingTier: 'Moderate/Major — CBE-30 or PAS',
          severity: 'moderate',
          timeline: '30 days (CBE-30) or 120 days (PAS)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.5 & analytical validation / stability impact assessment',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)/(b) & Appendix 3.2.P.5',
            regulatoryExcerpt:
              'Where tightening a DP specification accompanies a change in analytical method or addresses a stability failure, the higher supplement category governs.',
            ichReference: '21 CFR 601.12(a)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.1.b',
    code: 'B.II.d.1.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Tightening of DP specification limits for products subject to Official Control Authority Batch Release (OCABR)',
    description:
      'Tightening (narrowing) of release or shelf-life specification limits for vaccines, plasma-derived, or biological products subject to Official Control Authority Batch Release (OCABR / CDL Kasauli / CBER Lot Release) requiring immediate notification.',
    keywords: [
      'B.II.d.1.b',
      'OCABR',
      'CDL Kasauli',
      'lot release',
      'tightening OCABR spec',
      'vaccine specification tightening',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Applies only if batch-by-batch OCABR / national control lab release applies; standard mAbs follow B.II.d.1.a.',
      'Recombinant Protein': 'Applies if blood-product/plasma-derived recombinant factor falls under OCABR.',
      Vaccine: 'Mandatory immediate notification (EMA B.II.d.1.b Type IA_IN) so OMCL / CDL Kasauli testing certificates update immediately.',
      'Cell & Gene Therapy': 'Verify national batch release authority expectations if vector lots undergo independent release testing.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the tightened specification strictly aligned with existing validated methods and coordinated with CDL Kasauli / NIB lot release without CAPA/deviation remediation?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, tightening DP specs meeting Conditions 1–2 is Level III Annual Notification; vaccines/sera under CDL Kasauli lot release should notify promptly (Level II if CAPA/method modified).',
        if_yes: {
          classification: 'CDSCO Level III / CDL Notification (Tightened OCABR/Lot Release Spec)',
          subCode: 'CDSCO Sec. 4.2.4 / Level III (+ CDL Lot Release Update)',
          filingTier: 'Level III Annual Notification (+ Immediate CDL Specification Update)',
          severity: 'minor',
          timeline: 'Notify & Implement (update CDL lot-release specification prior to next lot)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification & updated Module 3.2.P.5.1',
            'Updated specification sheet transmitted to Central Drugs Laboratory (CDL) Kasauli / NIB',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Tightening of DP Specification Limits)',
            regulatoryExcerpt:
              'Tightening of DP specification limits meeting Conditions 1–2 is Level III Annual Notification, with updated lot-release limits communicated to the national control laboratory.',
            ichReference: 'ICH Q6B & WHO Lot Release Guidelines',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Quality Remediation / Method Update)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (OCABR Spec Remediation)',
          filingTier: 'Level II Notifiable Change',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.5.1',
            'Root-cause/stability justification & 3-lot CDL batch release check',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Conditions Not Met)',
            regulatoryExcerpt:
              'Tightening of lot-release specifications triggered by unexpected quality events requires Level II Notifiable Change submission.',
            ichReference: 'ICH Q10 & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the OCABR specification tightening NOT a consequence of any unexpected manufacturing event or safety/quality issue (B.II.d.1.b)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.1.b, tightening specification limits for medicinal products subject to OCABR is Type IA_IN (immediate notification); if triggered by a safety/quality issue, Type IB (B.II.d.1.g) applies.',
        if_yes: {
          classification: 'EMA Type IA_IN (Immediate Notification — OCABR Spec Tightening)',
          subCode: 'EMA B.II.d.1.b',
          filingTier: 'Type IA_IN — Immediate Notification (OCABR Product)',
          severity: 'minor',
          timeline: 'Implement & notify immediately upon change (IA_IN)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA_IN B.II.d.1.b) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.5.1 & OMCL OCABR specification update confirmation',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.b (Tightening for OCABR Products)',
            regulatoryExcerpt:
              'Tightening of specification limits for medicinal products subject to Official Control Authority Batch Release (OCABR) is classified as Type IA_IN requiring immediate notification.',
            ichReference: 'Directive 2001/83/EC Art. 114 & ICH Q6B',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Safety/Quality-Triggered Spec Tightening)',
          subCode: 'EMA B.II.d.1.g',
          filingTier: 'Type IB — Quality/Safety Remediation Specification Update',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.d.1.g) & CAPA summary',
            'Updated Module 3.2.P.5.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.g',
            regulatoryExcerpt:
              'Tightening of specification limits triggered by a safety, efficacy, or unexpected quality issue is classified as Type IB.',
            ichReference: 'ICH Q10',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the tightening strictly narrow an approved release criterion without altering CBER lot-release protocol testing methods?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.5, tightening an acceptance criterion to provide greater quality assurance is reported in the Annual Report (with CBER Lot Distribution coordination if subject to lot release).',
        if_yes: {
          classification: 'USFDA Annual Report (+ CBER Lot Release Spec Update)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.5 (Tightening Spec)',
          filingTier: 'Minor Change — Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Notify & Implement (report in next Annual Report; notify CBER lot release)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.5.1',
            'Updated CBER Lot Release Protocol specification table (21 CFR 610.2)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.P.5',
            regulatoryExcerpt:
              'Tightening an existing acceptance criterion without modifying analytical methods is reportable in an Annual Report.',
            ichReference: '21 CFR 601.12(d) & 21 CFR 610.2',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (Method-Coupled Tightening)',
          subCode: '21 CFR 601.12(c)/(b) — CBER Lot Release Method/Spec Update',
          filingTier: 'CBE-30 or PAS',
          severity: 'moderate',
          timeline: '30 days (CBE-30) or 120 days (PAS)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h & updated Module 3.2.P.5 / CBER Lot Release Protocol',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)/(b)',
            regulatoryExcerpt:
              'Tightening specifications coupled with analytical method updates or deviations requires CBE-30 or PAS review.',
            ichReference: '21 CFR 601.12(a)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.1.c',
    code: 'B.II.d.1.c',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition of a new DP release or shelf-life specification parameter and test method',
    description:
      'Addition of a new specification parameter and corresponding test method to the Drug Product release or shelf-life specification table (e.g., adding polysorbate content assay, sub-visible particulate MFI/LO check, or CCI dye/HVLD release test).',
    keywords: [
      'B.II.d.1.c',
      'addition specification',
      'new specification parameter',
      'add dp test',
      'new release test',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Adding surfactant content (polysorbate 20/80) or sub-visible particle characterization on stability strengthens shelf-life control.',
      'Recombinant Protein': 'Verify method validation per ICH Q2(R2) across DP matrix interference.',
      Vaccine: 'Adding an orthogonal antigen-integrity test requires correlation with clinical/lot-release potency.',
      'Cell & Gene Therapy': 'Adding rapid mycoplasma or replication-competent vector tests requires full sensitivity/LOD validation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the added DP test strictly supplemental (no deletion of existing tests, not replacing sterility or potency) and validated per IP/Ph. Eur./ICH Q2 (Conditions 1–6)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, adding a non-sterility/non-potency DP specification test meeting Conditions 1–6 is a Level III Annual Notification; adding/modifying potency or sterility specs requires Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level III (Spec Addition — Cond 1–6)',
          filingTier: 'Level III Annual Notification — Supplemental DP Specification Parameter',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.5.1 / 3.2.P.5.2 / 3.2.P.5.3',
            'Method validation report (ICH Q2) & 3-lot DP batch release results',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Addition of Test Parameter, Cond 1–6)',
            regulatoryExcerpt:
              'Addition of a new DP specification parameter meeting Conditions 1–6 (excluding sterility and potency methods) qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Biological / Potency / Sterility Spec Addition)',
          filingTier: 'Level II Notifiable Change — New Biological / Potency / Sterility Spec',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.5.1–5.6',
            'Full analytical method validation (ICH Q2) & 3-lot batch verification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Replacement/Addition Outside Cond 1–6)',
            regulatoryExcerpt:
              'Addition of a new DP specification parameter involving a biological/potency or sterility assay requires a Level II Notifiable Change submission.',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the added test strictly a non-biological, non-immunological physico-chemical/compendial method NOT triggered by a safety/quality issue (Conditions 1–6 of B.II.d.1.c)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.1.c, Condition 6 explicitly excludes biological/immunological/immunochemical methods from Type IA; biological additions or quality/safety additions require Type IB (B.II.d.1.g / B.II.d.1.z) or Type II.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.d.1.c (Non-Biological Test)',
          filingTier: 'Type IA — Addition of Non-Biological DP Specification Parameter',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF (B.II.d.1.c) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.5.1–5.3 & compendial/physico-chemical validation summary',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.c (Addition of a New Specification Parameter — Cond 1–6)',
            regulatoryExcerpt:
              'Addition of a new specification parameter to the DP specification is Type IA only when Conditions 1–6 are met (Condition 6 excludes biological/immunological/immunochemical methods).',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
        if_no: {
          classification: 'EMA Type IB / Type II (Biological / Safety-Triggered Addition)',
          subCode: 'EMA B.II.d.1.g / B.II.d.1.z (Biological Spec Addition)',
          filingTier: 'Type IB (Safety/Quality Issue) or Type II (Biological/Potency Spec Addition)',
          severity: 'moderate',
          timeline: '30 calendar days (Type IB) / 60 days (Type II for critical bioassay)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB or Type II) & Module 2.3 QOS',
            'Full ICH Q2(R2) method validation & 3-lot DP batch release/stability data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.c Condition 6 & B.II.d.1.g',
            regulatoryExcerpt:
              'Addition of a biological, immunological, or immunochemical specification test (excluded by Condition 6) or a test triggered by a safety/quality issue cannot be filed as Type IA and requires Type IB/II.',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the added test strictly a supplemental compendial/non-CQA monitoring test covered by an approved Comparability Protocol (versus adding a new test to DP specs)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.4 / 3.2.P.5, adding a new test and acceptance criterion to DP release/stability specifications requires a PAS (or CBE-30 if under an approved CP).',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — New DP Test',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter citing approved CP',
            'Updated Module 3.2.P.5.1–5.3 & method validation report',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.5',
            regulatoryExcerpt:
              'Addition of a specification test may be reported via CBE-30 only when explicitly governed by an FDA-approved Comparability Protocol.',
            ichReference: 'ICH Q12 & 21 CFR 601.12(e)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.S.4 & 3.2.P.5 (Adding Test)',
          filingTier: 'Major Change — PAS (Addition of DP Specification Test & Criteria)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.5.1 (Specs), 3.2.P.5.2 (Method), 3.2.P.5.3 (Validation), & 3.2.P.5.6',
            'Justification of specification & 3-lot DP testing summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.S.4 / 3.2.P.5 (Adding a Test)',
            regulatoryExcerpt:
              'Adding a new release or stability test and acceptance criterion to the Drug Product specifications requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.1.d',
    code: 'B.II.d.1.d',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Deletion of a non-significant DP release or shelf-life specification parameter',
    description:
      'Deletion of an obsolete, redundant, or non-significant Drug Product specification parameter (such as an outdated qualitative identity test superseded by superior peptide mapping/LC-MS, or a redundant visual/physical parameter) without compromising CQA control.',
    keywords: [
      'B.II.d.1.d',
      'delete non-significant spec',
      'deletion specification',
      'obsolete spec',
      'redundant dp test',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Replacing legacy non-specific SDS-PAGE with CE-SDS / LC-MS peptide mapping requires explicit redundancy justification.',
      'Recombinant Protein': 'Verify ICH Q6B alignment before deleting any physico-chemical characterization test from release.',
      Vaccine: 'Never treat antigen identity, potency, sterility, or endotoxin as non-significant.',
      'Cell & Gene Therapy': 'Cell viability, transduction efficiency, and safety tests cannot be deleted as non-significant.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the deleted DP specification test strictly redundant (replaced by an approved superior method covering the same attribute, without deleting sterility or potency)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, deleting a DP specification parameter is a Level II Notifiable Change (or Level I Supplement if replacing sterility with parametric release).',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Deletion of Redundant DP Spec)',
          filingTier: 'Level II Notifiable Change — Deletion of Non-Significant DP Spec',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & revised Module 3.2.P.5.1 / 3.2.P.5.6',
            'Scientific justification demonstrating full coverage by retained orthogonal tests',
            'Historical commercial batch data (10+ lots) confirming zero out-of-trend risk',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Deletion of Specification Parameter)',
            regulatoryExcerpt:
              'Deletion of an obsolete or redundant DP release/stability specification parameter is evaluated as a Level II Notifiable Change.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level I (Deletion of Critical DP Spec)',
          filingTier: 'Level I Supplement — Deletion Affecting Critical DP Control',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & complete Module 3.2.P.5.6 justification',
            'Comprehensive ICH Q9 risk assessment & stability data package',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Deletion of Critical DP Test)',
            regulatoryExcerpt:
              'Deleting a non-redundant DP specification test or replacing sterility testing with parametric release requires a Level I Supplement.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the deleted parameter strictly non-significant/obsolete (e.g., superseded compendial test, NOT a CQA, sterility, or potency parameter)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.1.d, deletion of a non-significant DP specification parameter is Type IA; deletion of a significant parameter (B.II.d.1.f) is Type II.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.d.1.d',
          filingTier: 'Type IA — Deletion of Non-Significant DP Specification Parameter',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF (B.II.d.1.d) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.5.1 & 3.2.P.5.6 scientific justification of non-significance',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.d (Deletion of Non-Significant Specification Parameter)',
            regulatoryExcerpt:
              'Deletion of a non-significant specification parameter (e.g., deletion of an obsolete parameter) from the finished product specifications is classified as Type IA.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
        if_no: {
          classification: 'EMA Type II (Deletion of Significant DP Parameter)',
          subCode: 'EMA B.II.d.1.f',
          filingTier: 'Type II — Deletion of Significant DP Specification Parameter',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.d.1.f) & Module 2.3 QOS',
            'Detailed ICH Q9 risk assessment, process capability data, & stability justification in 3.2.P.5.6',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.f (Deletion of Significant Specification Parameter)',
            regulatoryExcerpt:
              'Deletion of a significant DP specification parameter that may affect quality, safety, or efficacy requires a Type II variation.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the test deletion solely removing a non-critical duplicate test explicitly covered by an approved Comparability Protocol or FDA USP monograph harmonization?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.4 / 3.2.P.5, deleting any test from approved DP release or stability specifications requires a PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — Redundant Test Deletion',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter citing approved CP',
            'Updated Module 3.2.P.5.1 & equivalence verification per CP',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.5',
            regulatoryExcerpt:
              'Test deletion may be filed as CBE-30 only where expressly authorized by an FDA-approved Comparability Protocol.',
            ichReference: 'ICH Q12 & 21 CFR 601.12(e)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.S.4 & 3.2.P.5 (Deleting Test)',
          filingTier: 'Major Change — PAS (Deletion of DP Release / Stability Test)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.5.1 & 3.2.P.5.6 justification with historical lot and stability trend data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.S.4 / 3.2.P.5 (Deleting a Test)',
            regulatoryExcerpt:
              'Deleting any test from the approved Drug Product release or stability specifications has substantial potential to impact quality control and requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.1.e',
    code: 'B.II.d.1.e',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Widening of approved DP specification limits (change outside approved limits range)',
    description:
      'Widening (broadening/relaxing) of an approved Drug Product release or shelf-life specification limit (e.g., potency window, HMW aggregates, charge variants, moisture, or osmolality) outside approved specification boundaries.',
    keywords: [
      'B.II.d.1.e',
      'widening dp spec',
      'outside approved limits',
      'broadening acceptance criteria',
      'relaxing specification',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Widening shelf-life aggregation, sub-visible particulate, or potency limits requires clinical/non-clinical safety & efficacy justification.',
      'Recombinant Protein': 'Verify immunogenicity risk for widened oxidized/deamidated/aggregated species limits per ICH Q6B.',
      Vaccine: 'Widening minimum shelf-life potency directly shortens clinical protection margin and requires clinical bridging.',
      'Cell & Gene Therapy': 'Relaxing viability, vector copy number, or potency limits requires full clinical-lot exposure justification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the relaxation strictly a minor non-critical adjustment meeting CDSCO Conditions 1 & 3–6 (no change to potency, sterility, or clinical exposure)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, relaxing non-CQA DP specs within Conditions 1,3–6 is Level II Notifiable Change; widening CQA/potency/purity specs requires a Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Non-Critical Spec Relaxation)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Non-Critical Spec Relaxation)',
          filingTier: 'Level II Notifiable Change',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.5.1 / 3.2.P.5.6',
            'Statistical batch capability & stability justification (3 lots)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Relaxation of Limits)',
            regulatoryExcerpt:
              'Relaxation of a non-critical DP specification limit meeting Conditions 1 and 3–6 requires a Level II Notifiable Change.',
            ichReference: 'ICH Q6B & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (CQA / Potency Specification Widening)',
          subCode: 'CDSCO Sec. 4.2.4 / Level I (CQA Spec Widening)',
          filingTier: 'Level I Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & comprehensive Module 3.2.P.5.6',
            'ICH Q5E comparability, full shelf-life stability, & clinical/safety bridging justification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (CQA Specification Relaxation)',
            regulatoryExcerpt:
              'Widening CQA, potency, or impurity specification limits outside approved boundaries requires a Level I Supplement.',
            ichReference: 'ICH Q5E & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly aligning to a revised Ph. Eur. monograph without widening biological CQA potency/purity/safety criteria?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.1.e, changing outside approved specification limits range for a finished product is classified as Type II.',
        if_yes: {
          classification: 'EMA Type IB (Ph. Eur. Compendial Compliance Alignment)',
          subCode: 'EMA B.III.2.a / B.II.d.1.z',
          filingTier: 'Type IB — Compendial Monograph Update',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Ph. Eur. monograph reference',
            'Updated Module 3.2.P.5.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.III.2 (Compendial Compliance)',
            regulatoryExcerpt:
              'Updating specifications strictly to comply with a revised Ph. Eur. monograph without relaxing biological CQAs may follow B.III.2.',
            ichReference: 'Ph. Eur. & ICH Q4B',
          },
        },
        if_no: {
          classification: 'EMA Type II (Change Outside Approved DP Specification Limits Range)',
          subCode: 'EMA B.II.d.1.e',
          filingTier: 'Type II — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.d.1.e) & Module 2.3 QOS',
            'Justification of specifications (3.2.P.5.6) anchored to clinical-lot experience & ICH Q6B',
            'ICH Q5E comparability, stability data (3.2.P.8), & non-clinical/clinical bridging rationale',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.e (Change Outside Approved Specifications Limits Range)',
            regulatoryExcerpt:
              'Change outside the approved specifications limits range for the finished product is classified as Type II.',
            ichReference: 'ICH Q6B & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the relaxation strictly required solely to comply with an official USP/compendial monograph change (21 CFR 601.12(c)(2)(iv))?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.5, broadening any non-compendial acceptance criterion requires a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA CBE-30 (Compendial Compliance Relaxation)',
          subCode: '21 CFR 601.12(c)(2)(iv) / Appendix 3.2.P.5',
          filingTier: 'Moderate Change — CBE-30',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing USP update & updated Module 3.2.P.5.1',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)(2)(iv) & Appendix 3.2.P.5',
            regulatoryExcerpt:
              'Relaxing an acceptance criterion solely to comply with an official compendium may be filed via CBE-30.',
            ichReference: '21 CFR 601.12(c)(2)(iv) & USP-NF',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement — Broadening DP Acceptance Criteria)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.5 (Broadening Criteria)',
          filingTier: 'Major Change — PAS (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.P.5.1 / 3.2.P.5.6',
            'Clinical-lot safety/efficacy justification, stability data, & ICH Q5E comparability rationale',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.5 (Broadening Acceptance Criteria)',
            regulatoryExcerpt:
              'Broadening approved DP release or stability acceptance criteria requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.1.f',
    code: 'B.II.d.1.f',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Deletion of a significant DP release or shelf-life specification parameter (e.g., critical CQA or sterility)',
    description:
      'Deletion of a significant Drug Product release or shelf-life specification parameter that may affect quality, safety, or efficacy (such as potency, purity, endotoxin, or replacing sterility testing with parametric release).',
    keywords: [
      'B.II.d.1.f',
      'deletion significant spec',
      'parametric release sterility',
      'critical cqa deletion',
      'delete potency spec',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Deleting any CQA release or stability specification parameter requires comprehensive clinical-impact and control-strategy justification.',
      'Recombinant Protein': 'Verify ICH Q6B alignment and orthogonal process capability before deleting a significant DP test.',
      Vaccine: 'Deleting sterility or potency tests requires full parametric/alternative release validation and clinical justification.',
      'Cell & Gene Therapy': 'Deleting viability, identity, or vector release specs is almost never accepted without equivalent orthogonal release control.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the deleted specification parameter strictly superseded by an approved orthogonal release test (and NOT replacing sterility testing with parametric release)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, deleting a critical DP specification or replacing sterility testing with parametric release requires a Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Superseded Significant Parameter)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Superseded DP Spec)',
          filingTier: 'Level II Notifiable Change',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.5.1 / 3.2.P.5.6',
            'Orthogonal test equivalence & 10-lot capability justification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Deletion)',
            regulatoryExcerpt:
              'Deletion of a DP specification parameter fully covered by an approved orthogonal control may qualify as Level II Notifiable Change.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Deletion of Critical Spec / Parametric Sterility)',
          subCode: 'CDSCO Sec. 4.2.4 / Level I (Critical DP Spec Deletion)',
          filingTier: 'Level I Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & comprehensive Module 3.2.P.5.6 justification',
            'ICH Q5E comparability, stability data, & sterility/parametric release validation',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Critical Deletion / Parametric Release Replacing Sterility)',
            regulatoryExcerpt:
              'Deleting a critical CQA specification parameter or replacing sterility testing with parametric release requires a Level I Supplement.',
            ichReference: 'ICH Q5E & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the deletion strictly governed by an already-approved DP PACMP designating Type IB (vs. standard B.II.d.1.f Type II)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.1.f, deletion of a significant DP specification parameter (that may affect quality, safety, or efficacy) is Type II.',
        if_yes: {
          classification: 'EMA Type IB (Approved DP PACMP Execution — B.II.g.5.c)',
          subCode: 'EMA B.II.g.5.c (Approved PACMP)',
          filingTier: 'Type IB — Biological PACMP Implementation',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.g.5.c) & PACMP verification report',
            'Updated Module 3.2.P.5.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.d.1.f',
            regulatoryExcerpt:
              'Implementation of a pre-approved DP PACMP follows Type IB when predefined acceptance criteria are met.',
            ichReference: 'ICH Q12',
          },
        },
        if_no: {
          classification: 'EMA Type II (Deletion of a Significant DP Specification Parameter)',
          subCode: 'EMA B.II.d.1.f',
          filingTier: 'Type II — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.d.1.f) & Module 2.3 QOS',
            'Justification of specifications (3.2.P.5.6), ICH Q9 risk assessment, & ICH Q5E data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.1.f (Deletion of Significant Specification Parameter)',
            regulatoryExcerpt:
              'Deletion of a significant specification parameter (e.g., deletion of a parameter that may affect quality, safety, or efficacy) is classified as Type II.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the deletion strictly authorized by an FDA-approved Comparability Protocol designating CBE-30?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.5, deleting a test from approved DP release or stability specifications requires a PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — Spec Deletion',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing approved CP & updated Module 3.2.P.5.1',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.5',
            regulatoryExcerpt:
              'Deleting a specification test covered by an approved Comparability Protocol follows the CP-designated reporting category.',
            ichReference: '21 CFR 601.12(e) & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement — Deleting Critical DP Spec)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.5 (Deleting Critical Test)',
          filingTier: 'Major Change — PAS (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.P.5.1 / 3.2.P.5.6',
            'ICH Q9 risk assessment, batch trend data, & ICH Q5E comparability rationale',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.5 (Deleting a Test)',
            regulatoryExcerpt:
              'Deleting a release or stability test from approved Drug Product specifications requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.2.a',
    code: 'B.II.d.2.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Minor modification or analytical transfer of a DP physico-chemical test method',
    description:
      'Minor modification to an approved Drug Product physico-chemical analytical procedure (e.g., HPLC/UHPLC column geometry, mobile phase buffer gradient tweak, CE-SDS capillary conditioning, or system suitability criteria update) with unchanged analytical technique and equivalent or improved performance.',
    keywords: [
      'B.II.d.2.a',
      'minor method change',
      'physico-chemical method',
      'hplc modification',
      'system suitability',
      'analytical transfer',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Verify peak resolution of acidic/basic charge variants (CEX/icIEF) or HMW aggregates (SEC) across DP formulation excipients.',
      'Recombinant Protein': 'Confirm no excipient interference (polysorbate/sucrose) in modified UV/RP-HPLC detection.',
      Vaccine: 'Confirm adjuvant extraction/dissolution recovery remains quantitative after minor method update.',
      'Cell & Gene Therapy': 'Verify capsid empty/full ratio (AUC / AEX-HPLC) resolution remains unchanged.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are all method specificity/accuracy/precision performance characteristics maintained or improved (excluding sterility/potency methods, Conditions 1–4)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, minor modifications to non-sterility/non-potency analytical procedures meeting Conditions 1–4 (or updating house-to-pharmacopoeial) qualify as Level III Annual Notification.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level III (Minor Analytical Modification)',
          filingTier: 'Level III Annual Notification — Minor DP Physico-Chemical Method Update',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.5.2 / 3.2.P.5.3',
            'Method revalidation / comparative equivalence summary (3 DP lots) on file',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Minor Changes to Analytical Procedures, Cond 1–4)',
            regulatoryExcerpt:
              'Minor modifications to DP physico-chemical analytical procedures with equivalent or improved validation performance (excluding sterility and potency) qualify as Level III Annual Notification.',
            ichReference: 'ICH Q2(R2) & ICH Q14',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Method Replacement / Transfer)',
          filingTier: 'Level II Notifiable Change — Physico-Chemical Method Replacement',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.5.2 / 3.2.P.5.3',
            'Full ICH Q2(R2) validation & side-by-side bridging data (3 DP lots)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Analytical Procedure Replacement)',
            regulatoryExcerpt:
              'Method modifications changing analytical technique or outside Conditions 1–4 require a Level II Notifiable Change with side-by-side bridging validation.',
            ichReference: 'ICH Q2(R2)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly a minor physico-chemical procedure update (NOT a biological, immunological, or immunochemical method) meeting Conditions 1–5 of B.II.d.2.a?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.2.a, minor changes to non-biological analytical procedures meeting Conditions 1–5 are Type IA; other non-biological changes (B.II.d.2.d) are Type IB.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.d.2.a',
          filingTier: 'Type IA — Minor Change to Physico-Chemical DP Method',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF (B.II.d.2.a) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.5.2 & comparative validation summary (ICH Q2)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.2.a (Minor Changes to Approved Test Procedure)',
            regulatoryExcerpt:
              'Minor changes to an approved analytical procedure for the finished product (excluding biological/immunological/immunochemical methods, Conditions 1–5) are Type IA.',
            ichReference: 'ICH Q2(R2) & Ph. Eur.',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Other Physico-Chemical Procedure Change)',
          subCode: 'EMA B.II.d.2.d',
          filingTier: 'Type IB — Non-Biological Analytical Procedure Update',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.d.2.d) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.5.2 / 3.2.P.5.3 validation & bridging comparison',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.2.d (Other Changes to Test Procedure)',
            regulatoryExcerpt:
              'Changes to a non-biological finished product analytical procedure where Conditions 1–5 for Type IA are not met are classified as Type IB.',
            ichReference: 'ICH Q2(R2) & ICH Q14',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the modification preserve the identical analytical technique, acceptance criteria, and validation performance (or adjust system suitability criteria only)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.4 / 3.2.P.5, minor modifications retaining technique/criteria/performance are Annual Report (AR), system suitability updates alone are CBE-0, and changing technique/performance is PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (AR) / CBE-0 (System Suitability Only)',
          subCode: '21 CFR 601.12(d) / 601.12(c)(5) — Minor Method / System Suitability',
          filingTier: 'Minor Change — Annual Report (or CBE-0 for System Suitability Criteria)',
          severity: 'minor',
          timeline: 'Notify & Implement (Annual Report or immediate CBE-0 upon FDA receipt)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report summary (or Form FDA 356h CBE-0 if tightening system suitability)',
            'Updated Module 3.2.P.5.2 & method equivalence verification report',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d)/(c)(5) & Appendix 3.2.S.4 / 3.2.P.5 (Minor Method Modification)',
            regulatoryExcerpt:
              'Minor modifications to an analytical procedure using the same technique with unchanged acceptance criteria and equivalent/improved performance are reported in the Annual Report (system suitability updates are CBE-0).',
            ichReference: 'ICH Q2(R2) & USP <1225>',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.5 (Method Replacement / Performance Change)',
          filingTier: 'Major Change — PAS (New Technique or Changed Performance)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.5.2 / 3.2.P.5.3 full validation & 3-lot bridging report',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.5 (Analytical Procedure Replacement)',
            regulatoryExcerpt:
              'Modifying or replacing a DP analytical procedure in a manner that alters the analytical technique, acceptance criteria, or method performance characteristics requires a PAS.',
            ichReference: 'ICH Q2(R2) & ICH Q14',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.2.c',
    code: 'B.II.d.2.c',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Replacement or major modification of a DP potency bioassay or critical CQA analytical procedure',
    description:
      'Replacement or substantial modification of a biological, immunological, immunochemical, cell-based potency bioassay, sterility/endotoxin rapid method, or critical CQA analytical procedure used for Drug Product release or stability testing.',
    keywords: [
      'B.II.d.2.c',
      'dp potency bioassay',
      'biological test method',
      'replace potency assay',
      'rapid sterility',
      'cell-based bioassay',
      'critical cqa method',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Replacing cell-based CDC/ADCC potency or FcRn binding assays requires relative potency linearity (50–150%) and stability-indicating correlation.',
      'Recombinant Protein': 'Bridging between in vivo animal bioassay and in vitro cell-based/binding ELISA requires parallel lot testing across aged/stressed samples.',
      Vaccine: 'Switching in vivo vaccine potency to an in vitro antigen ELISA/PCR requires 3-month/end-of-shelf-life stability correlation.',
      'Cell & Gene Therapy': 'Transitioning to rapid PCR mycoplasma, BacT/ALERT sterility, or automated transduction potency requires USP <1223> / Ph. Eur. 5.1.6 validation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change solely adopting an updated official Pharmacopoeial (IP/Ph. Eur./USP) method replacing an in-house physico-chemical/endotoxin procedure (not potency/sterility)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, replacing or modifying a biological potency bioassay or sterility procedure requires a Level II Notifiable Change or Level I Supplement depending on CQA/specification impact.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Pharmacopoeial Adoption)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Pharmacopoeial Test Adoption)',
          filingTier: 'Level II Notifiable Change — Replacement With Official Monograph Method',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.5.2 / 3.2.P.5.3',
            'Method verification report (suitability/inhibition-enhancement) on 3 DP lots',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Replacement of Analytical Procedure)',
            regulatoryExcerpt:
              'Replacement of an approved analytical procedure or adoption of a pharmacopoeial alternative for biological products requires Notifiable Change review with suitability/bridging data.',
            ichReference: 'ICH Q2(R2) & IP General Chapters',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Potency Bioassay / Sterility Replacement)',
          subCode: 'CDSCO Sec. 4.2.4 / Level I (Biological Potency / Critical Method)',
          filingTier: 'Level I Supplement — DP Potency Bioassay / Critical Method Replacement',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.5.2 / 3.2.P.5.3',
            'Full ICH Q2(R2) bioassay validation (parallelism, relative potency accuracy, intermediate precision)',
            'Side-by-side bridging on fresh, aged, and stressed DP lots confirming stability-indicating capability',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Replacement of Biological Potency / Sterility Assay)',
            regulatoryExcerpt:
              'Replacing a biological potency bioassay, sterility method, or critical CQA assay alters release acceptance criteria and requires a Level I Supplement.',
            ichReference: 'ICH Q2(R2), ICH Q6B & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the DP potency or biological method replacement pre-agreed under an approved EMA PACMP (B.II.g.5.c)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.2.c, substantial changes to or replacement of a biological, immunological, or immunochemical test method are strictly Type II (unless governed by an approved PACMP).',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Implementation)',
          subCode: 'EMA B.II.g.5.c (under B.II.d.2.c)',
          filingTier: 'Type IB — Potency / Biological Method Replacement via PACMP',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB referencing approved PACMP',
            'Bioassay validation & side-by-side bridging report meeting all PACMP acceptance criteria',
            'Updated Module 3.2.P.5.1–5.3',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.d.2.c',
            regulatoryExcerpt:
              'Implementation of a pre-agreed biological analytical method replacement under an approved PACMP is Type IB.',
            ichReference: 'ICH Q12 & ICH Q14',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.d.2.c',
          filingTier: 'Type II — Replacement / Substantial Change to Biological DP Method',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.d.2.c) & Module 2.3 QOS',
            'Full ICH Q2(R2) & Ph. Eur. 5.3 validation of biological/immunochemical potency assay',
            'Parallel testing across commercial, stressed, and stability DP batches (3.2.P.5.3 / 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.2.c (Biological/Immunological/Immunochemical Method)',
            regulatoryExcerpt:
              'Substantial changes to or replacement of a biological, immunological, or immunochemical test method (or rapid microbiological/sterility method) for the finished product are classified as Type II.',
            ichReference: 'ICH Q2(R2), Ph. Eur. 5.3 & Ph. Eur. 5.1.6',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the replacement of the DP potency bioassay or critical CQA method executed under an FDA-approved Comparability Protocol (21 CFR 601.12(e))?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.4 / 3.2.P.5, replacing a potency bioassay or changing analytical technique requires a PAS unless an approved CP permits CBE-30.',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — Bioassay Replacement',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter citing approved CP',
            'Bioassay validation & side-by-side bridging report per CP criteria',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.5',
            regulatoryExcerpt:
              'When an approved Comparability Protocol specifies CBE-30 reporting for a potency assay replacement and all bridging criteria pass, CBE-30 may be submitted.',
            ichReference: 'ICH Q12 & ICH Q14',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.S.4 & 3.2.P.5 (Method Replacement)',
          filingTier: 'Major Change — PAS (DP Potency Bioassay / Critical Method Replacement)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.5.1–5.3 & full USP <1032>/<1033>/<1034> bioassay validation',
            'Side-by-side bridging on release & stability samples confirming potency equivalence',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.S.4 / 3.2.P.5 (Replacing Analytical Procedure)',
            regulatoryExcerpt:
              'Replacing an approved Drug Product potency bioassay, sterility test, or critical CQA analytical procedure requires a Prior Approval Supplement (PAS).',
            ichReference: 'USP <1032>/<1033> & ICH Q2(R2)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.d.2.d',
    code: 'B.II.d.2.d',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Qualification of a new Working Reference Standard vs. Primary Reference Standard for biologics',
    description:
      'Establishment and qualification of a new lot of a Secondary / Working Reference Standard (WRS) against the existing Primary Reference Standard under an approved protocol, versus qualification of a new Primary Reference Standard (PRS) or switch between Ph. Eur./WHO international standard and in-house primary standard.',
    keywords: [
      'B.II.d.2.d',
      'B.II.g.5',
      'working reference standard',
      'primary reference standard',
      'reference standard',
      'reference material',
      'wrs',
      'prs',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Calibrate potency (100% assigned or relative potency ratio), glycan profile, charge variants, and extinction coefficient against PRS.',
      'Recombinant Protein': 'Perform orthogonal structural/MS characterization when establishing a new Primary Reference Standard.',
      Vaccine: 'For vaccines, re-calibration against WHO International Standard or regional OCABR reference prevents potency drift.',
      'Cell & Gene Therapy': 'Viral vector reference standard qualification requires capsid titer, vector genome (ddPCR), and infectious potency calibration.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is this a subsequent Working Reference Standard (WRS) qualification calibrated against the approved Primary Standard per an approved qualification protocol (non-vaccine)?',
        conditionTooltip:
          'Under CDSCO Section 3.2.P.5 (Reference Standards), subsequent qualification of a Working Reference Standard per an approved protocol (Cond 2–3, non-vaccine) is Level III Annual Notification; qualifying a new Primary Reference Standard or changing without approved protocol is Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 3.2.P.5 / Level III (Working Ref Standard per Protocol)',
          filingTier: 'Level III Annual Notification — Subsequent WRS Qualification',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.6 (Reference Standards)',
            'WRS Qualification Report showing full conformance to pre-approved protocol criteria',
            'CoA & assigned potency / bridging comparison against Primary Reference Standard',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 3.2.P.5 / 4.2.4 (Reference Standards — Subsequent Qualification, Cond 2–3)',
            regulatoryExcerpt:
              'Subsequent qualification of a Working Reference Standard in accordance with an approved qualification protocol (Conditions 2–3, excluding vaccines) qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q6B Section 2.1.3 & WHO TRS 932',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (New Primary Reference Standard / Vaccine)',
          subCode: 'CDSCO Sec. 3.2.P.5 / Level II (Primary Reference Standard)',
          filingTier: 'Level II Notifiable Change — New Primary / House Reference Standard',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & complete Module 3.2.P.6',
            'Full structural characterization, multi-lab potency calibration (vs. WHO/Ph. Eur./legacy PRS), & stability protocol',
            'ICH Q5E comparability bridging data confirming zero potency drift',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 3.2.P.5 / 4.2.4 (Qualification of Primary Reference Standard)',
            regulatoryExcerpt:
              'Qualification of a new Primary Reference Standard, switching pharmacopoeial to in-house standard, or qualifying a vaccine reference standard requires a Level II Notifiable Change.',
            ichReference: 'ICH Q6B & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the reference standard replacement strictly a Working Reference Standard (or pre-agreed biological reference standard) covered by an approved EMA qualification protocol?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.d.2.c / B.II.g.5, replacing a biological reference preparation NOT covered by an approved protocol is Type II; replacement per an approved protocol is Type IA_IN / Type IB.',
        if_yes: {
          classification: 'EMA Type IB (or Type IA_IN under Approved Protocol)',
          subCode: 'EMA B.II.g.5.c / B.II.g.5.a (Approved Reference Standard Protocol)',
          filingTier: 'Type IA_IN / Type IB — Working Reference Standard per Approved Protocol',
          severity: 'moderate',
          timeline: 'Immediate (IA_IN if protocol pre-approved for IA_IN) / 30 days (Type IB)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (B.II.g.5.c / B.II.g.5.a) & Module 1.0 Cover Letter',
            'WRS Qualification Report verifying all pre-approved acceptance criteria',
            'Updated Module 3.2.P.6 (Reference Standards)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.a / B.II.g.5.c (Replacement per Approved Protocol)',
            regulatoryExcerpt:
              'Replacement of a biological reference preparation in accordance with a previously approved qualification protocol is filed under PACMP/approved protocol provisions (Type IA_IN / Type IB).',
            ichReference: 'Ph. Eur. 5.12 & ICH Q12',
          },
        },
        if_no: {
          classification: 'EMA Type II (New Primary Biological Reference Standard)',
          subCode: 'EMA B.II.d.2.c (Biological Reference Preparation — No Protocol)',
          filingTier: 'Type II — New Primary Reference Standard / Without Approved Protocol',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.d.2.c) & Module 2.3 QOS',
            'Full structural characterization, potency assignment against WHO/Ph. Eur./legacy PRS, & stability plan (3.2.P.6)',
            'ICH Q5E comparability report confirming continuity of potency units',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.d.2.c (Biological Reference Standard Not in Approved Protocol)',
            regulatoryExcerpt:
              'Qualification or replacement of a biological reference standard/preparation not covered by an approved protocol is classified as Type II.',
            ichReference: 'Ph. Eur. 5.12 & ICH Q6B',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is this a new lot/member of a Working Reference Material qualified strictly according to an FDA-approved reference standard qualification protocol?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.5 / 3.2.P.6, qualifying a new Working Reference Standard lot per an approved protocol is Annual Report (AR); qualifying a Working Standard WITHOUT an approved protocol or changing a Primary Standard (in-house <-> national/international) is PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.6 (WRS per Approved Protocol)',
          filingTier: 'Minor Change — Annual Report (Working Reference Standard per Protocol)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.6',
            'Qualification data confirming all pre-approved protocol criteria and potency assignment passed',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.S.5 / 3.2.P.6 (Working Reference Material)',
            regulatoryExcerpt:
              'Qualification of a new lot, source, or member of a Working Reference Material according to an FDA-approved protocol may be submitted in the Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q6B',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.6 (Primary Reference Standard / No Protocol)',
          filingTier: 'Major Change — PAS (Primary Reference Standard or Unapproved Protocol)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Complete Module 3.2.P.6 characterization, potency bridging vs. legacy PRS/WHO, & stability protocol',
            'ICH Q5E analytical comparability proving continuity of biological activity',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.S.5 / 3.2.P.6 (Primary Reference Standard)',
            regulatoryExcerpt:
              'Qualifying a new Primary Reference Standard, switching between in-house and national/international standards, or qualifying a Working Standard without an approved protocol requires a PAS.',
            ichReference: '21 CFR 601.12(b) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.II.e.1.a',
    code: 'B.II.e.1.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in qualitative or quantitative composition of DP primary container closure system',
    description:
      'Change in the qualitative polymer/glass/elastomer composition or coating of the primary packaging in direct contact with the biological Drug Product (e.g., switching uncoated bromobutyl stopper to fluoropolymer-coated stopper, Type I borosilicate glass to cyclic olefin polymer (COP), or silicone oil formulation change).',
    keywords: [
      'B.II.e.1.a',
      'B.II.e.1.a.3',
      'container closure composition',
      'fluoropolymer coated stopper',
      'bromobutyl',
      'silicone oil',
      'cyclic olefin polymer',
      'primary container material',
    ],
    cmcImpact: 'Container Closure & Devices',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Assess protein adsorption, silicone-oil-induced aggregation, tungsten/leachables, and sub-visible particulates across shelf life.',
      'Recombinant Protein': 'Perform full extractables & leachables (USP <1663>/<1664>) and container closure integrity (CCI) validation.',
      Vaccine: 'Verify adjuvant binding to stopper/glass surfaces and pH stability in modified Type I glass.',
      'Cell & Gene Therapy': 'Cryogenic vial/bag elastomer flexibility and seal integrity at -80°C / -150°C must be revalidated.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the modification strictly a non-contact quality improvement preserving identical material type/dimensions (e.g., thicker Type I glass wall, Conditions 1–3 of Section 4.2.6)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.6, modifying primary container closure composition (new coating, elastomer, polymer) requires a Level II Notifiable Change (or Level I Supplement if new presentation/sterility risk); identical-material quality improvements meeting Cond 1–3 are Level III Annual Notification.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.6 / Level III (CCS Quality Improvement, Cond 1–3)',
          filingTier: 'Level III Annual Notification — Same Material/Dimensions CCS Improvement',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.7 (Container Closure System)',
            'Confirmation of identical contact material/dimensions & CCI verification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 (Container Closure System — Conditions 1–3)',
            regulatoryExcerpt:
              'Minor CCS modifications maintaining identical container type, contact materials, shape, and dimensions (e.g., thicker glass wall, Conditions 1–3) qualify as Level III Annual Notification.',
            ichReference: 'ICH Q8(R2) & Ph. Eur. 3.2.1',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (or Level I if High Leachables/CQA Risk)',
          subCode: 'CDSCO Sec. 4.2.6 / Level II (Modified CCS Coating / Elastomer)',
          filingTier: 'Level II Notifiable Change — Primary Container Composition Modification',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.7 / 3.2.P.2.4',
            'Extractables & leachables screening, CCI validation (USP <1207>), & ICH Q5E comparability',
            '3-month accelerated and ongoing real-time stability data (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 (Modification of CCS — New Coating / Stopper)',
            regulatoryExcerpt:
              'Modification of primary container closure composition (such as new stopper elastomer, fluoropolymer coating, or polymer resin) requires a Level II Notifiable Change with stability and CCI data.',
            ichReference: 'USP <1663>/<1664> & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the qualitative/quantitative packaging composition change strictly for a NON-sterile, NON-biological DP (note: all sterile biologicals fall under B.II.e.1.a.3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.e.1.a.3, changing qualitative or quantitative composition of immediate packaging for sterile or biological medicinal products is strictly Type II.',
        if_yes: {
          classification: 'EMA Type IA / IB (Non-Sterile Non-Biological Only)',
          subCode: 'EMA B.II.e.1.a.1 / B.II.e.1.a.2 (Non-Sterile Only)',
          filingTier: 'Type IA / IB — Immediate Packaging Composition (Non-Sterile)',
          severity: 'minor',
          timeline: 'Notify within 12 months (IA) / 30 days (IB)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & updated Module 3.2.P.7',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.1.a.1–2 (Non-Sterile Immediate Packaging)',
            regulatoryExcerpt:
              'Type IA/IB immediate packaging composition updates apply strictly to solid/semi-solid non-sterile dosage forms.',
            ichReference: 'EMA Plastic Immediate Packaging Materials Guideline',
          },
        },
        if_no: {
          classification: 'EMA Type II (Sterile / Biological Immediate Packaging)',
          subCode: 'EMA B.II.e.1.a.3',
          filingTier: 'Type II — Immediate Packaging Composition (Sterile / Biological DP)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.e.1.a.3) & Quality Overall Summary (Module 2.3)',
            'Updated Module 3.2.P.7, Ph. Eur. 3.2.1/3.2.9 compliance, & extractables/leachables assessment',
            'Container Closure Integrity (CCI), ICH Q5E comparability (particulates/aggregation), & ICH Q5C stability',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.1.a.3 (Immediate Packaging — Sterile & Biological Products)',
            regulatoryExcerpt:
              'Change in qualitative or quantitative composition of the immediate packaging for sterile medicinal products and biological/immunological medicinal products is classified as Type II.',
            ichReference: 'Ph. Eur. 3.2, ICH Q5E & EMA Guideline on Plastic Immediate Packaging',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change solely a non-product-contact secondary component (e.g., flip-off aluminum crimp cap color/seal with validated CCI) without changing contact glass/polymer/elastomer?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.7, changing product-contact container closure material/composition requires a PAS, whereas changing non-contact crimp/flip cap with validated CCI is Annual Report.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.7 (Non-Contact Crimp/Flip Cap)',
          filingTier: 'Minor Change — Annual Report (Non-Product-Contact Seal Component)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.7',
            'Container Closure Integrity (CCI) verification confirming unchanged seal performance',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.P.7 (Crimp Cap / Flip Cap)',
            regulatoryExcerpt:
              'Change in a non-product-contact crimp cap or flip cap (with validated Container Closure Integrity) may be reported in the Annual Report.',
            ichReference: 'USP <1207> & 21 CFR 601.12(d)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.7 (Primary Contact Material Change)',
          filingTier: 'Major Change — PAS (Primary Container Closure Composition Change)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.7, USP <660>/<381>/<1663>/<1664> extractables & leachables',
            'CCI validation (USP <1207>), ICH Q5E comparability, & comparative stability (3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.7 (Primary Container Closure Material)',
            regulatoryExcerpt:
              'Adding or replacing a primary container closure component that alters the product-contact material, elastomer formulation, or coating requires a Prior Approval Supplement (PAS).',
            ichReference: 'FDA Container Closure Guidance (1999) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.II.e.1.b',
    code: 'B.II.e.1.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in type of primary container closure or addition of new presentation (vial to PFS, cartridge, or autoinjector)',
    description:
      'Change in type of immediate packaging or addition of a new primary container presentation (such as transitioning from Type I glass vial to Pre-Filled Syringe (PFS), pen-injector cartridge, autoinjector combination product, or multi-dose container), or deletion of a presentation.',
    keywords: [
      'B.II.e.1.b',
      'B.II.e.1.b.2',
      'B.II.e.1.b.3',
      'pre-filled syringe',
      'pfs',
      'prefilled syringe',
      'autoinjector',
      'cartridge',
      'vial to pfs',
      'new presentation',
      'container closure type',
    ],
    cmcImpact: 'Container Closure & Devices',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'PFS/autoinjector transitions require break-loose/glide-force testing, needle-shield integrity, extractables/leachables (silicone/tungsten), and human factors validation.',
      'Recombinant Protein': 'Verify multi-dose cartridge vs. single-dose vial antimicrobial effectiveness and dose accuracy (ISO 11608).',
      Vaccine: 'Glass vial-to-PFS transitions require dead-volume/extractable dose verification and needle-gauge immunogenicity/injection-site checks.',
      'Cell & Gene Therapy': 'Transitioning vials to cryogenic bags or dual-chamber syringes requires thaw-kinetics and cell viability comparability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly the DELETION of one approved container presentation while another approved container presentation remains marketed?',
        conditionTooltip:
          'Under CDSCO Section 4.2.6, deleting an approved CCS presentation is Level III Annual Notification; adding a new syringe/autoinjector presentation (Sec. 4.2.1 Supporting Data 14) or switching single-dose to multi-dose requires Level II Notifiable Change / Level I Supplement + Medical Device qualification.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Deletion of CCS Presentation)',
          subCode: 'CDSCO Sec. 4.2.6 / Level III (Deletion of CCS)',
          filingTier: 'Level III Annual Notification — Deletion of Container Presentation',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.7',
            'Updated SmPC / Package Insert removing discontinued presentation',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 (Deletion of Container Closure Presentation)',
            regulatoryExcerpt:
              'Deletion of an approved container closure system presentation (while at least one approved presentation remains active) qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q10',
          },
        },
        if_no: {
          classification: 'CDSCO Level I Supplement / Level II + Medical Device Rules Qualification',
          subCode: 'CDSCO Sec. 4.2.1 (New Presentation — Syringes/Autoinjector) / Sec. 4.2.6',
          filingTier: 'Major / Conditional Change — New PFS / Cartridge / Autoinjector Presentation',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (DCGI + Medical Device Division Review Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & full Module 3.2.P.7 + Device Master File (ISO 11608 / Supporting Data 14)',
            'Break-loose/glide force, CCI, extractables/leachables, & ICH Q5E comparability (3 lots)',
            'Real-time & accelerated stability (3–6 months) + PK/usability/human factors bridging (if autoinjector)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Addition of New Presentation: Syringes to Vials) & Section 4.2.6',
            regulatoryExcerpt:
              'Adding a new presentation (e.g., vial to pre-filled syringe/autoinjector) or converting single-dose to multi-dose requires device qualification (Supporting Data 14), ICH Q5E comparability, and DCGI prior review.',
            ichReference: 'ICH Q5E & Medical Devices Rules 2017',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly the DELETION of a type of immediate packaging that does not lead to deletion of an entire strength/pharmaceutical form (B.II.e.1.b.3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, B.II.e.1.b.3 (deletion of immediate packaging type) is Type IA; B.II.e.1.b.2 (change in type/addition of new container for sterile & biological products, e.g., vial to PFS) is Type II.',
        if_yes: {
          classification: 'EMA Type IA (Deletion of Container Type)',
          subCode: 'EMA B.II.e.1.b.3',
          filingTier: 'Type IA — Deletion of Immediate Packaging Type',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF (B.II.e.1.b.3) & Module 1.0 Cover Letter',
            'Updated SmPC, Labelling, Package Leaflet, & Module 3.2.P.7',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.1.b.3 (Deletion of Immediate Packaging Type)',
            regulatoryExcerpt:
              'Deletion of a type of container closure presentation (without deleting a strength or pharmaceutical form) is classified as Type IA.',
            ichReference: 'EU Notice to Applicants',
          },
        },
        if_no: {
          classification: 'EMA Type II (Vial to PFS / Autoinjector — MDR Art. 117)',
          subCode: 'EMA B.II.e.1.b.2',
          filingTier: 'Type II — New Immediate Packaging Type (Sterile / Biological)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.e.1.b.2), Module 2.3 QOS, & updated SmPC/PL',
            'EU MDR Article 117 Notified Body Opinion (for integral PFS / autoinjector device)',
            'Full Module 3.2.P.7, ISO 11608 / Ph. Eur. 3.2.8 functional tests, extractables/leachables, & CCI',
            'ICH Q5E comparability & ICH Q5C stability studies (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.1.b.2 (Change in Type or Addition of Container — Sterile/Biological)',
            regulatoryExcerpt:
              'Change in the type of container or addition of a new primary container (e.g., vial to Pre-Filled Syringe/cartridge/autoinjector) for sterile or biological products is classified as Type II (with EU MDR Art. 117 Notified Body opinion for integral devices).',
            ichReference: 'EU MDR 2017/745 Art. 117, ISO 11608 & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change strictly DELETING one approved container closure system when multiple approved presentations remain marketed?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.7, deleting one CCS when multiple remain approved is Annual Report (AR); adding a new presentation (vial to PFS/autoinjector) or changing primary CCS type is PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.7 (Delete CCS Presentation)',
          filingTier: 'Minor Change — Annual Report (Deletion of Secondary CCS Presentation)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.7',
            'Updated Prescribing Information removing deleted presentation',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.P.7 (Deleting One CCS Presentation)',
            regulatoryExcerpt:
              'Deleting an approved container closure presentation when other approved presentations remain available is submitted in the Annual Report.',
            ichReference: '21 CFR 601.12(d)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement — Combination Product / 21 CFR Part 4)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.7 (New PFS / Autoinjector Presentation)',
          filingTier: 'Major Change — PAS (New Primary Presentation / Drug-Device Combination)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (CDER/CBER + CDRH Consult Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Module 3.2.P.7 + Module 3.2.R Design Controls (21 CFR 820.30 / 21 CFR Part 4, ISO 11608)',
            'Human Factors validation (if autoinjector/pen), CCI, extractables/leachables, & ICH Q5E comparability',
            '3-lot DP stability (3.2.P.8) & PK/bioequivalence bridging (if required)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.7 (Adding New Presentation / PFS / Device)',
            regulatoryExcerpt:
              'Adding a new container closure presentation (such as transitioning from a vial to a Pre-Filled Syringe, cartridge, or autoinjector) requires a Prior Approval Supplement (PAS) with combination product design controls.',
            ichReference: '21 CFR Part 4, FDA Human Factors Guidance & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.II.e.2.a',
    code: 'B.II.e.2.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in primary packaging specifications or elastomeric stopper/plunger dimensions & headspace',
    description:
      'Change in specification limits, physical shape/dimensions (vial neck/body diameter, syringe flange/plunger geometry, container headspace-to-fill ratio), or elastomeric stopper/plunger design for a biological Drug Product primary container.',
    keywords: [
      'B.II.e.2.a',
      'B.II.e.2',
      'B.II.e.4.b',
      'B.II.e.4.c',
      'stopper dimensions',
      'plunger dimensions',
      'headspace',
      'packaging specification',
      'vial dimensions',
    ],
    cmcImpact: 'Container Closure & Devices',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Headspace oxygen and surface-area-to-volume changes directly accelerate methionine/tryptophan oxidation and interfacial aggregation.',
      'Recombinant Protein': 'Verify lyophilization stopper vent-slot geometry and post-crimping residual seal force (RSF).',
      Vaccine: 'Confirm stopper needle-puncture self-sealing / coring resistance for multi-dose vaccine vials.',
      'Cell & Gene Therapy': 'Verify cryogenic seal compression force and thermal contraction match between glass/COP vial and elastomer.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly tightening an incoming CCS specification limit OR preserving identical contact material, shape, and internal dimensions (Conditions 1–3 of Section 4.2.6)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.6, CCS modifications maintaining identical type, material, shape, and dimensions (Cond 1–3) are Level III Annual Notification; changing container dimensions, headspace, or stopper geometry requires Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.6 / Level III (Tightened CCS Spec / Same Dimensions)',
          filingTier: 'Level III Annual Notification — Tightened CCS Spec / Identical Geometry',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.7',
            'Comparative CCS specification / dimensional drawing & CCI check',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 (Container Closure System — Conditions 1–3)',
            regulatoryExcerpt:
              'Tightening primary packaging specifications or modifying CCS without changing material, shape, or internal dimensions (Conditions 1–3) qualifies as Level III Annual Notification.',
            ichReference: 'ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Dimension / Headspace / Stopper Design)',
          subCode: 'CDSCO Sec. 4.2.6 / Level II (Modified Dimensions / Headspace)',
          filingTier: 'Level II Notifiable Change — Primary Container Dimension / Headspace Change',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.7',
            'Container Closure Integrity (CCI), residual seal force, & extractable volume verification',
            'Comparative stability (3 months accelerated + real-time) assessing headspace oxidation/aggregation',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 (Modification of CCS Dimensions / Stopper Geometry)',
            regulatoryExcerpt:
              'Modifying primary container dimensions, headspace ratio, or stopper/plunger geometry requires a Level II Notifiable Change with CCI and stability data.',
            ichReference: 'ICH Q5C & USP <1207>',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the packaging change strictly tightening packaging specs (B.II.e.2.a) OR modifying non-fundamental sterile container dimensions backed by 6-month stability on 3 batches (B.II.e.4.c Cond 1–3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, tightening CCS spec is Type IA (B.II.e.2.a); sterile container shape/dimension change with 6m biological stability is Type IB (B.II.e.4.c); changing a fundamental container part affecting delivery/safety/stability is Type II (B.II.e.4.b).',
        if_yes: {
          classification: 'EMA Type IA (Spec Tightening) / Type IB (Dimension Change + 6m Stability)',
          subCode: 'EMA B.II.e.2.a (IA) / B.II.e.4.c (IB)',
          filingTier: 'Type IA (Tightened CCS Spec) or Type IB (Sterile Dimension Change w/ Cond 1–3)',
          severity: 'moderate',
          timeline: 'Notify within 12 months (IA) / 30 calendar days (IB)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (B.II.e.2.a or B.II.e.4.c) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.7, dimensional drawings, & CCI verification',
            'For B.II.e.4.c biologicals: 6 months comparative stability data on 3 batches (Condition 3)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.2.a & B.II.e.4.c (Shape/Dimensions — Sterile Product)',
            regulatoryExcerpt:
              'Tightening immediate packaging specifications is Type IA (B.II.e.2.a); changing shape/dimensions of a sterile biological container without changing a fundamental delivery part is Type IB when supported by 6 months stability on 3 batches (Condition 3).',
            ichReference: 'ICH Q5C & Ph. Eur. 3.2.9',
          },
        },
        if_no: {
          classification: 'EMA Type II (Fundamental Container / Headspace Change)',
          subCode: 'EMA B.II.e.4.b',
          filingTier: 'Type II — Fundamental Packaging Dimension / Device Delivery Change',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.e.4.b) & Module 2.3 QOS',
            'Full Module 3.2.P.7, CCI, functional delivery testing, & ICH Q5E comparability',
            'ICH Q5C real-time & accelerated stability data (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.4.b (Fundamental Part Affecting Delivery/Stability)',
            regulatoryExcerpt:
              'Change in shape or dimensions affecting a fundamental part of the packaging material that impacts product delivery, use, safety, or stability is classified as Type II.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the change keep all primary container/stopper internal dimensions, headspace, and product-contact geometry strictly unchanged (tightening incoming QC specs only)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.7, changing primary container closure dimensions, ports/tubing, or headspace requires a PAS; tightening incoming CCS QC specs without changing dimensions is Annual Report.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.7 (Tightened CCS QC Spec Only)',
          filingTier: 'Minor Change — Annual Report (Tightening CCS Spec, Same Dimensions)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.7',
            'Comparative incoming packaging specification table',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.P.7 (CCS Acceptance Criteria)',
            regulatoryExcerpt:
              'Tightening incoming specifications for approved container closure components without modifying dimensions or contact materials is reported in the Annual Report.',
            ichReference: '21 CFR 601.12(d)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.7 (Container Dimensions / Headspace)',
          filingTier: 'Major Change — PAS (Modified CCS Dimensions / Stopper / Headspace)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.7 dimensional drawings, CCI validation (USP <1207>), & machineability',
            'Stability data evaluating headspace/surface-area impact on protein oxidation/aggregation (3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.7 (Change in CCS Dimensions)',
            regulatoryExcerpt:
              'Changing primary container closure dimensions, stopper/plunger geometry, or headspace-to-fill volume ratio requires a Prior Approval Supplement (PAS).',
            ichReference: 'USP <1207> & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.II.e.7.a',
    code: 'B.II.e.7.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in supplier of primary container closure components (RTU/RTS sterile vs. non-sterile components)',
    description:
      'Addition, replacement, or deletion of a supplier/manufacturer of primary container closure components (glass vials, syringes, cartridges, elastomeric stoppers/plungers)—distinguishing Ready-to-Use/Ready-to-Sterilize (RTU/RTS) pre-sterilized components from bulk non-sterile components sterilized in-house.',
    keywords: [
      'B.II.e.7.a',
      'B.II.e.7.b',
      'ccs supplier',
      'stopper supplier',
      'vial supplier',
      'rtu',
      'rts',
      'ready to use',
      'packaging supplier',
    ],
    cmcImpact: 'Container Closure & Devices',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Pre-sterilized RTU syringe/vial suppliers require gamma/EtO sterilization residual and silicone-oil uniformity verification.',
      'Recombinant Protein': 'Verify glass delamination propensity (USP <1660>) and identical elastomeric formulation across vial/stopper suppliers.',
      Vaccine: 'Confirm identical endotoxin depyrogenation and stopper moisture-vapor transmission across alternate suppliers.',
      'Cell & Gene Therapy': 'For disposable primary cryo-bags/vials, verify identical film resin and weld integrity across vendors.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the component a NON-sterile primary CCS component (washed/sterilized in-house) with identical type, contact material, dimensions, and specs (Conditions 1–2 of Section 4.2.6)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.6, replacing/adding a supplier of a NON-sterile CCS component with identical material/dimensions/specs (Cond 1–2) is Level III Annual Notification; changing a supplier of a STERILE/RTU CCS component requires Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Non-Sterile CCS Supplier)',
          subCode: 'CDSCO Sec. 4.2.6 / Level III (Non-Sterile CCS Supplier, Cond 1–2)',
          filingTier: 'Level III Annual Notification — Alternate Non-Sterile CCS Supplier',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.7',
            'Comparative vendor CoAs, identical material/dimension drawings, & CCI confirmation',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 (Supplier of CCS Component — Conditions 1–2)',
            regulatoryExcerpt:
              'Addition or replacement of a supplier for a non-sterile CCS component maintaining identical type, material, shape, dimensions, and specifications (Conditions 1–2) is a Level III Annual Notification.',
            ichReference: 'ICH Q10 & USP <1207>',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Sterile / RTU CCS Supplier)',
          subCode: 'CDSCO Sec. 4.2.6 / Level II (Sterile / RTU CCS Supplier)',
          filingTier: 'Level II Notifiable Change — Pre-Sterilized / RTU CCS Component Supplier',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.7',
            'Vendor sterilization/depyrogenation validation summary (EtO/gamma/steam), CCI, & 3-lot verification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 (Supplier of Sterile / RTU CCS Component)',
            regulatoryExcerpt:
              'Addition or replacement of a supplier providing pre-sterilized / Ready-to-Use (RTU) primary CCS components requires a Level II Notifiable Change with sterilization and CCI data.',
            ichReference: 'PIC/S Annex 1 & USP <1207>',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the alternate packaging supplier provide an IDENTICAL component (same chemical composition, design, specs, and identical sterilization method/CE status, Conditions 1–4 of B.II.e.7.b)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.e.7, deletion of a supplier (B.II.e.7.a) or replacement/addition of a supplier meeting identical composition/design/sterilization Conditions 1–4 (B.II.e.7.b) is Type IA; otherwise Type IB/II.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.e.7.b (Replacement/Addition) / B.II.e.7.a (Deletion)',
          filingTier: 'Type IA — Identical CCS Component Supplier (Conditions 1–4)',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF (B.II.e.7.b or B.II.e.7.a) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.7 confirming identical composition, design, specs, & sterilization method',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.7.a & B.II.e.7.b (Change in Supplier of Packaging Component)',
            regulatoryExcerpt:
              'Deletion (B.II.e.7.a) or replacement/addition (B.II.e.7.b) of a supplier for a primary packaging component or device with identical composition, design, specifications, and sterilization is Type IA.',
            ichReference: 'Ph. Eur. 3.2 & EU GMP Annex 1',
          },
        },
        if_no: {
          classification: 'EMA Type IB / Type II (Different Sterilization / Component Specs)',
          subCode: 'EMA B.II.e.7.z / B.II.e.1.a.3 (Modified Sterilization/Material)',
          filingTier: 'Type IB (Sterilization/Spec Difference) or Type II (Contact Material Change)',
          severity: 'moderate',
          timeline: '30 calendar days (Type IB) / 60 days (Type II if contact resin changes)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB or Type II) & Module 3.2.P.7 update',
            'Sterilization validation, CCI, extractables comparison, & stability verification',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.7 (Conditions 1–4 Not Met) & B.II.e.1.a.3',
            regulatoryExcerpt:
              'Where a new primary CCS supplier alters sterilization method, residuals, or material composition, Type IB or Type II assessment is required.',
            ichReference: 'EU GMP Annex 1 & ISO 11135/11137',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the supplier change strictly for NON-RTU/RTS (bulk non-sterile) primary CCS components with unchanged material & dimensions (or a disposable primary bag supplier under CBE-0)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.7: non-RTU/RTS CCS supplier (same material/dimensions) is Annual Report (AR); disposable primary bag supplier (same material) is CBE-0 (601.12(c)(5)); RTU/RTS pre-sterilized CCS supplier is PAS (and moving sterilization site only without changing supplier/material is CBE-30).',
        if_yes: {
          classification: 'USFDA Annual Report (Non-RTU/RTS) / CBE-0 (Disposable Primary Bag)',
          subCode: '21 CFR 601.12(d) / 601.12(c)(5) — Appendix 3.2.P.7 (Non-RTU CCS Supplier)',
          filingTier: 'Minor Change — Annual Report (Non-RTU) or CBE-0 (Disposable Bag)',
          severity: 'minor',
          timeline: 'Notify & Implement (Annual Report or immediate CBE-0 upon FDA receipt)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report summary (or Form FDA 356h CBE-0 for disposable bag) & updated 3.2.P.7',
            'Vendor CoA comparison, identical dimensional drawings, & CCI verification',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d)/(c)(5) & Appendix 3.2.P.7 (Non-RTU CCS & Disposable Bag Supplier)',
            regulatoryExcerpt:
              'Adding or replacing a supplier for non-RTU/RTS primary CCS components with unchanged material and dimensions is an Annual Report change (disposable primary bag supplier with same material is CBE-0).',
            ichReference: '21 CFR 601.12(d) & USP <1207>',
          },
        },
        if_no: {
          classification: 'USFDA PAS (RTU/RTS CCS Supplier) / CBE-30 (Depyrogenation Site Only)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.7 (RTU / RTS CCS Supplier)',
          filingTier: 'Major Change — PAS (Ready-to-Use / Ready-to-Sterilize CCS Supplier)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (PAS) / 30 days (CBE-30 if sterilization site only)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'DMF Letter of Authorization (Type III DMF) & sterilization/depyrogenation validation in 3.2.P.7',
            'CCI validation (USP <1207>), residual EtO/extractables, & 3-lot DP compatibility verification',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.7 (RTU / RTS CCS Component Supplier)',
            regulatoryExcerpt:
              'Adding or replacing a supplier for Ready-to-Use (RTU) or Ready-to-Sterilize (RTS) primary container closure components requires a PAS (changing depyrogenation/sterilization location only without changing supplier/material is CBE-30).',
            ichReference: '21 CFR 601.12(b) & FDA Sterile Drug Products Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.II.e.4.a',
    code: 'B.II.e.4.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in delivery device, needle graduation, or co-packaged administration component',
    description:
      'Addition, replacement, modification, or deletion of a co-packaged or integral measuring/administration device (such as safety needle shield, syringe plunger rod/finger flange, graduated dosing syringe, pen-injector graduation, or vial adapter) supplied with a biological Drug Product.',
    keywords: [
      'B.II.e.4.a',
      'B.II.e.6',
      'B.IV.1',
      'delivery device',
      'needle graduation',
      'needle shield',
      'vial adapter',
      'measuring device',
      'administration device',
    ],
    cmcImpact: 'Container Closure & Devices',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Safety-needle or autoinjector actuation force changes require ISO 11608 functional testing and human factors summative assessment if user-steps alter.',
      'Recombinant Protein': 'Verify pen-injector dose-delivery accuracy across low/mid/high dial graduations (ISO 11608-1).',
      Vaccine: 'Confirm co-packaged needle gauge/length and dead-space accuracy ensure full labeled vaccine dose delivery.',
      'Cell & Gene Therapy': 'Inline administration filter or infusion tubing changes require cell-viability and vector-adsorption verification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the device strictly a non-integral, non-product-contact secondary aid (e.g., plunger rod color, external finger flange, or CDSCO-licensed CE/MD-approved needle swap with identical gauge/dose)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.1 (Supporting Data 14) & 4.2.6, non-integral/identical external device components qualify for Level III/II; modifying an integral delivery device or dose graduation requires Level II Notifiable Change or Level I + Medical Device clearance.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (or Level III for Non-Functional Flange/Cap)',
          subCode: 'CDSCO Sec. 4.2.6 / Level II (Device Aid / Licensed Needle)',
          filingTier: 'Level II Notifiable Change — Equivalent Administration Device / External Aid',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.7',
            'CDSCO Medical Device Registration / ISO 11608 conformity & dose-delivery accuracy check',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Supporting Data 14) & Section 4.2.6',
            regulatoryExcerpt:
              'Equivalent co-packaged measuring or needle components holding valid Medical Device qualification with unchanged dose delivery require a Level II Notifiable Change.',
            ichReference: 'ISO 11608 & Medical Devices Rules 2017',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement + Medical Device Qualification',
          subCode: 'CDSCO Sec. 4.2.1 (Data 14) / Level I (Integral Delivery / Graduation Change)',
          filingTier: 'Level I Supplement — Integral Delivery Device / Dose Graduation Change',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement, Module 3.2.P.7, & Device Master File',
            'Dose accuracy, break-loose/glide force, & human factors usability testing',
            'Updated SmPC / Package Insert Instructions for Use (IFU)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Supporting Data 14 — Device Qualification)',
            regulatoryExcerpt:
              'Modifications to an integral delivery device, dose graduation, or administration system affecting dosing accuracy or user operation require a Level I Supplement with device qualification.',
            ichReference: 'ISO 11608 & ICH Q8(R2)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the device strictly a NON-integrated CE-marked measuring/administration device added/replaced/deleted without affecting the primary container (B.IV.1.a.1 / B.IV.1.b)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.IV.1, adding/replacing (B.IV.1.a.1) or deleting (B.IV.1.b) a non-integrated CE-marked measuring/administration device is Type IA_IN; modifying an integrated device part of primary packaging (B.IV.1.c) is Type II.',
        if_yes: {
          classification: 'EMA Type IA_IN (Immediate Notification)',
          subCode: 'EMA B.IV.1.a.1 (CE-Marked Device) / B.IV.1.b (Deletion)',
          filingTier: 'Type IA_IN — Non-Integrated CE-Marked Measuring / Administration Device',
          severity: 'minor',
          timeline: 'Immediate notification upon implementation (30-day validation)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA_IN Variation eAF (B.IV.1.a.1 or B.IV.1.b) & Module 1.0 Cover Letter',
            'EU Declaration of Conformity / CE Certificate under EU MDR 2017/745',
            'Updated SmPC, Package Leaflet IFU, & Module 3.2.P.7',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.IV.1.a.1 & B.IV.1.b (Measuring/Administration Device)',
            regulatoryExcerpt:
              'Addition or replacement of a CE-marked measuring or administration device not being an integrated part of the primary packaging (B.IV.1.a.1), or deletion (B.IV.1.b), is classified as Type IA_IN.',
            ichReference: 'EU MDR 2017/745 & ISO 11608',
          },
        },
        if_no: {
          classification: 'EMA Type II (Integrated Device / Non-CE Device Change)',
          subCode: 'EMA B.IV.1.c (Integrated Primary Device)',
          filingTier: 'Type II — Integrated Delivery Device / Primary Container Device Change',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.IV.1.c) & Module 2.3 QOS',
            'EU MDR Article 117 Notified Body Opinion (for integral drug-device combination)',
            'ISO 11608 design verification, human factors/usability report, & Module 3.2.P.7',
            'Updated SmPC / IFU',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.IV.1.c (Device Being an Integrated Part of Primary Packaging)',
            regulatoryExcerpt:
              'Addition, replacement, or modification of a measuring or administration device that is an integrated part of the primary packaging (or affects graduation/dosing accuracy) is classified as Type II.',
            ichReference: 'EU MDR Art. 117 & EMA Quality Guideline on Drug-Device Combinations',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change strictly a minor non-functional exterior device update (e.g., plunger rod color or secondary tray change) with zero impact on dose accuracy, CCI, or human factors?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.7 & 21 CFR Part 4, changing functional secondary packaging with no dose/CCI impact is Annual Report; changing needle graduation, integral delivery device mechanics, or Instructions for Use requires CBE-30 or PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.7 (Non-Functional Device Component)',
          filingTier: 'Minor Change — Annual Report (Non-Functional External Component)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.7',
            'Design-control risk assessment confirming zero impact on dose delivery or user interface',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.P.7 (Functional Secondary Packaging)',
            regulatoryExcerpt:
              'Changes to external non-product-contact components (such as plunger rod color or tray) that do not alter dose accuracy, CCI, or Instructions for Use may be submitted in the Annual Report.',
            ichReference: '21 CFR Part 4 & 21 CFR 820.30',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Integral Device / Needle Graduation / IFU Change)',
          subCode: '21 CFR 601.12(b) / 21 CFR Part 4 (Device / Graduation Modification)',
          filingTier: 'Major Change — PAS (Delivery Device Performance / IFU Change)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (CDER/CBER + CDRH Consult Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.7 + Module 3.2.R Design Controls (21 CFR 820.30 / ISO 11608)',
            'Human factors summative evaluation (if graduation/user steps altered) & updated IFU labeling',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & FDA Guidance on Postapproval Changes to Combination Products',
            regulatoryExcerpt:
              'Changes affecting a delivery device\'s dosing graduation, needle gauge, actuation mechanism, or user Instructions for Use have substantial safety/efficacy potential and require a PAS.',
            ichReference: '21 CFR Part 4 & FDA Human Factors Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.II.e.5.a',
    code: 'B.II.e.5.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in secondary pack size, unit count per carton, or track-and-trace serialization',
    description:
      'Addition or deletion of a secondary pack size (number of vials, PFS, or blisters per outer carton, e.g., 1-vial pack to 4-vial hospital multi-pack) or implementation of outer-carton serialization / 2D DataMatrix barcode without altering primary container strength or fill volume.',
    keywords: [
      'B.II.e.5.a',
      'B.II.e.5.a.1',
      'B.II.e.5.a.2',
      'B.II.e.5.b',
      'pack size',
      'unit count',
      'multi-pack',
      'serialization',
      'secondary pack size',
      '2d barcode',
    ],
    cmcImpact: 'Container Closure & Devices',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Verify shipping/cold-chain thermal qualification for larger multi-vial or multi-PFS secondary cartons.',
      'Recombinant Protein': 'Ensure serialization GS1 DataMatrix / QR code readability complies with regional falsified-medicines rules.',
      Vaccine: 'Multi-dose carton pack-size changes (e.g., 10-vial vs. 50-vial EPI packs) require cold-chain volume & barcode alignment.',
      'Cell & Gene Therapy': 'Individualized patient-specific outer cryogenic shippers require strict Chain-of-Identity (COI) barcode verification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the pack-size or serialization change keep the primary container closure, unit fill volume, and approved labeling text unchanged (with valid GS1/QR barcoding per Drugs Rules)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.6 & Drugs Rules (Barcoding/Serialization), adding or deleting secondary pack sizes or implementing outer serialization without altering primary container/strength is Level III Annual Notification (or Level II if new multi-unit dosing regimen).',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.6 / Level III (Pack Size / Serialization)',
          filingTier: 'Level III Annual Notification — Secondary Pack Size / Serialization',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.7 / secondary packaging specs',
            'Updated Carton artwork showing pack count & GS1/2D serialization format',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.6 & Drugs Rules 1945 (Secondary Packaging & Serialization)',
            regulatoryExcerpt:
              'Changing secondary pack count (e.g., 1 vs. 5 vials per carton) or adding track-and-trace serialization on outer cartons without modifying primary container or strength qualifies as Level III Annual Notification.',
            ichReference: 'GS1 Track-and-Trace & ICH Q10',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Dosing/Regimen Pack Change)',
          subCode: 'CDSCO Sec. 4.2.6 / Level II (Pack Size Beyond Approved Regimen)',
          filingTier: 'Level II Notifiable Change — Pack Size Requiring Regimen / Cold-Chain Review',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.7 / Carton-PI labeling',
            'Cold-chain shipping qualification & posology justification for new multi-unit pack',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 & Section 4.2.6 (Pack Size / Presentation Update)',
            regulatoryExcerpt:
              'Secondary pack size changes altering approved dosing pack ranges or shipping/cold-chain configuration require a Level II Notifiable Change.',
            ichReference: 'WHO GDP & ICH Q10',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the new pack size fall strictly WITHIN the range of currently approved pack sizes (or delete a pack size, B.II.e.5.a.1 / B.II.e.5.b)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.e.5: pack size within approved range is Type IA_IN (B.II.e.5.a.1); deletion is Type IA (B.II.e.5.b); pack size OUTSIDE approved range is Type IB (B.II.e.5.a.2) — while changing fill weight/volume of sterile biological is Type II (B.II.e.5.c).',
        if_yes: {
          classification: 'EMA Type IA_IN (Within Range) / Type IA (Deletion)',
          subCode: 'EMA B.II.e.5.a.1 (IA_IN) / B.II.e.5.b (IA)',
          filingTier: 'Type IA_IN (Pack Size Within Range) or Type IA (Pack Deletion)',
          severity: 'minor',
          timeline: 'Immediate notification (IA_IN) / Within 12 months (IA)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (B.II.e.5.a.1 or B.II.e.5.b) & Module 1.0 Cover Letter',
            'Updated SmPC Section 6.5, Labelling (FMD serialization), Package Leaflet, & QRD check',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.5.a.1 & B.II.e.5.b (Change in Pack Size)',
            regulatoryExcerpt:
              'Change in the number of units (e.g., vials/syringes) in a pack within the range of currently approved pack sizes is Type IA_IN (B.II.e.5.a.1); deletion of a pack size is Type IA (B.II.e.5.b).',
            ichReference: 'EU Falsified Medicines Directive (2011/62/EU) & QRD',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Pack Size Outside Range) / Type II (Fill Volume Change)',
          subCode: 'EMA B.II.e.5.a.2 (IB) / B.II.e.5.c (II if Fill Volume)',
          filingTier: 'Type IB — Pack Size Outside Approved Range (or Type II if Fill Volume)',
          severity: 'moderate',
          timeline: '30 calendar days (Type IB) / 60 days (Type II if fill volume altered)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.e.5.a.2) & Module 1.0 Cover Letter',
            'Posology justification confirming new pack count matches approved treatment duration',
            'Updated SmPC, Labelling, Package Leaflet, & shipping/cold-chain validation',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.e.5.a.2 & B.II.e.5.c',
            regulatoryExcerpt:
              'Adding a secondary pack size outside the range of currently approved pack sizes is classified as Type IB (B.II.e.5.a.2); changing the fill weight/volume of a sterile biological DP requires Type II (B.II.e.5.c).',
            ichReference: 'EU QRD Template & ICH Q10',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the pack-size or DSCSA serialization update keep DP strength, formulation, concentration, and primary container fill volume completely unchanged (21 CFR 601.12(f)(3))?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(3) and FDA June 2021 CMC Guidance (p. 7 & Appendix 3.2.P.7), "How Supplied" pack-size or DSCSA barcode/serialization changes without altering strength or formulation are Annual Report (AR).',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(f)(3) & 601.12(d) (How Supplied / Serialization)',
          filingTier: 'Minor Change — Annual Report (Pack Size / DSCSA Serialization)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report labeling/CMC summary & updated SPL / Prescribing Information Section 16 (How Supplied)',
            'Updated Carton artwork (new NDC package code & DSCSA 2D DataMatrix barcode)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(f)(3) & 21 CFR 601.12(d) (How Supplied / Editorial Labeling)',
            regulatoryExcerpt:
              'Changes to the "How Supplied" secondary pack size (number of vials/syringes per carton) or addition of DSCSA serialization barcodes without altering strength or primary container fill are submitted in the Annual Report.',
            ichReference: '21 CFR 601.12(f)(3) & DSCSA',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (If Primary Fill Volume / Strength Altered)',
          subCode: '21 CFR 601.12(c)/(b) — Primary Fill / New Strength',
          filingTier: 'Moderate/Major — CBE-30 (Fill Volume) or PAS (New Strength)',
          severity: 'prior_approval',
          timeline: '30 days (CBE-30) or 120–180 days (PAS)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30 or PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.1, 3.2.P.7, & Prescribing Information / Carton labeling',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b)/(c) & Appendix 3.2.P.1 (Strength / Fill Volume)',
            regulatoryExcerpt:
              'Where a pack update also alters primary container fill volume or total drug content/strength, CBE-30 or PAS applies rather than Annual Report.',
            ichReference: '21 CFR 601.12(b)/(c)',
          },
        },
      },
    },
  },
];
