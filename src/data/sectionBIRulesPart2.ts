import { BiologicRule } from '../types/regulatory';

export const SECTION_BI_RULES_PART_2: BiologicRule[] = [
  {
    id: 'B.I.a.3.a',
    code: 'B.I.a.3.a',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change in DS batch size / harvest volume (within validated range vs. >10-fold scale-up)',
    description:
      'Modification of Drug Substance fermentation/cell culture batch size or downstream harvest volume, distinguishing minor increases within approved/validated scale vs. major >10-fold commercial scale-up.',
    keywords: [
      'B.I.a.3.a',
      'batch size',
      'harvest volume',
      '10-fold',
      'scale up',
      'DS batch size',
      'fermentation volume',
      'validated range',
    ],
    cmcImpact: 'Upstream / Downstream Process',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Verify oxygen transfer (kLa), CO2 stripping, mixing time, and glycan consistency across batch volumes.',
      'Recombinant Protein': 'Assess downstream chromatography column loading and UF/DF membrane flux scaling.',
      Vaccine: 'Confirm antigen yield and inactivation uniformity at larger harvest volumes.',
      'Cell & Gene Therapy': 'Note that viral vector / autologous cell batch size increases often require full comparability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the batch size / harvest volume change strictly within the already-validated equipment scale (<=2-fold, no change to process parameters or CQAs)?',
        conditionTooltip:
          'Batch size adjustments within validated scale may be Moderate; scale-up >2-fold to >10-fold or outside validated parameters requires CDSCO Prior Approval.',
        if_yes: {
          classification: 'CDSCO Moderate Change (Within Validated Scale)',
          subCode: 'CDSCO Cat. II (DS Batch Size B.I.a.3.a)',
          filingTier: 'Moderate Change — Validated Scale Adjustment',
          severity: 'moderate',
          timeline: '60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.2.2',
            'Batch analysis data (minimum 1–3 batches) at proposed scale meeting all DS specifications',
            'Engineering/qualification summary confirming equipment operating within validated ranges',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 / Category II (DS Batch Size Change)',
            regulatoryExcerpt:
              'Changes in Drug Substance batch size within already-validated equipment capacities with unchanged process parameters and specifications are categorized as Moderate Changes.',
            ichReference: 'ICH Q5E & ICH Q11',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required — Scale-Up)',
          subCode: 'CDSCO Cat. III (>10-fold / Outside Validated Scale)',
          filingTier: 'Major Change — Commercial Scale-Up Validation',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & updated Module 3.2.S.2.2 / 3.2.S.2.5',
            '3 consecutive commercial-scale PPQ runs at the new batch size',
            'Full ICH Q5E analytical & biological comparability (new scale vs. legacy scale)',
            '3-month comparative stability data & ongoing stability protocol',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 / Category III (Major Batch Size Scale-Up)',
            regulatoryExcerpt:
              'Increases in biological Drug Substance batch size beyond validated ranges or >10-fold require full PPQ, ICH Q5E comparability, and prior CDSCO approval.',
            ichReference: 'ICH Q5E & WHO Biotherapeutic Guidelines',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the batch size change strictly within the approved range (or <=10-fold for non-biologicals only, whereas for biologicals NO change in process parameters/CQAs and within validated equipment)?',
        conditionTooltip:
          'Under EMA B.I.a.3.a & B.I.a.3.b, biological active substance batch size changes >10-fold or requiring new process validation are Type II; minor validated-range adjustments may be Type IB.',
        if_yes: {
          classification: 'EMA Type IB (Within Validated Range)',
          subCode: 'EMA B.I.a.3.a / B.I.a.3.b (Validated)',
          filingTier: 'Type IB — Minor/Moderate Batch Size Adjustment',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB) & Module 1.0 Cover Letter',
            'Updated Module 3.2.S.2.2 batch formula & scale range',
            'Comparative batch analysis (3 batches) confirming all DS release specifications met',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.3.a / B.I.a.3.b',
            regulatoryExcerpt:
              'Change in batch size of active substance where the change does not adversely affect reproducibility, process parameters, or CQAs within validated equipment limits is evaluated as Type IB.',
            ichReference: 'EMA/CHMP/BWP/187338/2014 (Process Validation)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required — >10-Fold / Scale-Up)',
          subCode: 'EMA B.I.a.3.e / B.I.a.3.b (>10-Fold)',
          filingTier: 'Type II — Major Scale-Up of Biological Active Substance',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary',
            '3-batch PPQ validation at scaled-up volume (Module 3.2.S.2.5)',
            'ICH Q5E comparability report (CQAs, glycans, charge variants, HCP, potency)',
            'Comparative stability data & updated Module 3.2.S.7 commitment',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.3.e (Biological Scale-Up >10-Fold)',
            regulatoryExcerpt:
              'For biological/immunological active substances, a scale-up exceeding validated boundaries or >10-fold batch size increase requires Type II prior approval with full PPQ and ICH Q5E comparability.',
            ichReference: 'ICH Q5E & EMA/CHMP/BWP/187338/2014',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the batch size / harvest volume adjustment strictly within the currently approved/validated equipment scale with no change to critical process parameters or equipment?',
        conditionTooltip:
          'Under 21 CFR 601.12, scaling within validated equipment ranges is CBE-30 (or Annual Report if minor dilution/pooling within approved range); >10-fold or unvalidated scale-up is PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c)(2) / Batch Size',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & Module 1.2 Cover Letter',
            'Updated Module 3.2.S.2.2 batch size and equipment volume parameters',
            'Batch release comparison demonstrating CQA equivalence within approved specifications',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section V.C (Batch Size Within Validated Scale)',
            regulatoryExcerpt:
              'Moderate DS batch size modifications within approved equipment design and validated operating ranges that do not alter process controls may be filed via CBE-30.',
            ichReference: 'ICH Q5E & FDA Process Validation Guidance',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1) / Scale-Up',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Full 3-lot PPQ validation at new batch size (Module 3.2.S.2.5)',
            'ICH Q5E analytical comparability & extended characterization report',
            '3–6 month comparative stability data on commercial-scale DS batches',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section V.C (Scale-Up Beyond Approved Range)',
            regulatoryExcerpt:
              'Scaling up Drug Substance batch size beyond validated equipment boundaries (such as >10-fold or new bioreactor volume) requires a Prior Approval Supplement (PAS) with full PPQ and comparability.',
            ichReference: 'ICH Q5E & ICH Q11',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.4.a',
    code: 'B.I.a.4.a',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Tightening of DS In-Process Control (IPC) limits',
    description:
      'Narrowing or tightening of acceptance criteria for an existing Drug Substance In-Process Control (IPC) parameter (e.g., tighter bioburden, endotoxin, pH, or titer IPC limit) without changing the analytical test method.',
    keywords: [
      'B.I.a.4.a',
      'tightening IPC',
      'in-process control',
      'IPC limits',
      'narrowing limits',
      'stricter IPC',
      'bioburden IPC',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Ensure tightened IPC limits (e.g., harvest viability, Protein A eluate monomer %) remain achievable across normal batch variability.',
      'Recombinant Protein': 'Verify tightened IPC does not trigger false out-of-trend rejections.',
      Vaccine: 'Confirm tighter antigen-content or inactivation IPC aligns with downstream yield targets.',
      'Cell & Gene Therapy': 'Validate tightened transduction or viability IPC across patient-to-patient apheresis variability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the tightening strictly within the existing approved IPC range, with no change to the analytical test procedure and proven historical batch capability?',
        conditionTooltip:
          'Tightening an IPC limit without modifying the test method improves quality assurance and qualifies as a Minor Notification in CDSCO.',
        if_yes: {
          classification: 'CDSCO Minor Change (Notification)',
          subCode: 'CDSCO Cat. I (IPC Tightening B.I.a.4.a)',
          filingTier: 'Minor Change — Notification',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Notification letter to CDSCO detailing old vs. tightened IPC limits',
            'Updated eCTD Module 3.2.S.2.4 (Control of Critical Steps and Intermediates)',
            'Historical batch capability summary (minimum 3–5 batches) proving compliance',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category I (Tightening of IPC Limits)',
            regulatoryExcerpt:
              'Tightening of approved In-Process Control (IPC) limits within existing bounds without modifying the test procedure enhances process control and is a Minor Change.',
            ichReference: 'ICH Q6B & ICH Q10',
          },
        },
        if_no: {
          classification: 'CDSCO Moderate Change (Method Modified or Capability Shift)',
          subCode: 'CDSCO Cat. II (IPC Method/Limit Update)',
          filingTier: 'Moderate Change — Prior Notification',
          severity: 'moderate',
          timeline: '60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.2.4',
            'Analytical validation / verification if test method was modified',
            'Batch data & justification for new IPC acceptance criteria',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category II',
            regulatoryExcerpt:
              'If tightening an IPC limit is accompanied by an analytical method modification or falls outside historical process capability, Moderate Change review applies.',
            ichReference: 'ICH Q2(R2) & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the tightening strictly within the approved range, NOT resulting from any unexpected event/out-of-specification during manufacture, and using the same analytical procedure?',
        conditionTooltip:
          'Under EMA B.I.a.4.a, tightening IPC limits is Type IA provided it is not triggered by a manufacturing failure and the test method is unchanged.',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA B.I.a.4.a',
          filingTier: 'Type IA — Minor Quality Variation',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Comparative table of current vs. tightened IPC limits (Module 3.2.S.2.4)',
            'Confirmation that change is not a consequence of unexpected manufacturing events',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.4.a',
            regulatoryExcerpt:
              'Change to in-process tests or limits applied during the manufacture of the active substance — tightening of in-process limits: Type IA provided the change is within the range of currently approved limits and not a consequence of unexpected events.',
            ichReference: 'ICH Q6B & ICH Q11',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Prior Notification)',
          subCode: 'EMA B.I.a.4.a (Conditions Not Met)',
          filingTier: 'Type IB — Assessment Required',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB) & root-cause justification if event-triggered',
            'Updated Module 3.2.S.2.4 & analytical validation if method changed',
            'Batch data demonstrating consistent IPC compliance',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.4 (Note on Type IB)',
            regulatoryExcerpt:
              'Where tightening of IPC limits arises from an unexpected manufacturing event or involves a modified test method, Type IB assessment is required.',
            ichReference: 'ICH Q9 & ICH Q10',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the tightening strictly a narrowing of an existing non-potency/compendial IPC limit with no relaxation of other controls and no change to test method?',
        conditionTooltip:
          'Under 21 CFR 601.12(d)(3), tightening an existing IPC acceptance criterion without altering the analytical procedure is Annual Reportable.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d)(3)(i) / Tightening IPC',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report in next Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.S.2.4 showing prior vs. tightened IPC acceptance criteria',
            'Historical batch capability summary confirming no adverse process impact',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(d)(3)(i) & Section VI.A (Tightening Acceptance Criteria)',
            regulatoryExcerpt:
              'Tightening of an existing acceptance criterion for an in-process control without changing the test procedure has minimal potential to adversely affect product quality and may be documented in the Annual Report.',
            ichReference: 'ICH Q6B & ICH Q10',
          },
        },
        if_no: {
          classification: 'USFDA CBE-0 / CBE-30 (Modified IPC Method)',
          subCode: '21 CFR 601.12(c) / IPC Method Update',
          filingTier: 'Moderate Change — CBE-0 or CBE-30',
          severity: 'moderate',
          timeline: '0–30 calendar days',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & Module 3.2.S.2.4',
            'Analytical verification/validation report for modified IPC procedure',
            'Batch data confirming capability under tightened limit',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c) & Section VI.A',
            regulatoryExcerpt:
              'When IPC tightening accompanies an analytical procedure modification or process adjustment, CBE-0 or CBE-30 reporting applies.',
            ichReference: 'ICH Q2(R2)',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.4.b',
    code: 'B.I.a.4.b',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Addition of a new DS IPC test and limit',
    description:
      'Introduction of an additional In-Process Control (IPC) analytical or microbiological test and acceptance limit during Drug Substance manufacture (e.g., adding an intermediate HCP, residual DNA, or bioburden check).',
    keywords: [
      'B.I.a.4.b',
      'new IPC',
      'addition of IPC',
      'add in-process control',
      'new in-process test',
      'IPC limit',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Commonly used to add extra intermediate viral/bioburden or Protein A pool aggregate monitoring.',
      'Recombinant Protein': 'Verify new IPC method qualification per ICH Q2(R2) (specificity, linearity, precision).',
      Vaccine: 'Confirm additional antigenicity or adjuvant adsorption IPC does not delay time-sensitive pooling.',
      'Cell & Gene Therapy': 'Useful for adding rapid mycoplasma/RCL or intermediate vector copy number (VCN) IPCs.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the added IPC test strictly supplementary (enhancing quality oversight without replacing or relaxing any existing approved IPC or DS specification)?',
        conditionTooltip:
          'Adding a supplementary validated IPC test without relaxing existing controls qualifies as Minor/Moderate in CDSCO.',
        if_yes: {
          classification: 'CDSCO Minor Change (Notification)',
          subCode: 'CDSCO Cat. I (New IPC B.I.a.4.b)',
          filingTier: 'Minor Change — Supplementary IPC Addition',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Notification letter to CDSCO & updated Module 3.2.S.2.4',
            'Analytical method summary & qualification/validation report for new IPC',
            'Batch data (3 batches) establishing proposed IPC limit',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category I (Addition of New IPC)',
            regulatoryExcerpt:
              'Addition of a new validated In-Process Control test and limit that enhances process monitoring without deleting or relaxing existing controls is a Minor Change.',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Moderate / Major Change (Replaces Existing Control)',
          subCode: 'CDSCO Cat. II/III (IPC Substitution)',
          filingTier: 'Moderate/Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & scientific justification for replacing/modifying approved control strategy',
            'Full ICH Q2(R2) analytical validation & side-by-side equivalency data',
            'Updated Module 3.2.S.2.4 and 3.2.S.2.5',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category II–III',
            regulatoryExcerpt:
              'When adding a new IPC is paired with deletion or modification of an existing critical control, formal regulatory assessment is required.',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the added IPC strictly an extra control (no deletion/widening of existing controls, not triggered by an unexpected manufacturing event, and method validated)?',
        conditionTooltip:
          'Under EMA B.I.a.4.b, adding a new IPC test and limit is Type IA provided it is not triggered by unexpected events and uses validated methods.',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA B.I.a.4.b',
          filingTier: 'Type IA — Minor Quality Variation',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Updated Module 3.2.S.2.4 describing new IPC test, sampling point & acceptance limit',
            'Analytical method description & validation summary (ICH Q2(R2))',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.4.b',
            regulatoryExcerpt:
              'Addition of a new in-process test and limits applied during the manufacture of the active substance: Type IA provided the change is not a consequence of any unexpected event during manufacture and the method is fully validated.',
            ichReference: 'ICH Q2(R2) & ICH Q6B',
          },
        },
        if_no: {
          classification: 'EMA Type IB / Type II (Event-Triggered or Biological Method)',
          subCode: 'EMA B.I.a.4.b (Type IB Fallback)',
          filingTier: 'Type IB — Prior Assessment Required',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB) & root-cause CAPA summary (if event-triggered)',
            'Full analytical validation report & comparative batch results',
            'Updated Module 3.2.S.2.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.4.b (Conditions Not Met)',
            regulatoryExcerpt:
              'If the new IPC is introduced to remediate an unexpected manufacturing event or involves non-standard biological methodology, Type IB review is required.',
            ichReference: 'ICH Q9 & ICH Q10',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the added IPC test purely an enhancement to the existing control strategy (no deletion/relaxation of any approved test or specification)?',
        conditionTooltip:
          'Under 21 CFR 601.12(d)(3), adding a new IPC test or acceptance criterion that provides additional quality assurance is Annual Reportable.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d)(3)(ii) / Add IPC',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report in next Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.S.2.4 documenting new IPC test, method, and acceptance limit',
            'Method qualification/validation summary & batch data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(d)(3)(ii) & Section VI.A (Addition of Tests)',
            regulatoryExcerpt:
              'Addition of a new in-process control test and limit to provide equal or greater assurance of product quality without removing existing controls may be reported in the Annual Report.',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (Replaces Existing Control)',
          subCode: '21 CFR 601.12(c) / (b)',
          filingTier: 'Moderate (CBE-30) or Major (PAS)',
          severity: 'moderate',
          timeline: '30–180 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h & Module 3.2.S.2.4 justification',
            'Method validation & bridging comparability data replacing legacy control',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c) & Section VI.A',
            regulatoryExcerpt:
              'Introducing a new IPC to replace an existing approved control requires CBE-30 or PAS depending on the criticality of the attribute.',
            ichReference: 'ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.4.c',
    code: 'B.I.a.4.c',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Deletion of a non-significant DS IPC test',
    description:
      'Removal of an obsolete, redundant, or non-significant In-Process Control (IPC) parameter during Drug Substance manufacturing where equivalent or superior downstream/release controls remain in place.',
    keywords: [
      'B.I.a.4.c',
      'delete IPC',
      'deletion of IPC',
      'non-significant IPC',
      'remove in-process test',
      'obsolete IPC',
      'redundant IPC',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Never use B.I.a.4.c for bioburden, endotoxin, viral/mycoplasma, or CQA-linked IPCs (those are B.I.a.4.f).',
      'Recombinant Protein': 'Document historical capability (Cpk) proving the parameter is non-critical.',
      Vaccine: 'Confirm deleted IPC is not tied to inactivation verification or antigenic yield control.',
      'Cell & Gene Therapy': 'Ensure deleted IPC does not compromise rapid sterility/mycoplasma or closed-system integrity.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the deleted IPC strictly non-critical/redundant (NOT related to bioburden, viral safety, potency, or a CQA) and fully covered by downstream release testing?',
        conditionTooltip:
          'Deleting a non-significant/redundant IPC is Minor/Moderate; deleting any safety, bioburden, or CQA-linked IPC requires Prior Approval under B.I.a.4.f.',
        if_yes: {
          classification: 'CDSCO Minor / Moderate Notification',
          subCode: 'CDSCO Cat. I/II (Non-Significant IPC Deletion)',
          filingTier: 'Minor / Moderate — Redundant IPC Removal',
          severity: 'minor',
          timeline: '30–45 calendar days',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Notification / Form CT-21 detailing rationale why IPC is non-significant',
            'Risk assessment (ICH Q9) & historical batch data confirming consistent performance',
            'Updated eCTD Module 3.2.S.2.4',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category I–II (Deletion of Non-Significant IPC)',
            regulatoryExcerpt:
              'Deletion of an obsolete or non-significant IPC parameter that is fully compensated by downstream process controls and release testing may be notified with historical capability justification.',
            ichReference: 'ICH Q9 Quality Risk Management & ICH Q6B',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (Critical IPC Deletion)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & comprehensive ICH Q9 risk assessment',
            'Validation data proving alternative controls detect potential process drift',
            'Updated Module 3.2.S.2.4 & 3.2.S.2.6',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category III (Critical Control Deletion)',
            regulatoryExcerpt:
              'Deleting an IPC tied to microbiological safety, viral clearance, or a Critical Quality Attribute requires full risk justification and CDSCO Prior Approval.',
            ichReference: 'ICH Q9 & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the deleted IPC strictly concern a non-significant parameter (NOT affecting safety/bioburden/CQAs, and redundant with remaining controls)?',
        conditionTooltip:
          'Under EMA B.I.a.4.c, deletion of a non-significant IPC test is Type IA; deletion of a significant/critical IPC escalates to Type II (B.I.a.4.f).',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA B.I.a.4.c',
          filingTier: 'Type IA — Non-Significant IPC Deletion',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Justification proving the deleted IPC is non-significant / obsolete',
            'Updated eCTD Module 3.2.S.2.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.4.c',
            regulatoryExcerpt:
              'Deletion of a non-significant in-process test: Type IA provided a justification is given that the test is non-significant and does not relate to a critical quality attribute or safety parameter.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required — Critical IPC)',
          subCode: 'EMA B.I.a.4.f',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary',
            'Comprehensive ICH Q9 control strategy risk assessment & batch data',
            'Updated Module 3.2.S.2.4 & 3.2.S.2.6',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.4.f (Deletion of Significant IPC)',
            regulatoryExcerpt:
              'Deletion of an in-process test that may have a significant effect on the overall quality of the active substance (e.g. biological potency, bioburden, viral/endotoxin control) is classified as Type II.',
            ichReference: 'ICH Q9 & ICH Q11',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the deleted IPC strictly non-critical / redundant with an approved downstream release test (NO reduction in safety, purity, or potency assurance)?',
        conditionTooltip:
          'Under 21 CFR 601.12, deleting a redundant non-critical IPC may be CBE-30 (or Annual Report if purely duplicative); deleting a critical IPC requires PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c)(2) / Non-Critical IPC Deletion',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Scientific justification & historical batch capability proving redundancy',
            'Updated Module 3.2.S.2.4',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section VI.A (Deletion of Redundant IPC)',
            regulatoryExcerpt:
              'Deletion of an in-process test that is non-critical and adequately compensated by remaining downstream or release controls has moderate potential to affect quality and is filed as CBE-30.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1) / Critical IPC Deletion',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Detailed ICH Q9 risk assessment & control strategy validation data',
            'Updated Module 3.2.S.2.4 & 3.2.S.2.6',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section VI.A',
            regulatoryExcerpt:
              'Deletion of an in-process control related to microbial safety, viral clearance, or a Critical Quality Attribute requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q9 & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.4.f',
    code: 'B.I.a.4.f',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Widening of approved DS IPC limits or deletion of a critical IPC',
    description:
      'Relaxation/widening of an approved Drug Substance In-Process Control (IPC) acceptance range or removal of a critical process control (e.g., widening harvest bioburden, endotoxin, cell viability, or intermediate purity limits).',
    keywords: [
      'B.I.a.4.f',
      'widening IPC',
      'relaxing IPC',
      'deletion of critical IPC',
      'critical IPC',
      'broaden IPC limit',
      'relax in-process limit',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Widening harvest viability or eluate monomer IPC requires proof downstream purification clears extra impurities.',
      'Recombinant Protein': 'Assess impact on downstream column capacity and final DS impurity levels.',
      Vaccine: 'Critical safety impact if widening antigen-loss or inactivation IPC.',
      'Cell & Gene Therapy': 'Widening intermediate viability/transduction IPC directly affects clinical dose consistency.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the widened IPC limit supported by downstream purification spiking/clearance validation proving zero impact on final DS CQAs?',
        conditionTooltip:
          'Widening IPC limits or deleting a critical IPC is ALWAYS a Major Change requiring CDSCO Prior Approval.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (B.I.a.4.f — IPC Widening)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Module 3.2.S.2.4',
            'Downstream clearance capability / worst-case validation data at widened IPC boundary',
            'ICH Q5E comparability data proving final DS CQAs remain well within release specs',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category III (Widening / Deletion of Critical IPC)',
            regulatoryExcerpt:
              'Widening an approved IPC acceptance range or deleting a critical IPC relaxes process control and requires CDSCO Prior Approval supported by worst-case validation.',
            ichReference: 'ICH Q5E & ICH Q9',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (High Rejection Risk — Prior Approval)',
          subCode: 'CDSCO Cat. III (Unvalidated IPC Relaxation)',
          filingTier: 'Major Change — Full Validation Required',
          severity: 'prior_approval',
          timeline: '120–150 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & scientific root-cause explanation',
            'Worst-case PPQ/scale-down clearance studies at proposed widened IPC limits',
            'ICH Q5E comparability & comparative stability at widened limit',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.4 / Category III',
            regulatoryExcerpt:
              'Relaxation of critical IPCs without worst-case downstream clearance validation is non-compliant with biological GMP and ICH Q11 control strategy standards.',
            ichReference: 'ICH Q11 & ICH Q9',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the widened IPC limit strictly within a previously CHMP-approved Design Space / PACMP tolerance?',
        conditionTooltip:
          'Under EMA B.I.a.4.f, widening approved IPC limits or deleting a critical IPC is a Type II variation requiring full CHMP assessment.',
        if_yes: {
          classification: 'EMA Type IB (Approved Design Space / PACMP)',
          subCode: 'EMA B.I.e.5.b (PACMP — IPC)',
          filingTier: 'Type IB — Pre-Approved Tolerance Execution',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF citing approved PACMP/Design Space',
            'Verification data proving all final DS CQAs remain unaffected',
            'Updated Module 3.2.S.2.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.5.b',
            regulatoryExcerpt:
              'IPC limit adjustments pre-defined within an approved PACMP or Design Space may be processed via Type IB when all acceptance criteria hold.',
            ichReference: 'ICH Q8(R2) & ICH Q12',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.4.f',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary (QOS)',
            'Justification & ICH Q9 risk assessment for widening/deleting critical IPC',
            'Worst-case downstream process validation & ICH Q5E CQA impact assessment',
            'Updated Module 3.2.S.2.4 & 3.2.S.2.6',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.4.f',
            regulatoryExcerpt:
              'Widening of approved in-process limits or deletion of an in-process test which may have a significant effect on the overall quality of the active substance is classified as Type II.',
            ichReference: 'ICH Q6B, ICH Q9 & ICH Q11',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) explicitly permitting CBE-30 for this IPC limit widening?',
        conditionTooltip:
          'Under 21 CFR 601.12(b), relaxing an IPC acceptance criterion or deleting a critical IPC requires a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / IPC CP',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing Approved Comparability Protocol',
            'Scale-down/PPQ verification confirming DS CQAs unaffected',
            'Updated Module 3.2.S.2.4',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols & 21 CFR 601.12(e)',
            sectionClause: '21 CFR 601.12(e)',
            regulatoryExcerpt:
              'Relaxation of an IPC limit covered by an approved Comparability Protocol with CBE-30 designation may be submitted via CBE-30.',
            ichReference: 'ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1) / IPC Relaxation',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Complete ICH Q9 risk assessment & worst-case clearance validation at widened IPC limit',
            'ICH Q5E comparability data & updated Module 3.2.S.2.4',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section VI.A (Relaxing Acceptance Criteria)',
            regulatoryExcerpt:
              'Widening an approved IPC acceptance criterion or deleting a critical in-process control has substantial potential to adversely affect product quality and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q6B & ICH Q11',
          },
        },
      },
    },
  },
  {
    id: 'B.I.b.1.b',
    code: 'B.I.b.1.b',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Tightening of DS release/shelf-life specification limits',
    description:
      'Narrowing of an approved Drug Substance release or end-of-shelf-life specification acceptance limit (e.g., tightening aggregate limit from <=3.0% to <=2.0%, or narrowing potency range) using the identical analytical procedure.',
    keywords: [
      'B.I.b.1.b',
      'tightening specification',
      'DS specification',
      'release limit',
      'shelf-life specification',
      'narrowing specification',
      'tighter spec',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Verify tightened SEC-HPLC monomer/aggregate, icIEF, or potency specification accommodates full shelf-life drift.',
      'Recombinant Protein': 'Confirm historical stability trends at end of shelf-life support the narrower specification.',
      Vaccine: 'Verify tightened antigenic potency limit across all stability timepoints.',
      'Cell & Gene Therapy': 'Confirm tightened viability/vector genome limit remains feasible across clinical/commercial lots.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the tightened DS specification strictly within previously approved bounds, supported by full shelf-life stability data, and using the unchanged test method?',
        conditionTooltip:
          'Tightening a DS specification limit without altering the test method is a Minor Notification in CDSCO.',
        if_yes: {
          classification: 'CDSCO Minor Change (Notification)',
          subCode: 'CDSCO Cat. I (Spec Tightening B.I.b.1.b)',
          filingTier: 'Minor Change — Specification Tightening',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Notification letter to CDSCO detailing current vs. tightened DS specifications',
            'Updated eCTD Module 3.2.S.4.1 (Specification) & 3.2.S.4.5 (Justification)',
            'Batch & stability trend data (3 batches) confirming compliance through shelf-life',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category I (Tightening of DS Specification Limits)',
            regulatoryExcerpt:
              'Tightening of Drug Substance release or shelf-life specification limits within existing bounds using the approved test method enhances quality assurance and is a Minor Change.',
            ichReference: 'ICH Q6B Section 2.2',
          },
        },
        if_no: {
          classification: 'CDSCO Moderate Change (Shelf-Life / Method Impact)',
          subCode: 'CDSCO Cat. II (Spec Tightening with Data)',
          filingTier: 'Moderate Change — Prior Notification',
          severity: 'moderate',
          timeline: '60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.4.1 / 3.2.S.7',
            'Updated shelf-life statistical trend analysis & method validation (if modified)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category II',
            regulatoryExcerpt:
              'Tightening specifications alongside a test method revision or stability shelf-life re-evaluation requires Moderate Change review.',
            ichReference: 'ICH Q6B & ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the specification tightening strictly within the approved limits, NOT caused by an unexpected event/OOS, and with NO change to the analytical procedure?',
        conditionTooltip:
          'Under EMA B.I.b.1.b, tightening specification limits of a biological active substance is Type IA when conditions are met.',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA B.I.b.1.b',
          filingTier: 'Type IA — Minor Quality Variation',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Comparative specification table (current vs. tightened) in Module 3.2.S.4.1',
            'Confirmation that change is not triggered by unexpected manufacturing/stability events',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.b.1.b',
            regulatoryExcerpt:
              'Change in the specification parameters and/or limits of an active substance — tightening of specification limits: Type IA provided the change is not a consequence of unexpected events during manufacture and test procedure remains unchanged.',
            ichReference: 'ICH Q6B',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Prior Notification)',
          subCode: 'EMA B.I.b.1.b (Type IB Fallback)',
          filingTier: 'Type IB — Assessment Required',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB) & justification of unexpected event/OOS CAPA',
            'Updated Module 3.2.S.4.1 & 3.2.S.7 stability re-evaluation',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.b.1 (Note on Type IB)',
            regulatoryExcerpt:
              'Where tightening of DS specification limits stems from an unexpected OOS/stability event or accompanies an analytical change, Type IB review applies.',
            ichReference: 'ICH Q6B & ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the tightening strictly a narrowing of an existing DS specification limit with NO change to the analytical procedure?',
        conditionTooltip:
          'Under 21 CFR 601.12(d)(3)(i), tightening an existing specification acceptance criterion is Annual Reportable.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d)(3)(i) / Tightening DS Spec',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report in next Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.S.4.1 specification table & Module 3.2.S.4.5 justification',
            'Historical batch/stability data confirming compliance through expiration',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(d)(3)(i) & Section VI.B (Tightening DS Specifications)',
            regulatoryExcerpt:
              'Tightening of an approved Drug Substance specification acceptance criterion without changing the analytical method has minimal potential to adversely affect quality and is Annual Reportable.',
            ichReference: 'ICH Q6B',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 (With Analytical Method Revision)',
          subCode: '21 CFR 601.12(c)(2)',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & Module 3.2.S.4 updates',
            'Analytical method validation / bridging report',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section VI.B',
            regulatoryExcerpt:
              'If tightening a DS specification coincides with a modified analytical procedure, submit via CBE-30 (or PAS if biological potency assay).',
            ichReference: 'ICH Q2(R2) & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.I.b.1.d',
    code: 'B.I.b.1.d',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Deletion of a non-significant DS specification parameter',
    description:
      'Removal of an obsolete, redundant, or non-significant Drug Substance release/shelf-life specification parameter (e.g., redundant visual appearance duplicate or non-critical compendial sub-test already controlled elsewhere) that is NOT a CQA.',
    keywords: [
      'B.I.b.1.d',
      'delete specification',
      'deletion of specification',
      'non-significant parameter',
      'obsolete specification',
      'remove spec test',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Never use B.I.b.1.d for potency, glycosylation, aggregates, HCP, DNA, sterility, or endotoxin (those are B.I.b.1.f).',
      'Recombinant Protein': 'Verify removed test is not required by pharmacopeial monograph (e.g. Ph. Eur. / USP / IP).',
      Vaccine: 'Confirm removed parameter is non-critical and not tied to adjuvant/antigen stability.',
      'Cell & Gene Therapy': 'Ensure identity, viability, potency, RCL/RCR, and VCN specifications remain fully intact.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the deleted DS specification strictly non-significant/obsolete (NOT a CQA, NOT pharmacopeial mandatory, and NOT potency/purity/safety)?',
        conditionTooltip:
          'Deleting a non-significant redundant specification is Minor/Moderate; deleting any CQA or compendial requirement escalates to Major under B.I.b.1.f.',
        if_yes: {
          classification: 'CDSCO Minor / Moderate Notification',
          subCode: 'CDSCO Cat. I/II (Non-Significant Spec Deletion)',
          filingTier: 'Minor / Moderate — Redundant Spec Removal',
          severity: 'minor',
          timeline: '30–45 calendar days',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form CT-21 / Notification detailing why the parameter is non-significant',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5 justification + batch capability history',
            'Pharmacopeial compliance verification (IP / USP / Ph. Eur.)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category I–II (Deletion of Non-Significant Spec)',
            regulatoryExcerpt:
              'Removal of a redundant or non-significant Drug Substance specification parameter compensated by orthogonal release controls may be notified with scientific justification.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (CQA Spec Deletion — B.I.b.1.f)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & ICH Q9/Q6B risk assessment',
            'Process capability & upstream/IPC control evidence justifying deletion of CQA test',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category III (CQA Specification Deletion)',
            regulatoryExcerpt:
              'Deleting a Critical Quality Attribute or compendial safety/purity/potency specification parameter requires full justification and CDSCO Prior Approval.',
            ichReference: 'ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the deleted DS parameter strictly non-significant (NOT a biological CQA, NOT sterility/endotoxin/potency/impurities, and NOT required by Ph. Eur.)?',
        conditionTooltip:
          'Under EMA B.I.b.1.d, deletion of a non-significant DS specification parameter is Type IA; deletion of any significant parameter is Type II (B.I.b.1.f).',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA B.I.b.1.d',
          filingTier: 'Type IA — Non-Significant Spec Deletion',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Scientific justification confirming parameter is non-significant / obsolete',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.b.1.d',
            regulatoryExcerpt:
              'Deletion of a non-significant specification parameter (e.g. deletion of an obsolete parameter) for an active substance: Type IA provided it does not relate to a CQA or pharmacopoeial requirement.',
            ichReference: 'ICH Q6B',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required — CQA Deletion)',
          subCode: 'EMA B.I.b.1.f',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary',
            'Comprehensive ICH Q6B / Q9 / Q11 justification & downstream control strategy evidence',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.b.1.f (Deletion of Significant DS Spec)',
            regulatoryExcerpt:
              'Deletion of a specification parameter which may have a significant effect on the overall quality of a biological active substance is classified as Type II.',
            ichReference: 'ICH Q6B & ICH Q11',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the deleted test strictly a non-critical, redundant test with NO impact on safety, identity, purity, or potency (or replaced by an approved orthogonal release test)?',
        conditionTooltip:
          'Under 21 CFR 601.12, deleting any DS release specification is at least CBE-30 (if non-critical/redundant) or PAS (if CQA/critical).',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c)(2) / Non-Critical Spec Deletion',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Risk assessment & historical batch data proving parameter is non-critical/redundant',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section VI.B (Deletion of Non-Critical Tests)',
            regulatoryExcerpt:
              'Deletion of a redundant or non-critical DS specification test compensated by other approved release controls may be submitted as a CBE-30 supplement.',
            ichReference: 'ICH Q6B & ICH Q9',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1) / CQA Spec Deletion',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Detailed scientific justification, ICH Q9 risk analysis, and batch/stability history',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section VI.B',
            regulatoryExcerpt:
              'Deleting a Drug Substance release or stability specification parameter related to a CQA, safety, purity, or potency has substantial potential to affect quality and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.I.b.1.f',
    code: 'B.I.b.1.f',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Widening of approved DS specification limits or deletion of a CQA parameter',
    description:
      'Relaxation/widening of an approved Drug Substance release or shelf-life specification limit (e.g., increasing aggregate, HCP, residual DNA, or charge variant limits, or widening potency range) or deletion of a Critical Quality Attribute (CQA) test.',
    keywords: [
      'B.I.b.1.f',
      'widening specification',
      'relaxing specification',
      'CQA deletion',
      'broaden DS spec',
      'wider potency limit',
      'wider aggregate limit',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Widening glycan, aggregate, or ADCC/potency limits requires clinical/PK/immunogenicity safety justification.',
      'Recombinant Protein': 'Verify clinical lot experience supports the wider impurity or potency specification.',
      Vaccine: 'Widening potency or residual DNA limits directly affects clinical efficacy and safety.',
      'Cell & Gene Therapy': 'Widening VCN, empty/full ratio, or viability specs often requires clinical bridging justification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are all proposed widened specification limits fully bracketed by clinical/preclinical batch experience used to support original registration?',
        conditionTooltip:
          'Widening a DS specification limit or deleting a CQA parameter is ALWAYS a Major Change requiring CDSCO Prior Approval; clinical lot bracketing determines whether clinical bridging is needed.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval — Clinically Bracketed)',
          subCode: 'CDSCO Cat. III (B.I.b.1.f — Spec Widening)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Module 3.2.S.4.1 / 3.2.S.4.5',
            'Clinical & toxicological batch history proving proposed wider limits were tested in pivotal trials',
            'ICH Q5E & stability trend justification (Module 3.2.S.7)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category III (Widening DS Specifications)',
            regulatoryExcerpt:
              'Widening of approved Drug Substance specifications or deletion of a CQA test requires CDSCO Prior Approval and proof that widened limits remain clinically qualified.',
            ichReference: 'ICH Q6B Section 2.2 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval + Clinical/Safety Justification)',
          subCode: 'CDSCO Cat. III (Unbracketed Spec Relaxation)',
          filingTier: 'Major Change — SEC Clinical / Safety Review',
          severity: 'prior_approval',
          timeline: '150–180 calendar days (SEC Review + Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier + SEC Clinical/Non-clinical Justification',
            'Immunogenicity, bioactivity, and toxicological risk assessment for unbracketed CQA levels',
            'Forced degradation / structure-function relationship data',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category III & NDCT Rules 2019',
            regulatoryExcerpt:
              'Specification limits extending beyond clinically qualified batch experience raise safety/efficacy concerns and require SEC evaluation and explicit Prior Approval.',
            ichReference: 'ICH Q6B & ICH S6(R1)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the widened specification limit covered by an approved PACMP or Design Space?',
        conditionTooltip:
          'Under EMA B.I.b.1.f, widening approved DS specification limits outside pharmacopoeial/approved ranges is strictly a Type II variation.',
        if_yes: {
          classification: 'EMA Type II (Prior Approval — PACMP Supported)',
          subCode: 'EMA B.I.b.1.f / PACMP',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) referencing PACMP',
            'Clinical/non-clinical batch qualification & ICH Q6B justification',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.b.1.f',
            regulatoryExcerpt:
              'Widening of approved Drug Substance specification limits outside approved bounds requires Type II prior approval due to direct impact on safety and efficacy.',
            ichReference: 'ICH Q6B & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.b.1.f',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary (QOS)',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5 justifying clinical/biological safety at widened limits',
            'Pivotal clinical lot data, structure-activity relationship (SAR), and stability trends',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.b.1.f',
            regulatoryExcerpt:
              'Widening of approved specification limits or deletion of a specification parameter that may have a significant effect on the overall quality of the active substance is classified as Type II.',
            ichReference: 'ICH Q6B Section 2.2',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) explicitly covering this specification adjustment?',
        conditionTooltip:
          'Under 21 CFR 601.12(b)(1), relaxing an approved specification limit or deleting a CQA specification requires a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA PAS / CBE-30 (Per Approved CP Only)',
          subCode: '21 CFR 601.12(b)/(e) — Spec Relaxation',
          filingTier: 'Prior Approval Supplement (or CBE-30 if CP specifies)',
          severity: 'prior_approval',
          timeline: '120 calendar days (PAS) or 30 days (if CP explicitly grants CBE-30)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h citing Approved Comparability Protocol',
            'Clinical lot bracketing & biological impact justification',
            'Updated Module 3.2.S.4.1 & 3.2.S.4.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & (e)',
            regulatoryExcerpt:
              'Relaxation of an approved specification limit requires a Prior Approval Supplement unless specifically pre-authorized in an approved Comparability Protocol.',
            ichReference: 'ICH Q6B',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1) / Relax DS Spec',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Clinical/non-clinical qualification data supporting safety & efficacy at wider limits',
            'Updated Module 3.2.S.4.1, 3.2.S.4.5, and 3.2.S.7 stability data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section VI.B (Relaxing Acceptance Criteria)',
            regulatoryExcerpt:
              'Relaxing an approved DS release or stability specification limit or deleting a CQA test has substantial potential to adversely affect safety, purity, or potency and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.I.b.2.d',
    code: 'B.I.b.2.d',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Replacement or major modification of a biological/potency assay or critical analytical procedure for DS',
    description:
      'Replacement or substantial modification of a biological, cell-based, immunological, immunochemical, or critical chromatographic analytical procedure used for Drug Substance release or stability testing (e.g., replacing an in-vivo bioassay with an in-vitro reporter gene assay or changing ELISA/SEC/icIEF methodology).',
    keywords: [
      'B.I.b.2.d',
      'potency assay',
      'bioassay',
      'analytical procedure',
      'method replacement',
      'reporter gene assay',
      'ELISA',
      'immunochemical',
      'critical analytical method',
      'ICH Q2',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Requires side-by-side bridging of legacy vs. new potency assay (parallelism, EC50, relative potency) and stability-indicating capability.',
      'Recombinant Protein': 'Verify correlation with clinical reference standard and forced-degradation sensitivity.',
      Vaccine: 'In-vivo to in-vitro potency assay replacement requires multi-batch bridging and NCL/OMCL alignment.',
      'Cell & Gene Therapy': 'Validate matrix interference, cell-killing/transduction potency correlation, and ddPCR/flow gating.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the modification strictly a minor update to an approved physico-chemical/compendial method with equivalent specificity and NO change to a biological potency/immunochemical assay?',
        conditionTooltip:
          'Replacing or substantially modifying a biological/potency/immunochemical assay always requires CDSCO Prior Approval with full ICH Q2(R2) validation and method bridging.',
        if_yes: {
          classification: 'CDSCO Moderate Change (Physico-Chemical Method Update)',
          subCode: 'CDSCO Cat. II (Analytical Method Update)',
          filingTier: 'Moderate Change — Prior Notification',
          severity: 'moderate',
          timeline: '60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.4.2 / 3.2.S.4.3',
            'ICH Q2(R2) analytical validation & side-by-side equivalence on 3 batches',
            'Confirmation that specification limits remain unchanged',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category II (Physico-Chemical Analytical Method)',
            regulatoryExcerpt:
              'Minor modifications to physico-chemical analytical procedures demonstrating equivalent or improved validation performance without changing specifications are reviewed as Moderate Changes.',
            ichReference: 'ICH Q2(R2) Validation of Analytical Procedures',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required — Biological/Potency Assay)',
          subCode: 'CDSCO Cat. III (B.I.b.2.d — Potency Assay)',
          filingTier: 'Major Change — Biological Assay Replacement',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application to CDSCO Biologicals Division',
            'Full ICH Q2(R2) & ICH Q14 validation report (accuracy, precision, linearity, specificity, range, robustness)',
            'Side-by-side method bridging study (legacy vs. new assay) across release & degraded stability samples',
            'Reference standard recalibration & updated Module 3.2.S.4.2 / 3.2.S.4.3',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 / Category III (Replacement of Biological/Potency Assay)',
            regulatoryExcerpt:
              'Replacement or major modification of a biological, immunological, or potency assay for Drug Substance release or stability requires complete validation, bridging comparability, and CDSCO Prior Approval.',
            ichReference: 'ICH Q2(R2), ICH Q14 & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the method modification covered by an EMA-Approved Post-Approval Change Management Protocol (PACMP) or an approved Enhanced Analytical Approach (ICH Q14)?',
        conditionTooltip:
          'Under EMA B.I.b.2.d, substantial changes to or replacement of a biological/immunological/immunochemical method or potency assay are ALWAYS Type II unless pre-agreed via PACMP.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Step 2)',
          subCode: 'EMA B.I.e.5.b (PACMP — Analytical)',
          filingTier: 'Type IB — Pre-Approved Analytical PACMP',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF citing approved PACMP procedure number',
            'Validation & method bridging report confirming all PACMP criteria met',
            'Updated Module 3.2.S.4.2 & 3.2.S.4.3',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01) & ICH Q14',
            sectionClause: 'Annex Section B.I.e.5.b & ICH Q14',
            regulatoryExcerpt:
              'Replacement of an analytical procedure executed strictly under an approved PACMP or Established Conditions framework may be filed as Type IB.',
            ichReference: 'ICH Q14 & ICH Q12',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.b.2.d',
          filingTier: 'Type II — Biological / Immunological Method Replacement',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary (QOS)',
            'Complete ICH Q2(R2) validation report for the new biological/potency procedure',
            'Method bridging & stability-indicating forced degradation comparison (legacy vs. new method)',
            'Updated Module 3.2.S.4.1 (if limits adjusted), 3.2.S.4.2, and 3.2.S.4.3',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.b.2.d',
            regulatoryExcerpt:
              'Substantial changes to or replacement of a biological/immunological/immunochemical test method or a method using a biological reagent for a biological active substance are classified as Type II.',
            ichReference: 'ICH Q2(R2), ICH Q14 & ICH Q6B',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) explicitly designating CBE-30 for this biological potency/analytical method replacement?',
        conditionTooltip:
          'Under 21 CFR 601.12(b)(2), replacing or substantially modifying a biological potency assay or critical CQA method requires a Prior Approval Supplement (PAS) unless pre-authorized in a CP.',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / Analytical CP',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing Approved Comparability Protocol',
            'ICH Q2(R2) method validation & side-by-side bridging report per CP',
            'Updated Module 3.2.S.4.2 & 3.2.S.4.3',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols & 21 CFR 601.12(e)',
            sectionClause: '21 CFR 601.12(e) & FDA Analytical Procedures Guidance',
            regulatoryExcerpt:
              'Replacement of a biological assay executed under an approved Comparability Protocol that designates CBE-30 may be submitted as CBE-30 when all bridging criteria pass.',
            ichReference: 'ICH Q2(R2) & ICH Q14',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(2) / Potency Assay',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Full ICH Q2(R2) method validation report & SOP summary (Module 3.2.S.4.2 & 3.2.S.4.3)',
            'Side-by-side bridging study across commercial batches & degraded/stability samples',
            'Updated specification justification (Module 3.2.S.4.5) if potency numerical range shifts',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2) & Section VI.C (Biological Potency & CQA Assays)',
            regulatoryExcerpt:
              'Replacement or major modification of a biological potency assay or critical CQA analytical procedure has substantial potential to affect assessment of safety, purity, or potency and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q2(R2), ICH Q6B & FDA Potency Assay Guidance',
          },
        },
      },
    },
  },
];
