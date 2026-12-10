import { BiologicRule } from '../types/regulatory';

export const SECTION_BI_RULES_PART_3: BiologicRule[] = [
  {
    id: 'B.I.c.1.a',
    code: 'B.I.c.1.a',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change in DS immediate packaging composition or supplier (cryobags, bottles, carboys)',
    description:
      'Change in qualitative/quantitative composition or supplier of Drug Substance (DS) immediate container closure system (e.g., single-use EVA/PE cryobags, polycarbonate bottles, stainless-steel vessels) for frozen, liquid, or sterile biological active substances.',
    keywords: [
      'B.I.c.1.a',
      'B.I.c.1.b',
      'B.I.c.1.c',
      'DS immediate packaging',
      'DS container closure',
      'cryobag',
      'cryo bag',
      'bulk bottle',
      'carboy',
      '3.2.S.6',
      'CCS',
    ],
    cmcImpact: 'DS Container Closure',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Single-use EVA/LDPE cryobags or polycarbonate bottles for frozen DS require extractables/leachables (E&L) profiling, freeze-thaw integrity, and Container Closure Integrity (CCI) verification.',
      'Recombinant Protein': 'Verify surface adsorption, silicone/leachables, and stability compatibility across proposed bulk DS containers.',
      Vaccine: 'Confirm sterile bulk antigen container integrity and absence of leachables affecting adjuvant/antigen potency.',
      'Cell & Gene Therapy': 'Cryopreserved viral vector or cell therapy bulk cryobags are sterile primary containers directly impacting viability and sterility; expect Prior Approval / Type II.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the DS container non-sterile with equivalent qualitative/quantitative contact-material properties, dimensions, and stability profile (Conditions 1 & 2 under PAC/1108 Sec. 4.1.6)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.1.6, equivalent non-sterile DS CCS changes qualify as Level III Annual Notification; sterile biological DS containers or compatibility/leachables changes require Level II Notifiable Change or Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Equivalent Non-Sterile DS CCS)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.6 (Cond. 1, 2)',
          filingTier: 'Level III — Annual Notification (Notify & Implement)',
          severity: 'minor',
          timeline: 'Annual Notification (supporting data ready within 15 days)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Updated Module 3.2.S.6 confirming qualitative/quantitative equivalence of contact materials and dimensions',
            'Container closure specification & supplier Certificate of Analysis (CoA) comparison',
            'Declaration of unchanged DS stability profile and container-content compatibility',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.6 (Immediate Packaging of Drug Substance — Conditions 1 & 2)',
            regulatoryExcerpt:
              'Changes in immediate packaging of a non-sterile Drug Substance where qualitative/quantitative composition and relevant properties remain equivalent qualify as Level III Annual Notification.',
            ichReference: 'ICH Q5E & ICH Q6B',
          },
        },
        if_no: {
          classification: 'CDSCO Level II / Level I Supplement (Sterile / Liquid Biological DS CCS)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.6 (Cond. 1 Only / Outside Cond.)',
          filingTier: 'Level II Notifiable Change or Level I Supplement (Prior Approval)',
          severity: 'prior_approval',
          timeline: '15-day opinion (Level II) / 90–120 calendar days DCGI review (Level I)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.6 (supplier, composition, sterilization, and CCI)',
            'Extractables/leachables (E&L) & compatibility study for liquid/frozen biological DS',
            'Container Closure Integrity (CCI) validation across freeze-thaw cycles',
            'Minimum 3-month accelerated and 3-month real-time comparative stability data on proposed DS container',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.6 (Immediate Packaging — Data 1, 2, 3)',
            regulatoryExcerpt:
              'For sterile or liquid biological Drug Substances or changes in contact material composition, comparative specifications, compatibility/E&L studies, and 3-month accelerated/real-time stability data are required.',
            ichReference: 'ICH Q5E & ICH Q1A(R2) / Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the active substance a non-biological, non-sterile solid with equivalent packaging properties (meeting all B.I.c.1.a Conditions 1–3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, B.I.c.1.a (Type IA) explicitly excludes sterile, liquid, and biological/immunological active substances; B.I.c.1.b classifies sterile & non-frozen biological DS immediate packaging changes as Type II.',
        if_yes: {
          classification: 'EMA Type IA (Non-Biological Solid DS Equivalent CCS)',
          subCode: 'EMA B.I.c.1.a (Cond. 1–3 Met)',
          filingTier: 'Type IA — Immediate Packaging Composition (Non-Biological Only)',
          severity: 'minor',
          timeline: 'Immediate implementation (annual notification within 12 months)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA B.I.c.1.a) & Module 3.2.S.6 update',
            'Confirmation that active substance is non-biological, non-sterile solid with at least equivalent moisture/light/gas barrier properties',
            'Comparative specification & infrared/material identity verification of new container',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.c.1.a (Conditions 1–3)',
            regulatoryExcerpt:
              'Change in immediate packaging of active substance Type IA applies only where the active substance is not sterile, liquid, or biological/immunological and packaging properties remain at least equivalent.',
            ichReference: 'Ph. Eur. 3.1 / 3.2 & ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required — Biological / Sterile DS CCS)',
          subCode: 'EMA B.I.c.1.b (Biological / Sterile AS Immediate Packaging)',
          filingTier: 'Type II — Biological / Sterile Active Substance Immediate Packaging',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.I.c.1.b) & Module 2.3 Quality Overall Summary',
            'Updated Module 3.2.S.6 detailing polymer composition, sterilization (gamma/steam), and CCI validation',
            'Extractables & leachables (E&L) assessment and freeze-thaw leachables study',
            'Comparative stability data (Module 3.2.S.7) and ICH Q5E CQA comparability verification',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.c.1.b (Sterile & Non-Frozen Biological/Immunological AS)',
            regulatoryExcerpt:
              'Qualitative and/or quantitative changes in immediate packaging for sterile or non-frozen biological/immunological active substances are classified as Type II requiring prior approval.',
            ichReference: 'ICH Q5E & EMA Plastic Primary Packaging Guideline (CPMP/QWP/4359/03)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change limited solely to a new supplier of a disposable primary DS bag (or non-disposable DS CCS) with NO change in contact material composition, dimensions, or CCI method?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) Section 3.2.S.6, changing a disposable primary bag supplier with identical contact material/dimensions is CBE-0 (or AR for non-disposable supplier); changing material composition or dimensions is PAS.',
        if_yes: {
          classification: 'USFDA CBE-0 / Annual Report (Equivalent DS CCS Supplier Only)',
          subCode: '21 CFR 601.12(c)(5) CBE-0 / 601.12(d) AR (Sec. 3.2.S.6)',
          filingTier: 'CBE-0 (Disposable Bag Supplier) or Annual Report (Rigid DS CCS Supplier)',
          severity: 'moderate',
          timeline: 'Immediate implementation upon CBE-0 receipt (or next Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & updated Module 3.2.S.6 identifying qualified secondary/new CCS supplier',
            'Side-by-side resin/film material certification confirming identical contact layer and dimensions',
            'Supplier qualification, USP <88>/<87> biocompatibility, and CCI equivalence summary',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.6 (Container Closure System — Disposable Bag / Supplier Changes)',
            regulatoryExcerpt:
              'Change in supplier of a disposable primary DS bag with unchanged contact material and dimensions is reported as CBE-0 (and non-disposable CCS supplier with identical specs as Annual Report).',
            ichReference: '21 CFR 601.12(c)(5) & 601.12(d)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — DS CCS Material / Sterile / CCI)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.S.6)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.S.6',
            'Extractables/leachables (E&L) evaluation and product-contact compatibility study',
            'Container Closure Integrity (CCI) validation and freeze-thaw stress study',
            'Comparative DS stability data (3 months minimum) in new container closure system',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.6 & Appendix (Container Closure System)',
            regulatoryExcerpt:
              'Addition or replacement of a primary DS container closure system that changes contact material composition, dimensions, lyophilized DS CCS, or CCI test method requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.c.2',
    code: 'B.I.c.2',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change in DS immediate packaging specification limits or bulk cryobag/bottle dimensions',
    description:
      'Modification of specification parameters/acceptance criteria for Drug Substance immediate packaging or change in bulk cryobag/bottle/carboy dimensions or fill volume capacity.',
    keywords: [
      'B.I.c.2',
      'B.I.c.2.a',
      'B.I.c.2.b',
      'B.I.c.2.c',
      'B.I.c.2.d',
      'cryobag dimensions',
      'bottle dimensions',
      'DS packaging specification',
      'shape dimensions',
      '3.2.S.6',
    ],
    cmcImpact: 'DS Container Closure',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Changing bulk cryobag volume (e.g., 5 L to 10 L) alters freezing/thawing rate, cryoconcentration gradients, and surface-to-volume ratio—verify protein aggregation and subvisible particles.',
      'Recombinant Protein': 'Larger bottle/carboy geometries require freeze-thaw mapping to prevent pH shifts and denaturation at container walls.',
      Vaccine: 'Confirm container dimensional changes fit validated blast freezers/thaw chambers without compromising antigen stability.',
      'Cell & Gene Therapy': 'Cryobag dimension/geometry changes directly alter cooling rate and DMSO dispersion; freeze-thaw comparability is mandatory.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly tightening/adding packaging specification limits without altering cryobag/bottle dimensions, headspace, or freeze-thaw profile?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.1.6, tightening packaging specifications without dimensional/property impact is Level III Annual Notification; changing bulk cryobag/bottle dimensions requires Level II/I validation.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Tightened Packaging Spec)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.6 (Spec Tightening)',
          filingTier: 'Level III — Annual Notification (Notify & Implement)',
          severity: 'minor',
          timeline: 'Annual Notification (data ready within 15 days)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Comparative table of old vs. tightened DS packaging specifications in Module 3.2.S.6',
            'Supplier CoA demonstrating compliance with tightened/added dimensional or quality parameters',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.6 (DS Immediate Packaging — Conditions 1 & 2)',
            regulatoryExcerpt:
              'Tightening or adding packaging specification parameters that maintain or improve container quality with unchanged geometry and contact material qualifies as Level III Annual Notification.',
            ichReference: 'ICH Q6B & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level II Notifiable / Level I Supplement (Dimensions / Spec Relaxation)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.6 / Sec. 4.1.5',
          filingTier: 'Level II Notifiable Change or Level I Supplement (Freeze-Thaw Impact)',
          severity: 'prior_approval',
          timeline: '15–30 day opinion / 90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 & updated Module 3.2.S.6 with revised cryobag/bottle drawings and fill capacities',
            'Freeze-thaw validation study confirming homogeneous thaw and absence of cryoconcentration-induced aggregation',
            '3-month comparative DS stability and CCI verification in the new container geometry',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.6 (Data 1–3) & Section 4.1.2 (Process Impact)',
            regulatoryExcerpt:
              'Changes in bulk DS container dimensions affecting freeze-thaw kinetics, surface-to-volume ratio, or deletion/widening of packaging specs require compatibility and stability data for DCGI review.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly tightening, adding, or deleting a non-significant DS packaging specification parameter (B.I.c.2.a/b/c) with NO change to cryobag/bottle dimensions or freeze-thaw profile?',
        conditionTooltip:
          'Under EMA B.I.c.2, tightening/adding/non-significant deletion of DS packaging specification parameters is Type IA; changing sterile/biological DS dimensions/volume or safety-related packaging specs is Type IB / Type II.',
        if_yes: {
          classification: 'EMA Type IA (DS Packaging Specification Tightening / Addition)',
          subCode: 'EMA B.I.c.2.a / B.I.c.2.b / B.I.c.2.c',
          filingTier: 'Type IA — Immediate Packaging Specification Parameter',
          severity: 'minor',
          timeline: 'Immediate implementation (annual notification within 12 months)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA B.I.c.2.a/b/c)',
            'Updated Module 3.2.S.6 packaging specification table (current vs. proposed limits)',
            'Confirmation that new limit does not stem from unexpected manufacturing or quality events',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.c.2.a–c (DS Immediate Packaging Specifications)',
            regulatoryExcerpt:
              'Tightening, addition, or deletion of a non-significant specification parameter of the immediate packaging of the active substance is classified as Type IA.',
            ichReference: 'Ph. Eur. 3.1 / 3.2 & ICH Q6B',
          },
        },
        if_no: {
          classification: 'EMA Type IB / Type II (DS Cryobag/Bottle Dimensions or Safety Spec Change)',
          subCode: 'EMA B.I.c.2.d (Type IB) / B.I.c.1.b (Type II Dimensions)',
          filingTier: 'Type IB (Other Spec Change) or Type II (Biological Container Dimensions)',
          severity: 'prior_approval',
          timeline: '30 days (Type IB) or 60–90 days CHMP (Type II)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF & updated Module 3.2.S.6 dimensional drawings / specifications',
            'Freeze-thaw & surface-to-volume comparability report for new cryobag/bottle dimensions',
            'Updated Module 3.2.S.7 stability data across proposed bulk container fill volume',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.c.2.d & B.I.c.1.b (Biological Active Substance CCS)',
            regulatoryExcerpt:
              'Deletion or widening of critical packaging specifications is Type IB (B.I.c.2.d), while dimensional/volume changes for sterile or non-frozen biological DS containers impacting quality/stability require Type II review.',
            ichReference: 'ICH Q5E & EMA/CHMP/BWP/2458/03',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change limited to tightening DS packaging specifications OR changing a bioburden-controlled (non-sterile) DS container dimension/supplier without altering freeze-thaw kinetics or CCI?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) Sec. 3.2.S.6, tightening packaging specs or changing non-sterile bioburden-controlled DS CCS with equivalent properties is Annual Report; changing dimensions of sterile/frozen DS cryobags/bottles or CCI requires PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (Tightened Spec / Non-Sterile Equivalent Dimensions)',
          subCode: '21 CFR 601.12(d) — Annual Report (Sec. 3.2.S.6)',
          filingTier: 'Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Implement immediately; report in next BLA Annual Report',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Updated Module 3.2.S.6 in Annual Report with tightened specification table',
            'Supplier CoA and engineering assessment confirming unchanged freeze-thaw and CCI performance',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.6 & Appendix (DS Container Closure System)',
            regulatoryExcerpt:
              'Changes in bioburden-controlled DS container closure systems that do not alter contact material or product quality, and specification tightening, are reportable in an Annual Report.',
            ichReference: '21 CFR 601.12(d)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — DS Cryobag/Bottle Dimensions)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.S.6)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & revised Module 3.2.S.6 specifications/drawings',
            'Freeze-thaw cycle validation & homogeneity/aggregation assessment in new cryobag/bottle size',
            'Container Closure Integrity (CCI) and comparative real-time stability data',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.6 (Container Closure System Dimensions)',
            regulatoryExcerpt:
              'Addition or replacement of a primary DS container closure system with changed dimensions or surface-to-volume ratio requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.d.1.a.1',
    code: 'B.I.d.1.a.1',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Reduction of DS re-test period or frozen storage shelf-life',
    description:
      'Shortening/reduction of the approved Drug Substance re-test period or frozen/liquid storage shelf-life, distinguishing proactive business/supply-chain reductions from reductions triggered by out-of-specification (OOS) stability trends.',
    keywords: [
      'B.I.d.1.a.1',
      'reduction of DS shelf-life',
      'reduction of re-test',
      'shorten DS storage period',
      'frozen shelf-life reduction',
      '3.2.S.7',
      'OOS stability',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Note that under ICH Q5C, biologicals do not carry chemical "re-test" periods—they hold a defined DS storage shelf-life; ensure DP manufacturing schedules align with shortened DS expiry.',
      'Recombinant Protein': 'Verify whether shortening DS storage period reflects true degradation (e.g., deamidation/oxidation) vs. inventory harmonization.',
      Vaccine: 'Shortening bulk antigen hold/storage period must be evaluated against multi-batch blending and formulation timelines.',
      'Cell & Gene Therapy': 'Shortening frozen viral vector or cell bank/intermediate DS expiry due to potency loss requires immediate FDA/EMA/CDSCO consultation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the DS shelf-life reduction NOT caused by an unexpected stability failure, OOS trend, or manufacturing defect (Condition 1 & 5 under PAC/1108 Sec. 4.1.7.1)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.1.7.1, reducing DS shelf-life not driven by stability concerns qualifies as Level II Notifiable Change; reductions resulting from stability failure/OOS require Level I Supplement & CAPA.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Non-OOS DS Shelf-Life Reduction)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.1 (Cond. 1, 5)',
          filingTier: 'Level II — Notifiable Change (Moderate)',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change filing & updated Module 3.2.S.7.1',
            'Rationale confirming reduction is proactive/operational and NOT due to OOS stability trends',
            'Summary of approved ongoing stability data supporting the shortened storage period',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.1 (Reduction of Shelf-Life / Storage Period — Cond. 1, 5)',
            regulatoryExcerpt:
              'Reduction of the DS storage period not resulting from recurring stability failures or manufacturing events is filed as a Level II Notifiable Change with updated Module 3.2.S.7.',
            ichReference: 'ICH Q5C & ICH Q1A(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level I Supplement (Stability Failure / OOS-Driven Reduction)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.1 (Outside Conditions — OOS)',
          filingTier: 'Level I — Supplement (Prior Approval & CAPA Investigation)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review + immediate safety/quality notification',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & root-cause investigation of OOS stability trend',
            'Impact assessment on already-manufactured Drug Product lots produced from aged DS',
            'Updated Module 3.2.S.7.1, 3.2.S.7.3 stability tables, and revised post-approval commitment',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.1 (Reduction Outside Conditions)',
            regulatoryExcerpt:
              'Reduction of DS shelf-life triggered by unexpected stability failures or OOS trends requires root-cause investigation, DP impact assessment, and Level I Supplement review.',
            ichReference: 'ICH Q5C & CDSCO Good Pharmacovigilance/Quality Guidelines',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the reduction NOT a consequence of unexpected events during manufacture or because of stability concerns (B.I.d.1.a.1 Condition 1)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.I.d.1.a.1, reducing DS re-test/storage period is Type IA only when NOT caused by manufacturing events or stability concerns; otherwise it requires Type IB / Type II assessment.',
        if_yes: {
          classification: 'EMA Type IA (Proactive Reduction of DS Storage Period)',
          subCode: 'EMA B.I.d.1.a.1 (Cond. 1 Met)',
          filingTier: 'Type IA — Reduction of DS Re-Test / Storage Period',
          severity: 'minor',
          timeline: 'Immediate implementation (annual notification within 12 months)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA B.I.d.1.a.1) & Module 1.0 Cover Letter',
            'Updated Module 3.2.S.7.1 specifying revised DS storage period',
            'Signed declaration confirming reduction is not triggered by stability concerns or manufacturing failures',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.a.1 (Condition 1)',
            regulatoryExcerpt:
              'Reduction of the re-test period or storage period of the active substance is classified as Type IA provided the change is not a consequence of unexpected events arising during manufacture or because of stability concerns.',
            ichReference: 'ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Stability-Concern / OOS-Driven DS Storage Reduction)',
          subCode: 'EMA B.I.d.1.z (Type II — Stability / OOS Impact)',
          filingTier: 'Type II — Major Quality/Stability Investigation Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (plus rapid quality defect alert if warranted)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.I.d.1.z) & Module 2.3 Quality Overall Summary',
            'Complete OOS stability root-cause investigation & affected DP batch risk evaluation',
            'Updated Module 3.2.S.7.3 real-time stability profiles and tightened DS shelf-life commitment',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.a.1 Condition 1 & Section B.I.d.1.z',
            regulatoryExcerpt:
              'Where reduction of active substance storage period arises from unexpected manufacturing events or stability concerns, Condition 1 of B.I.d.1.a.1 is not met and full assessment under Type IB/Type II is required.',
            ichReference: 'ICH Q5C & EU GMP Annex 15',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the DS shelf-life reduction occur with NO widening of acceptance criteria (and NOT involving an ultra-short Cell & Gene Therapy shelf-life)?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) p. 49, tightening or reducing an expiration/storage dating period (without relaxing acceptance criteria) is CBE-0 under 21 CFR 601.12(c)(5); OOS-driven or CGT reductions may require PAS/consultation.',
        if_yes: {
          classification: 'USFDA CBE-0 (Reduction of DS Storage Period)',
          subCode: '21 CFR 601.12(c)(5) — CBE-0 (Sec. 3.2.S.7)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & updated Module 3.2.S.7.1 / 3.2.S.7.2',
            'Justification confirming acceptance criteria remain unchanged or tightened',
            'Updated stability data summary supporting the shortened DS dating period',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Appendix (Examples — Stability / Shortening Expiration Dating Period)',
            regulatoryExcerpt:
              'Reduction of expiration dating or DS storage period to ensure tighter quality margin (without relaxing specification acceptance criteria) is submitted as CBE-0 under 21 CFR 601.12(c)(5).',
            ichReference: '21 CFR 601.12(c)(5) & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA PAS / Agency Consultation (OOS-Driven or CGT Dating Reduction)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.S.7)',
          filingTier: 'Prior Approval Supplement (PAS) + Field Alert Evaluation',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review) + immediate BPDR evaluation if distributed',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & Biological Product Deviation Report (BPDR) check if applicable',
            'Full OOS stability root-cause report and impact analysis on Drug Product lots',
            'Revised Module 3.2.S.7 stability data and post-approval stability protocol',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.7 (Stability — OOS / Acceptance Criteria Impact)',
            regulatoryExcerpt:
              'Stability changes arising from OOS trends, widened criteria, or critical CGT shelf-life alterations require PAS evaluation and Agency review.',
            ichReference: '21 CFR 601.12(b) & 21 CFR 600.14',
          },
        },
      },
    },
  },
  {
    id: 'B.I.d.1.a.4',
    code: 'B.I.d.1.a.4',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Extension of DS re-test period or frozen shelf-life (real-time per protocol vs. extrapolated)',
    description:
      'Extension of Drug Substance storage period / frozen shelf-life supported by real-time stability data generated strictly in accordance with the approved stability protocol versus extrapolated or non-protocol data.',
    keywords: [
      'B.I.d.1.a.4',
      'B.I.d.1.a.3',
      'B.I.d.1.a.2',
      'extension of DS shelf-life',
      'extend DS storage',
      're-test period extension',
      'approved stability protocol',
      'real-time stability',
      'extrapolated',
      '3.2.S.7',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Under ICH Q5C, mAb DS shelf-life extensions require real-time data on >=3 representative batches through the full proposed storage period (extrapolation is generally unacceptable for biologicals).',
      'Recombinant Protein': 'Verify bioassay potency, charge variant profiles, and subvisible particle stability at the extended storage timepoint.',
      Vaccine: 'Confirm antigen integrity and adjuvant compatibility/immunogenicity across the extended DS hold period.',
      'Cell & Gene Therapy': 'Verify vector genome titer, infectious titer, and cell viability across extended cryopreservation duration.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the extension supported by full real-time stability data on >=3 commercial/production batches per the approved protocol, with no CCS/storage condition change and an initial approved shelf-life >=24 months (Cond. 1,2,3,5,6)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.1.7.1, real-time extensions meeting Conditions 1,2,3,5,6 are Level III Annual Notification; extensions using <3 production batches or ICH Q1E extrapolation require Level II Notifiable Change (or Level I for biologics lacking real-time data).',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Full Real-Time Data Per Protocol)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.1 (Cond. 1, 2, 3, 5, 6)',
          filingTier: 'Level III — Annual Notification (Notify & Implement)',
          severity: 'minor',
          timeline: 'Annual Notification (stability report ready within 15 days)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Updated Module 3.2.S.7.1 & 3.2.S.7.3 real-time stability tables on >=3 production lots',
            'Cross-reference to approved post-approval stability protocol (no changes to CCS or storage temp)',
            'Statistical trend confirmation showing all CQAs within approved specification limits',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.1 (Extension of Shelf-Life — Conditions 1, 2, 3, 5, 6)',
            regulatoryExcerpt:
              'Extension of Drug Substance storage period backed by full real-time data on at least three production batches per the approved protocol without CCS or storage condition changes is a Level III Annual Notification.',
            ichReference: 'ICH Q5C',
          },
        },
        if_no: {
          classification: 'CDSCO Level II Notifiable / Level I Supplement (<3 Lots or Extrapolated)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.1 (Cond. 1, 4, 5, 6 / Outside Cond.)',
          filingTier: 'Level II Notifiable Change (ICH Q1E) or Level I Supplement (Biologics Without Real-Time)',
          severity: 'prior_approval',
          timeline: '15-day opinion (Level II) / 90–120 calendar days DCGI review (Level I)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.7.1 / 3.2.S.7.3 stability dossier',
            'Justification for <3 commercial batches or statistical extrapolation (noting ICH Q5C expects real-time data for biologicals)',
            'Updated post-approval stability commitment to complete real-time data on commercial lots',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.1 (Conditions 1, 4, 5, 6 & Extrapolated Extensions)',
            regulatoryExcerpt:
              'Extensions relying on fewer than three production batches, modified stability protocols, or extrapolation require Level II Notifiable Change or Level I Supplement assessment.',
            ichReference: 'ICH Q5C & ICH Q1E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the DS storage extension supported by full real-time stability data generated strictly in accordance with the EMA-approved stability protocol (B.I.d.1.a.4)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, biological DS storage extension per an approved stability protocol with real-time data is Type IB (B.I.d.1.a.4); extensions for biological/immunological DS NOT in accordance with an approved protocol are Type II (B.I.d.1.a.3).',
        if_yes: {
          classification: 'EMA Type IB (Real-Time Data Per Approved Stability Protocol)',
          subCode: 'EMA B.I.d.1.a.4',
          filingTier: 'Type IB — Extension of Biological DS Storage Period (Protocol-Backed)',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.I.d.1.a.4) & Module 1.0 Cover Letter',
            'Updated Module 3.2.S.7.1 & 3.2.S.7.3 with full real-time stability data covering requested period',
            'Confirmation that all testing was conducted strictly per the previously approved stability protocol',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.a.4',
            regulatoryExcerpt:
              'Extension of storage period of a biological/immunological active substance supported by real-time stability data obtained in accordance with an approved stability protocol is classified as Type IB.',
            ichReference: 'ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — Biological DS Not Per Approved Protocol)',
          subCode: 'EMA B.I.d.1.a.3 (Biological AS Outside Approved Protocol)',
          filingTier: 'Type II — Major Stability Assessment for Biological Active Substance',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.I.d.1.a.3) & Quality Overall Summary (Module 2.3)',
            'Full real-time stability reports (Module 3.2.S.7.3) and justification for protocol deviation/extrapolation',
            'Statistical trend & degradation kinetics analysis across potency, purity, and aggregates',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.a.3 (and B.I.d.1.a.2 Footnote)',
            regulatoryExcerpt:
              'Extension of storage period of a biological/immunological active substance not in accordance with an approved stability protocol requires a Type II variation.',
            ichReference: 'ICH Q5C (No Extrapolation for Biologicals)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the DS shelf-life extension fully supported by completed real-time commercial-lot data generated strictly per an FDA-approved stability protocol?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) Section 3.2.S.7, shelf-life extension supported by full real-time data per an approved protocol is Annual Report; extensions without an approved protocol or relying on extrapolation require PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (Real-Time Data Per Approved Stability Protocol)',
          subCode: '21 CFR 601.12(d) — Annual Report (Sec. 3.2.S.7)',
          filingTier: 'Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Implement upon protocol completion; report in next BLA Annual Report',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Updated Module 3.2.S.7.1 & 3.2.S.7.3 real-time data tables included in BLA Annual Report',
            'Reference to BLA approval date of the governing stability protocol',
            'Statistical verification confirming all batches pass all specifications through the extended timepoint',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.7 (Stability — Shelf-Life Extension Per Approved Protocol)',
            regulatoryExcerpt:
              'Extension of the expiration dating / storage period of DS based on real-time stability data obtained from commercial lots according to an approved stability protocol is reportable in an Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Unapproved Protocol / Extrapolated)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.S.7)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & complete Module 3.2.S.7 stability data package',
            'Scientific justification for non-protocol lots, protocol modifications, or statistical extrapolation',
            'Updated post-approval stability commitment (Module 3.2.S.7.2)',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.7 (Stability — Extension Without Approved Protocol)',
            regulatoryExcerpt:
              'Extension of the DS storage period not supported by full real-time data under an approved stability protocol (or involving modified criteria/extrapolation) requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.I.d.1.b.1',
    code: 'B.I.d.1.b.1',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Tightening (more restrictive) of DS storage temperature or labelled storage conditions',
    description:
      'Change to stricter/more restrictive Drug Substance storage temperature or labelled precautionary storage criteria (e.g., tightening -20°C +/- 5°C to <= -65°C, or adding "Protect from light" / "Do not freeze"), not driven by unexpected stability failure.',
    keywords: [
      'B.I.d.1.b.1',
      'more restrictive storage',
      'tightening storage temperature',
      'stricter DS storage',
      'labelled storage conditions',
      '3.2.S.7',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Moving from -20°C to -70°C must be checked for glass-transition temperature (Tg\') effects and cryobag brittleness.',
      'Recombinant Protein': 'Adding "Protect from light" or tightening upper temperature bounds improves oxidative stability.',
      Vaccine: 'Ensure lower storage temperatures do not freeze aluminum-adjuvanted bulk antigen.',
      'Cell & Gene Therapy': 'Tightening cryo-storage below -150°C vapor phase LN2 preserves vector/cell viability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly tightening storage temperature acceptance criteria or adding a protective precaution without changing the underlying stability profile or container integrity (Condition 1)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.1.7.2, tightening DS storage temperature criteria is Level III Annual Notification; adding/deleting cautionary statements or relaxing limits is Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Tightened Storage Temperature)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.2 (Cond. 1)',
          filingTier: 'Level III — Annual Notification (Notify & Implement)',
          severity: 'minor',
          timeline: 'Annual Notification (data ready within 15 days)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Updated Module 3.2.S.7.1 specifying tightened DS storage temperature range',
            'Rationale confirming no adverse freeze/container-integrity impact at the tighter temperature',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.2 (Labelled Storage Conditions — Cond. 1)',
            regulatoryExcerpt:
              'Tightening a storage temperature acceptance criterion for Drug Substance without adverse impact on stability or container integrity qualifies as Level III Annual Notification.',
            ichReference: 'ICH Q5C & ICH Q1A(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Cautionary Statement / Thermal Impact)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.2 (Cond. 1 Not Met / Precaution Change)',
          filingTier: 'Level II — Notifiable Change',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 & updated Module 3.2.S.7.1 / 3.2.S.6 thermal compatibility verification',
            'Supporting stability and container brittleness/freeze-thaw data at the stricter condition',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.2 (Change in Storage Conditions)',
            regulatoryExcerpt:
              'Adding or modifying cautionary storage statements or altering thermal storage ranges beyond simple criterion tightening requires Level II Notifiable Change submission.',
            ichReference: 'ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly to more restrictive DS storage conditions AND NOT caused by unexpected manufacturing events or stability concerns (B.I.d.1.b.1 Condition 1)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.I.d.1.b.1, changing to more restrictive storage conditions is Type IA when Condition 1 is met; otherwise Type IB/Type II.',
        if_yes: {
          classification: 'EMA Type IA (More Restrictive DS Storage Conditions)',
          subCode: 'EMA B.I.d.1.b.1 (Cond. 1 Met)',
          filingTier: 'Type IA — Change to More Restrictive Active Substance Storage Conditions',
          severity: 'minor',
          timeline: 'Immediate implementation (annual notification within 12 months)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF (Type IA B.I.d.1.b.1) & Module 3.2.S.7.1 update',
            'Confirmation that tighter storage condition is not due to unexpected manufacturing or stability failures',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.b.1 (Condition 1)',
            regulatoryExcerpt:
              'Change to more restrictive storage conditions of the active substance is Type IA provided the change is not a consequence of unexpected events during manufacture or stability concerns.',
            ichReference: 'ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Biological Storage Change Triggered by Stability/OOS Event)',
          subCode: 'EMA B.I.d.1.b.2 (Biological AS — Stability Concern)',
          filingTier: 'Type II — Biological Active Substance Storage Condition Change',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.I.d.1.b.2) & Quality Overall Summary',
            'Root-cause stability investigation and real-time stability data at revised storage temperature',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.b.1 Condition 1 & B.I.d.1.b.2',
            regulatoryExcerpt:
              'When tightening of biological DS storage conditions is triggered by stability concerns or manufacturing deviations, Type II evaluation of supporting stability and batch impact data is required.',
            ichReference: 'ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the stricter DS storage condition apply only to tightening an acceptance range without changing the validated shipping configuration or stability protocol?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) p. 34, changing DS storage conditions (temperature, humidity, orientation) generally requires PAS unless narrowing limits within validated operating margins (CBE-0).',
        if_yes: {
          classification: 'USFDA CBE-0 (Tightened Storage Criterion Within Validated Range)',
          subCode: '21 CFR 601.12(c)(5) — CBE-0 (Sec. 3.2.S.7)',
          filingTier: 'Changes Being Effected in 0 Days (CBE-0)',
          severity: 'moderate',
          timeline: 'Implement immediately upon FDA receipt',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h (CBE-0) & updated Module 3.2.S.7.1',
            'Data confirming cryobag/container integrity and product quality within tighter temperature band',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.7 & Appendix (Tightening Storage / Controls)',
            regulatoryExcerpt:
              'Tightening storage control ranges within existing validated operating boundaries without altering product quality or CCS integrity may be filed via CBE-0 under 21 CFR 601.12(c)(5).',
            ichReference: '21 CFR 601.12(c)(5)',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — Altered DS Storage Temperature)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.S.7)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.S.7 stability dossier',
            'Freeze-thaw, container-brittleness, and real-time stability data at the new storage temperature',
            'Updated DS cold-chain shipping validation protocol/report',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.7 (Change in Storage Conditions)',
            regulatoryExcerpt:
              'Change in storage conditions (e.g., temperature, humidity, or orientation) for DS or intermediates requires a Prior Approval Supplement (PAS) unless already covered by an approved protocol.',
            ichReference: '21 CFR 601.12(b) & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.I.d.1.b.3',
    code: 'B.I.d.1.b.3',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change in DS storage temperature or shipping / cold-chain validation conditions',
    description:
      'Relaxation or modification of Drug Substance storage temperature (e.g., -70°C to -20°C or 2–8°C) or change in bulk DS cold-chain shipping/transport validation conditions (e.g., dry-ice shipper, phase-change thermal lanes, excursion limits).',
    keywords: [
      'B.I.d.1.b.3',
      'B.I.d.1.b.2',
      'DS storage temperature',
      'cold-chain',
      'cold chain',
      'shipping validation',
      'temperature excursion',
      '-70 to -20',
      '3.2.S.7',
    ],
    cmcImpact: 'Stability & Cold-Chain',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Transitioning mAb DS from -70°C to -20°C or 2–8°C requires close monitoring of deamidation, aggregation, and microbial control.',
      'Recombinant Protein': 'Verify proteolytic cleavage and oxidation under higher storage temperatures or transit excursions.',
      Vaccine: 'Confirm cold-chain qualification (ISTA 7D / WHO lane profiles) and excursion budget across multi-leg DS shipments.',
      'Cell & Gene Therapy': 'Any deviation in cryogenic dry-shipper LN2 validation or transient warming events poses high potency loss risk.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change limited to adding a validated storage/shipping option supported by an approved stability protocol (and NOT relaxing labelled DS storage limits without stability bridging)?',
        conditionTooltip:
          'Under CDSCO PAC/1108 Section 4.1.7.2, adding a storage condition or updating shipping validation per approved protocol is Level II Notifiable Change; relaxing DS storage temperature without approved protocol requires Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Validated Storage / Cold-Chain Addition)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.2 (Cond. 1)',
          filingTier: 'Level II — Notifiable Change (Protocol-Backed Cold-Chain)',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.S.7 / 3.2.S.2.5 shipping validation summary',
            'Thermal qualification (summer/winter lane profiles) & real-time DS stability data per approved protocol',
            'Excursion stability data supporting transit duration',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.2 (Addition/Modification of Storage Conditions — Cond. 1)',
            regulatoryExcerpt:
              'Addition of a validated storage condition or shipping thermal profile backed by approved protocol stability data is categorized as a Level II Notifiable Change.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Prior Approval — Relaxed DS Storage Temp)',
          subCode: 'CDSCO PAC/1108 Sec. 4.1.7.2 (Outside Conditions)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & updated Module 3.2.S.7.1 / 3.2.S.7.3',
            'Full comparative real-time and accelerated stability data at the proposed warmer DS storage condition',
            'ICH Q5E analytical comparability & cold-chain qualification report',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.1.7.2 (Storage Condition Relaxation Outside Conditions)',
            regulatoryExcerpt:
              'Relaxation of labelled Drug Substance storage temperature or introduction of unvalidated cold-chain conditions requires full stability justification and Level I Supplement approval.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the biological DS storage/cold-chain change supported by real-time stability data obtained strictly under an EMA-approved stability protocol (B.I.d.1.b.3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, changing biological DS storage conditions per an approved stability protocol is Type IB (B.I.d.1.b.3); changing biological DS storage conditions NOT per an approved stability protocol is Type II (B.I.d.1.b.2).',
        if_yes: {
          classification: 'EMA Type IB (Storage / Cold-Chain Change Per Approved Protocol)',
          subCode: 'EMA B.I.d.1.b.3',
          filingTier: 'Type IB — Protocol-Supported Biological DS Storage Change',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.I.d.1.b.3) & Module 1.0 Cover Letter',
            'Updated Module 3.2.S.7.1 & 3.2.S.7.3 real-time stability data at the proposed condition',
            'Cold-chain shipping qualification summary & cross-reference to approved stability protocol',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.b.3',
            regulatoryExcerpt:
              'Change in storage conditions of active substance supported by stability studies performed in accordance with an approved stability protocol is classified as Type IB.',
            ichReference: 'ICH Q5C & EU GDP Guidelines',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — Biological DS Not Per Approved Protocol)',
          subCode: 'EMA B.I.d.1.b.2',
          filingTier: 'Type II — Biological Active Substance Storage / Cold-Chain Change',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.I.d.1.b.2) & Quality Overall Summary (Module 2.3)',
            'Full real-time stability data at revised DS storage temperature (Module 3.2.S.7.3)',
            'Cold-chain shipping validation report & ICH Q5E comparability evaluation across CQAs',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.d.1.b.2 (Biological/Immunological Active Substance)',
            regulatoryExcerpt:
              'Change in storage conditions for a biological/immunological active substance not in accordance with an approved stability protocol is classified as a Type II variation.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change ONLY an update to DS shipping conditions executed strictly in accordance with an FDA-approved shipping validation protocol (without changing DS storage temperature)?',
        conditionTooltip:
          'Under USFDA CMC Guidance (June 2021) p. 33–34, changing DS shipping conditions per an approved shipping validation protocol is Annual Report; changing DS shipping without an approved protocol or changing DS storage temperature requires PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (Shipping Change Per Approved Validation Protocol)',
          subCode: '21 CFR 601.12(d) — Annual Report (Sec. 3.2.S.2.5 / 3.2.S.7)',
          filingTier: 'Annual Report (Protocol-Governed Shipping Validation)',
          severity: 'minor',
          timeline: 'Implement upon qualification; report in next BLA Annual Report',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Summary of shipping qualification data executed per FDA-approved shipping validation protocol',
            'Updated Module 3.2.S.2.5 cold-chain transport parameters in Annual Report',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.2.5 / 3.2.S.7 (Shipping Conditions Per Approved Protocol)',
            regulatoryExcerpt:
              'Changes in DS shipping conditions supported by data generated under an FDA-approved shipping validation protocol are reportable in an Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — DS Storage / Unapproved Shipping)',
          subCode: '21 CFR 601.12(b) — PAS (Sec. 3.2.S.7)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.S.7 stability data at proposed storage temperature',
            'Cold-chain shipping validation report (extreme summer/winter thermal stress lanes)',
            'ICH Q5E comparability and excursion impact report',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section 3.2.S.7 (Storage Conditions & Shipping Validation)',
            regulatoryExcerpt:
              'Changes in DS storage conditions (e.g., temperature, humidity) or shipping conditions without an approved shipping validation protocol require a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.e.1',
    code: 'B.I.e.1',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Submission of a new DS Design Space or Post-Approval Change Management Protocol (PACMP / CP)',
    description:
      'Prospective submission of a new Drug Substance Design Space (or extension of an approved Design Space) or a new Post-Approval Change Management Protocol (PACMP) / Comparability Protocol (CP) establishing predefined comparability criteria and reduced future reporting tiers.',
    keywords: [
      'B.I.e.1',
      'B.I.e.1.a',
      'B.I.e.1.b',
      'B.I.e.2',
      'new DS PACMP',
      'new comparability protocol',
      'DS design space',
      'post-approval change management protocol',
      '21 CFR 601.12(e)',
      'ICH Q12',
    ],
    cmcImpact: 'PACMP / Comparability Protocol',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Define Critical Process Parameters (CPPs), multivariate proven acceptable ranges (PARs), and ICH Q5E CQA acceptance criteria (glycans, charge, aggregates, Fc binding) upfront in the PACMP/CP.',
      'Recombinant Protein': 'Ideal for pre-approving future DS site transfers, resin replacements, or scale-up steps with clear comparability protocols.',
      Vaccine: 'Specify potency, antigenicity, and adjuvant-binding comparability gates for prospective DS facility or seed lot transitions.',
      'Cell & Gene Therapy': 'Clearly justify any proposed reduced reporting category because FDA/EMA/CDSCO scrutinize CP eligibility for complex viral/cell therapies.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the submission strictly a minor editorial update to an already-approved DS protocol with NO change to acceptance criteria, study design, or reporting tier?',
        conditionTooltip:
          'Submitting a new DS Change Management / Comparability Protocol or Design Space requires CDSCO Level I Supplement approval; minor administrative protocol clarifications may be Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Minor Edit to Approved DS Protocol)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 (Minor Protocol Clarification)',
          filingTier: 'Level II — Notifiable Change',
          severity: 'moderate',
          timeline: '15 calendar days acknowledgement opinion',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & tracked-changes protocol document',
            'Justification confirming acceptance criteria, sample sizes, and comparability scope remain unchanged',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 (Level II Notifiable Change) & Section 4.1.7.3',
            regulatoryExcerpt:
              'Minor modifications to approved testing or stability protocols that do not relax acceptance criteria or reduce validation rigor are reviewed as Level II Notifiable Changes.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Prior Approval — New DS PACMP / Design Space)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.1 (New DS Comparability Protocol / Design Space)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & complete Module 3.2.R / 3.2.S.2.6 prospective Comparability Protocol',
            'Risk assessment (FMEA) linking CPPs/CQAs and ICH Q5E comparability acceptance criteria',
            'Proposed post-approval notification category for future protocol execution',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.1 (Level I Supplement) & Section 4.1',
            regulatoryExcerpt:
              'Introduction of a new Drug Substance Design Space or prospective Post-Approval Change Management Protocol requires full scientific assessment and Level I Supplement approval by CDSCO.',
            ichReference: 'ICH Q8(R2), ICH Q11 & ICH Q12',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the submission ONLY a minor modification to an already-approved DS PACMP that does not widen acceptance criteria or alter study strategy (B.I.e.4.b)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, introducing a new DS Design Space (B.I.e.1) or new DS PACMP (B.I.e.2) is always Type II; minor changes to an approved PACMP are Type IB (B.I.e.4.b).',
        if_yes: {
          classification: 'EMA Type IB (Minor Change to Approved DS PACMP)',
          subCode: 'EMA B.I.e.4.b',
          filingTier: 'Type IB — Minor Change to Approved DS PACMP',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.I.e.4.b) & comparative table of approved vs. modified PACMP',
            'Scientific rationale confirming no reduction in comparability sensitivity or CQA coverage',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.4.b (Minor Changes to Approved PACMP)',
            regulatoryExcerpt:
              'Minor changes to an approved Post-Approval Change Management Protocol that do not change the strategy or lower the acceptance criteria are classified as Type IB.',
            ichReference: 'ICH Q12 & EMA/CHMP/CVMP/QWP/586330/2010',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — New DS Design Space / New DS PACMP)',
          subCode: 'EMA B.I.e.1 (Design Space) / B.I.e.2 (New PACMP)',
          filingTier: 'Type II — New DS Design Space or PACMP Submission',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II B.I.e.1 or B.I.e.2) & Module 2.3 Quality Overall Summary',
            'Full DS PACMP / Design Space dossier (Module 3.2.S.2.6 / 3.2.R) with DoE, risk assessment, and CQA criteria',
            'Proposed step-2 implementation variation category (Type IA_IN / Type IB under B.I.e.5)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.1 (Design Space) & B.I.e.2 (Introduction of PACMP)',
            regulatoryExcerpt:
              'Introduction of a new Design Space (or extension thereof) or introduction of a Post-Approval Change Management Protocol related to the active substance requires a Type II variation.',
            ichReference: 'ICH Q8(R2), ICH Q11 & ICH Q12',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the submission a minor editorial revision to an approved Comparability Protocol (or withdrawal of a CP) with NO change to acceptance criteria or reporting category?',
        conditionTooltip:
          'Under 21 CFR 601.12(e) and USFDA CMC Guidance (June 2021) Sec. IV.D, submitting a new Comparability Protocol or modifying an approved CP requires a PAS unless the change is purely editorial/more restrictive.',
        if_yes: {
          classification: 'USFDA CBE-0 / Annual Report (Editorial / Restrictive CP Clarification)',
          subCode: '21 CFR 601.12(e) / 601.12(d) (Minor CP Revision)',
          filingTier: 'CBE-0 or Annual Report (No Relaxation of CP Criteria)',
          severity: 'moderate',
          timeline: 'Implement immediately upon notification / next Annual Report',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & redlined Comparability Protocol in Module 3.2.R',
            'Justification confirming acceptance criteria, test methods, and reporting category remain intact or stricter',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols — 21 CFR 601.12(e))',
            regulatoryExcerpt:
              'Submission of a new Comparability Protocol or substantive modification requires a PAS under 21 CFR 601.12(e), whereas purely editorial/restrictive revisions do not relax approved criteria.',
            ichReference: '21 CFR 601.12(e) & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — New DS Comparability Protocol)',
          subCode: '21 CFR 601.12(e) — PAS (New / Modified CP)',
          filingTier: 'Prior Approval Supplement (PAS — 21 CFR 601.12(e))',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS — Comparability Protocol) & Module 3.2.R prospective CP',
            'Specific CMC changes covered, risk assessment, and ICH Q5E analytical/stability test plan',
            'Explicit justification for proposed reduced reporting category (CBE-30, CBE-0, or AR) upon implementation',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols)',
            regulatoryExcerpt:
              'Under 21 CFR 601.12(e), an applicant may submit a Comparability Protocol in a Prior Approval Supplement (PAS) describing specific tests, validation studies, and acceptance criteria to support a reduced reporting category for future changes.',
            ichReference: '21 CFR 601.12(e) & FDA Comparability Protocols Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.I.e.2',
    code: 'B.I.e.2',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Implementation of an approved DS PACMP / Comparability Protocol (Step 2 Execution)',
    description:
      'Implementation of a Drug Substance manufacturing, site, process, or analytical change strictly pursuant to a previously approved Post-Approval Change Management Protocol (PACMP / Comparability Protocol), vs. implementation where deviations or unexpected CQA shifts occurred.',
    keywords: [
      'B.I.e.2',
      'B.I.e.5',
      'B.I.e.5.a',
      'B.I.e.5.b',
      'B.I.e.5.c',
      'B.I.e.3',
      'implement DS PACMP',
      'approved PACMP',
      'approved comparability protocol',
      'Step 2 PACMP',
      'execute CP',
    ],
    cmcImpact: 'PACMP / Comparability Protocol',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Confirm every analytical, glycan, potency, and stability criterion predefined in the approved DS PACMP is met without unexpected peaks or CQA shifts.',
      'Recombinant Protein': 'Verify pre- and post-change side-by-side comparability data matches all protocol thresholds before invoking reduced reporting.',
      Vaccine: 'Confirm antigen potency and viral safety criteria under the approved protocol are 100% satisfied.',
      'Cell & Gene Therapy': 'Note EMA B.I.e.5.c requires at least Type IB (never Type IA_IN) when implementing a PACMP for biological/immunological substances.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Were 100% of the predefined validation, ICH Q5E comparability, and stability acceptance criteria in the CDSCO-approved DS protocol met with NO deviations?',
        conditionTooltip:
          'When a change is executed strictly within an already-approved DS protocol (e.g., WCB/validation protocol) and all acceptance criteria pass, CDSCO permits Level II Notifiable Change / Level III Annual Notification; any protocol failure or deviation escalates to Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II Notifiable / Level III Annual (Protocol Criteria Met)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.2 / Sec. 4.1 (Approved Protocol Implementation)',
          filingTier: 'Reduced Tier per Approved Protocol (Level II Notifiable or Level III Annual)',
          severity: 'moderate',
          timeline: '15 calendar days opinion (Level II) / Annual Notification (Level III)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 referencing original DCGI protocol approval letter & date',
            'Executed validation & ICH Q5E comparability report showing 100% pass against predefined criteria',
            'Updated Module 3.2.S sections reflecting the implemented change',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.2 & Section 4.1.2 (Implementation Under Approved Protocol)',
            regulatoryExcerpt:
              'Implementation of changes executed strictly per a CDSCO-approved protocol where all predefined comparability and stability criteria are satisfied qualifies for the reduced notification tier.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Protocol Deviation / Acceptance Criteria Missed)',
          subCode: 'CDSCO PAC/1108 Sec. 2.1.1 (Protocol Criteria Not Met)',
          filingTier: 'Level I — Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & deviation investigation report',
            'Full ICH Q5E comparability & non-clinical/clinical bridging rationale for missed protocol attributes',
            'Updated Module 3.2.S dossier',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (PAC/1108, Ver 1.1)',
            sectionClause: 'Section 2.1.1 (Level I Supplement — Outside Approved Protocol)',
            regulatoryExcerpt:
              'If any predefined acceptance criterion in an approved protocol is not met or process deviations arise, the reduced reporting pathway is forfeited and a Level I Supplement is mandatory.',
            ichReference: 'ICH Q5E & ICH Q12',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Were all predefined conditions and comparability acceptance criteria in the EMA-approved DS PACMP fully met (B.I.e.5.c for biological/immunological substances)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.I.e.5.c, implementation of an approved DS PACMP for a biological/immunological product is Type IB (never Type IA_IN); if protocol criteria are NOT met or the change falls outside the PACMP, Type II applies.',
        if_yes: {
          classification: 'EMA Type IB (Implementation of Approved Biological DS PACMP)',
          subCode: 'EMA B.I.e.5.c',
          filingTier: 'Type IB — Biological Active Substance PACMP Implementation',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB B.I.e.5.c) & copy of approved PACMP',
            'Executed ICH Q5E comparability & PPQ summary demonstrating full compliance with PACMP criteria',
            'Updated Module 3.2.S sections & Module 2.3 addendum',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.5.c (Biological/Immunological Product PACMP)',
            regulatoryExcerpt:
              'Implementation of changes foreseen in an approved Post-Approval Change Management Protocol related to a biological/immunological active substance is classified as Type IB.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval — PACMP Criteria Not Met / Deviation)',
          subCode: 'EMA B.I.e.5 (Outside Approved PACMP -> Type II)',
          filingTier: 'Type II — Full Assessment Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary explaining deviation from approved PACMP',
            'Full comparability, statistical, and stability evaluation for out-of-protocol attributes',
            'Updated Module 3.2.S sections',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.5 & Chapter II (PACMP Implementation)',
            regulatoryExcerpt:
              'Where the results of studies conducted under an approved PACMP do not fulfill the pre-established acceptance criteria, the variation cannot follow B.I.e.5.c and must be submitted under the standard Type II classification.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Were 100% of the studies, validation runs, and acceptance criteria specified in the FDA-approved Comparability Protocol met (allowing the CP-designated reduced CBE-30/CBE-0/AR tier)?',
        conditionTooltip:
          'Under 21 CFR 601.12(e) and USFDA CMC Guidance (June 2021) Sec. IV.D, implementing a change that satisfies every CP requirement uses the reduced reporting category specified in the approved CP (CBE-30, CBE-0, or AR); any failed criterion reverts to PAS.',
        if_yes: {
          classification: 'USFDA Reduced Tier per Approved CP (CBE-30 / CBE-0 / Annual Report)',
          subCode: '21 CFR 601.12(e) — Approved CP Implementation (CBE-30 / CBE-0 / AR)',
          filingTier: 'Reduced Reporting Category Designated in Approved CP',
          severity: 'moderate',
          timeline: '0–30 days (CBE-0 / CBE-30) or next Annual Report as approved in CP',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h citing the FDA-approved Comparability Protocol STN/BLA supplement reference',
            'Executed comparability/validation data table confirming 100% pass of predefined CP criteria',
            'Updated Module 3.2.S sections reflecting the implemented DS change',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols — Implementing Approved CP)',
            regulatoryExcerpt:
              'Once a Comparability Protocol is approved under 21 CFR 601.12(e), the applicant implements the specified change using the reduced reporting category designated in the CP provided all predetermined acceptance criteria are met.',
            ichReference: '21 CFR 601.12(e) & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA Prior Approval Supplement (PAS — CP Criteria Not Met)',
          subCode: '21 CFR 601.12(b) — PAS (CP Deviation)',
          filingTier: 'Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120 calendar days (4-month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) explaining why the approved CP criteria were not satisfied',
            'Full ICH Q5E comparability data, root-cause assessment, and bridging justification',
            'Updated Module 3.2.S sections',
          ],
          sourceAttribution: {
            documentTitle: 'USFDA Guidance for Industry: CMC Postapproval Manufacturing Changes for Specified Biological Products (June 2021)',
            sectionClause: 'Section IV.D (Comparability Protocols — Non-Conformance)',
            regulatoryExcerpt:
              'If the data generated under an approved Comparability Protocol fail to meet any predefined acceptance criterion, the applicant must submit a Prior Approval Supplement (PAS) rather than the reduced CP category.',
            ichReference: '21 CFR 601.12(b) & 601.12(e)',
          },
        },
      },
    },
  },
];
