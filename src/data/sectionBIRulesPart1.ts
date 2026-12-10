import { BiologicRule } from '../types/regulatory';

export const SECTION_BI_RULES_PART_1: BiologicRule[] = [
  {
    id: 'B.I.a.1.a',
    code: 'B.I.a.1.a',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change/addition of starting material or biological reagent manufacturer (with CEP vs. without CEP)',
    description:
      'Addition or replacement of a manufacturer/supplier of a biological starting material, ancillary reagent, growth factor, or chemical intermediate used in Drug Substance manufacturing.',
    keywords: [
      'B.I.a.1.a',
      'starting material',
      'reagent manufacturer',
      'CEP',
      'certificate of suitability',
      'ancillary material',
      'raw material supplier',
      'growth factor',
      'media supplier',
    ],
    cmcImpact: 'Cell Bank & Raw Material',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Verify trace element / amino acid / hydrolysate impurity profile comparability and media performance.',
      'Recombinant Protein': 'Assess host-cell protein (HCP) and glycosylation impact from media/reagent vendor change.',
      Vaccine: 'Confirm adjuvant precursor or antigen substrate reagent viral/TSE safety compliance.',
      'Cell & Gene Therapy': 'Ancillary cytokines/vectors/plasmids require USP <1043> / Ph. Eur. 5.2.12 qualification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the starting material covered by a valid Ph. Eur. CEP (or identical pharmacopeial grade) with no change to TSE/viral safety or CQAs?',
        conditionTooltip:
          'For biological starting materials without a valid CEP or with potential viral/TSE/glycosylation impact, CDSCO requires Prior Approval.',
        if_yes: {
          classification: 'CDSCO Moderate Change (Prior Notification)',
          subCode: 'CDSCO Cat. II (B.I.a.1.a)',
          filingTier: 'Moderate Change — Vendor Addition (CEP / Compendial)',
          severity: 'moderate',
          timeline: '60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.2.3 (Control of Materials)',
            'Copy of valid Certificate of Suitability (CEP) or full CoA comparison (3 lots)',
            'TSE/BSE free declaration and Vendor Qualification Audit Report',
            'Batch analysis / small-scale process verification confirming unchanged CQAs',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.1 / Category II (Starting Materials & Reagents)',
            regulatoryExcerpt:
              'Addition or replacement of a starting material supplier supported by a valid CEP and identical impurity/safety profile may be submitted as a Moderate Change with comparative lot analysis.',
            ichReference: 'ICH Q5A / ICH Q5E Section 2.2',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (Non-CEP Biologic Material)',
          filingTier: 'Major Change — Uncertified / Biological Starting Material',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & complete Module 3.2.S.2.3 rewrite',
            'Full adventitious viral agent / TSE-BSE safety risk assessment',
            'ICH Q5E analytical comparability across 3 DS lots produced with new material',
            'Updated stability commitment on commercial lots',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.1 / Category III (Major Material Change)',
            regulatoryExcerpt:
              'Change in manufacturer of a biological starting material or critical reagent without a CEP or affecting viral/TSE safety or process impurities requires Prior Approval with ICH Q5E comparability.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the starting material / reagent covered by a valid EDQM Certificate of Suitability (CEP) with no change in manufacturing route or TSE/viral risk?',
        conditionTooltip:
          'Under EMA B.I.a.1.a, biological starting materials generally do not hold CEPs and default to Type II unless covered by an EDQM CEP.',
        if_yes: {
          classification: 'EMA Type IA_IN / Type IB (CEP Covered)',
          subCode: 'EMA B.I.a.1.a (CEP)',
          filingTier: 'Type IA_IN (existing CEP update) or Type IB (new CEP manufacturer)',
          severity: 'moderate',
          timeline: '30 calendar days (Type IB)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF & eCTD Module 1.0 Cover Letter',
            'Valid EDQM CEP (including TSE CEP if applicable) in Module 3.2.R',
            'Comparative batch analysis (3 batches) & QP Declaration',
            'Updated eCTD Module 3.2.S.2.3',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.1.a',
            regulatoryExcerpt:
              'Change in the manufacturer of a starting material/reagent/intermediate used in the manufacturing process of the active substance: Type IA_IN/IB when covered by a valid Ph. Eur. Certificate of Suitability (CEP).',
            ichReference: 'Ph. Eur. 5.2.8 / ICH Q11',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.1.f / B.I.a.1.a (Biological — No CEP)',
          filingTier: 'Type II — Biological Starting Material Without CEP',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Quality Overall Summary (QOS)',
            'Detailed Module 3.2.S.2.3 characterization, viral/TSE safety & raw material qualification',
            'ICH Q5E analytical comparability report on Drug Substance batches',
            'Comparative impurity/endotoxin/HCP data & stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.1.a & B.I.a.1.f (Biological Active Substances)',
            regulatoryExcerpt:
              'For biological medicinal products, changes to starting materials or critical reagents not covered by a valid CEP carry significant quality/safety risk and are classified as Type II.',
            ichReference: 'ICH Q5E & EMA Guideline on Biologicals (EMA/CHMP/BWP)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the material a non-critical compendial reagent (no change to specifications, viral safety, or CQA comparability) covered by an approved CP or minimal-risk verification?',
        conditionTooltip:
          'Under 21 CFR 601.12, non-biological compendial buffer salts may be CBE-30/AR, whereas biological starting materials/plasmids/growth factors without CP require PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c)(2) / Material Supplier',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Vendor CoA comparison (3 lots) & compendial qualification in Module 3.2.S.2.3',
            'Risk assessment confirming no impact on viral safety, process performance, or CQAs',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section V.A (Raw Materials / Reagents)',
            regulatoryExcerpt:
              'Replacement of a supplier for well-characterized compendial reagents with identical specifications and minimal potential to alter product quality may be submitted as a CBE-30 supplement.',
            ichReference: 'ICH Q11 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h marked "PAS" & eCTD Module 1.2 Cover Letter',
            'Complete Module 3.2.S.2.3 vendor qualification, adventitious agent & TSE clearance',
            'ICH Q5E comparability study (3 DS lots) demonstrating CQA equivalence',
            'DMF Letter of Authorization (if applicable)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section V.A (Biological Starting Materials)',
            regulatoryExcerpt:
              'Changing the manufacturer of a critical biological starting material or complex media component without an approved Comparability Protocol has substantial potential to affect safety or effectiveness and requires a PAS.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.1.e',
    code: 'B.I.a.1.e',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Addition or replacement of Drug Substance (DS) upstream fermentation/cell culture manufacturing site',
    description:
      'Qualification of a new or replacement manufacturing facility, building, or production suite for Drug Substance upstream cell culture, fermentation, or viral vector production.',
    keywords: [
      'B.I.a.1.e',
      'upstream site',
      'fermentation site',
      'cell culture site',
      'DS manufacturing site',
      'bioreactor facility',
      'drug substance site',
      'tech transfer',
    ],
    cmcImpact: 'Upstream / Downstream Process',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Evaluate glycan profile (galactosylation, afucosylation, sialylation), charge variants, and HCP clearance at the new site.',
      'Recombinant Protein': 'Assess folding, disulfide bridging, and bioactivity comparability across 3 PPQ lots.',
      Vaccine: 'Verify antigen yield, strain stability, and biosafety containment (BSL-2/3) at new facility.',
      'Cell & Gene Therapy': 'Evaluate vector genome/empty-full capsid ratio or cell viability/transduction efficiency across sites.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are concurrent post-approval process changes or Similar Biologics (biosimilar) clinical bridging exemptions being claimed?',
        conditionTooltip:
          'Under CDSCO guidelines, addition or replacement of a DS upstream biological site is ALWAYS a Major Change requiring Prior Approval and potential GMP inspection.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval + Biosimilar Comparability)',
          subCode: 'CDSCO Cat. III (B.I.a.1.e + Concurrent)',
          filingTier: 'Major Change — Consolidated Site & Comparability Review',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval + Joint Inspection)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Manufacturing License (Form 28D/Import)',
            'Full Process Performance Qualification (PPQ) on 3 consecutive commercial-scale batches',
            'Comprehensive ICH Q5E analytical & biological comparability vs. reference/legacy site',
            'Real-time & accelerated stability (minimum 3–6 months) + PK/clinical bridging justification if needed',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products & Guidelines on Similar Biologics (2016)',
            sectionClause: 'Section 5.2.1 (DS Site Addition/Replacement) & Section 3.4',
            regulatoryExcerpt:
              'Addition or replacement of a Drug Substance upstream fermentation/cell culture site with concurrent changes or biosimilar status requires full PPQ, ICH Q5E comparability, and prior CDSCO approval.',
            ichReference: 'ICH Q5E Section 2 & ICH Q11',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (DS Site B.I.a.1.e)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application to CDSCO Biologicals Division',
            'Updated Site Master File (SMF), WHO-GMP / COPP / Form 28D license for new site',
            '3-batch PPQ validation & ICH Q5E analytical comparability report (legacy vs. new site)',
            '3-month accelerated and real-time stability data + ongoing stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.1 / Category III (DS Manufacturing Site)',
            regulatoryExcerpt:
              'Adding or replacing a Drug Substance fermentation/cell culture manufacturing facility for a biological product is classified as a Major Change requiring prior approval from the Licensing Authority.',
            ichReference: 'ICH Q5E & ICH Q5D',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is an EMA Approved Post-Approval Change Management Protocol (PACMP) in place covering DS site tech transfer?',
        conditionTooltip:
          'Under EMA B.I.a.1.e, adding a biological DS site is a Type II variation by default. An approved PACMP can downgrade the implementation step to Type IB.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Step 2)',
          subCode: 'EMA B.I.a.1.e / B.I.e.5.b (PACMP)',
          filingTier: 'Type IB — PACMP Implementation Step',
          severity: 'moderate',
          timeline: '30 calendar days assessment (Do not implement until accepted)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF referencing approved PACMP procedure number',
            'Verification report proving all pre-agreed PACMP acceptance criteria & ICH Q5E comparability met',
            'Valid EU GMP certificate / EudraGMDP entry & QP Declaration for new DS site',
            'Updated eCTD Module 3.2.S.2.1 & 3.2.S.2.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01) & ICH Q12',
            sectionClause: 'Annex Section B.I.e.5.b (Implementation of Approved PACMP)',
            regulatoryExcerpt:
              'Implementation of a DS manufacturing site change foreseen in an approved Post-Approval Change Management Protocol (PACMP) may be submitted as Type IB when all predefined comparability criteria are satisfied.',
            ichReference: 'ICH Q12 Section 4 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.1.e',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & eCTD Module 1.0 Cover Letter',
            'Complete eCTD Module 3.2.S.2.1–3.2.S.2.5 facility, bioreactor, and PPQ validation (3 lots)',
            'ICH Q5E side-by-side analytical & biological comparability study (release, extended characterization, forced degradation)',
            'Valid EU GMP certificate, QP Declaration, and 3–6 month comparative stability data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.1.e (Biological Active Substance Site)',
            regulatoryExcerpt:
              'Addition or replacement of a manufacturing site for part or all of the manufacturing process of a biological/immunological active substance is classified as a Type II variation requiring prior CHMP approval.',
            ichReference: 'ICH Q5E & EMA Guideline on Process Validation for Biotech (EMA/CHMP/BWP/187338/2014)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) explicitly authorizing a CBE-30 filing for DS site transfer?',
        conditionTooltip:
          'Without an approved CP specifying CBE-30, adding/replacing a biological DS upstream manufacturing site is strictly a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period (per approved CP)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h marked "CBE-30 (Comparability Protocol)" & eCTD Module 1.2 Cover Letter',
            'Summary report confirming all pre-approved CP protocol parameters, PPQ, and ICH Q5E criteria passed',
            'Site FEI / Establishment Registration & updated Module 3.2.S.2',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols for Postapproval Changes to the CMC Information in an NDA, ANDA, or BLA',
            sectionClause: '21 CFR 601.12(e) & CP Guidance Section V',
            regulatoryExcerpt:
              'Where an approved Comparability Protocol specifies reduced reporting via CBE-30 upon successful execution of pre-agreed studies, DS site transfer results may be submitted as a CBE-30 supplement.',
            ichReference: 'ICH Q5E & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(2)(i)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval + Potential PAI Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h marked "PAS" & eCTD Module 1.2 Cover Letter',
            'Updated eCTD Module 3.2.S.2.1–3.2.S.2.6 (Facility, Bioreactor, Media, Hold-time, PPQ)',
            'Full ICH Q5E side-by-side comparability study across 3 consecutive PPQ lots',
            'Updated Stability Protocol & comparative real-time/accelerated stability data (Module 3.2.S.7)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2)(i) & Section IV.A (Drug Substance Sites)',
            regulatoryExcerpt:
              'Addition or replacement of a biological Drug Substance upstream fermentation/cell culture site has substantial potential to affect safety, purity, or potency and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & FDA Process Validation Guidance (2011)',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.1.f',
    code: 'B.I.a.1.f',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Addition or replacement of DS downstream purification site',
    description:
      'Qualification of a new or replacement manufacturing facility or purification suite for Drug Substance harvest clarification, chromatography, viral inactivation/filtration, or ultrafiltration/diafiltration (UF/DF).',
    keywords: [
      'B.I.a.1.f',
      'downstream site',
      'purification site',
      'chromatography site',
      'viral clearance site',
      'UF/DF site',
      'DS purification',
    ],
    cmcImpact: 'Upstream / Downstream Process',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Re-verify HCP, leached Protein A, residual DNA, aggregate clearance, and viral clearance (LRV) at new site.',
      'Recombinant Protein': 'Confirm endotoxin, host-cell impurity removal, and UF/DF buffer exchange equivalence.',
      Vaccine: 'Re-validate inactivation kinetics and tangential flow filtration (TFF) yield/purity.',
      'Cell & Gene Therapy': 'Confirm empty/full capsid separation (IEX/UC) and residual plasmid DNA clearance.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are any changes to chromatography resin, viral clearance steps, or formulation buffer introduced alongside the downstream site transfer?',
        conditionTooltip:
          'Both isolated and combined downstream purification site transfers require CDSCO Prior Approval; concurrent process changes broaden viral clearance and comparability requirements.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval + Viral Clearance)',
          subCode: 'CDSCO Cat. III (B.I.a.1.f + Process)',
          filingTier: 'Major Change — Downstream Site & Process Validation',
          severity: 'prior_approval',
          timeline: '120–150 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & updated Module 3.2.S.2',
            'Scale-down viral clearance validation study (ICH Q5A) & resin lifetime study',
            '3-batch PPQ + ICH Q5E comparability (HCP, DNA, leached ligand, potency, glycan)',
            'WHO-GMP / COPP & Site Master File for the new purification facility',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.1 / Category III (Downstream Purification Site)',
            regulatoryExcerpt:
              'Relocation or addition of a Drug Substance downstream purification site coupled with process/resin modifications requires comprehensive viral clearance re-validation, ICH Q5E comparability, and prior CDSCO approval.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (DS Purification B.I.a.1.f)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Module 3.2.S.2.1 / 3.2.S.2.5',
            '3 consecutive commercial-scale PPQ runs confirming impurity & viral filter integrity',
            'ICH Q5E analytical comparability report (legacy vs. new purification site)',
            'GMP certificate & stability commitment for new site DS batches',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.1 / Category III (Downstream Site)',
            regulatoryExcerpt:
              'Addition or replacement of a facility performing downstream purification of a biological Drug Substance is a Major Change requiring Prior Approval before commercial supply.',
            ichReference: 'ICH Q5E Section 2.1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is an EMA Approved Post-Approval Change Management Protocol (PACMP) in place covering downstream purification site qualification?',
        conditionTooltip:
          'Downstream DS purification sites for biologics are Type II variations under EMA B.I.a.1.f unless executed under an approved PACMP.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Implementation)',
          subCode: 'EMA B.I.e.5.b (PACMP)',
          filingTier: 'Type IB — Pre-Approved PACMP Protocol Execution',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF citing approved PACMP & Module 1.0 Cover Letter',
            'PACMP execution report confirming impurity, viral filtration, and ICH Q5E criteria passed',
            'Valid EU GMP certificate & QP Declaration',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.5.b (PACMP)',
            regulatoryExcerpt:
              'Downstream purification site transfer executed strictly in accordance with a CHMP-approved PACMP is submitted as a Type IB variation.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.1.f',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & eCTD Module 3.2.S.2 updated sections',
            'Downstream PPQ validation (3 lots), intermediate hold-times, and viral clearance/filtration verification',
            'ICH Q5E analytical comparability report (HCP, DNA, aggregates, potency, variants)',
            'Valid EU GMP certificate & QP Declaration',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.1.f',
            regulatoryExcerpt:
              'Addition or replacement of a manufacturing site for downstream purification/isolation of a biological active substance is classified as Type II requiring CHMP prior approval.',
            ichReference: 'ICH Q5E & ICH Q5A(R2)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) explicitly permitting CBE-30 for downstream site qualification?',
        conditionTooltip:
          'Without an approved CP, downstream biological purification sites require a Prior Approval Supplement (PAS) under 21 CFR 601.12(b).',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & Module 1.2 Cover Letter',
            'CP execution report demonstrating impurity clearance, PPQ, and ICH Q5E comparability',
            'Site FEI & updated Module 3.2.S.2.1 / 3.2.S.2.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols & 21 CFR 601.12(e)',
            sectionClause: '21 CFR 601.12(e) & CP Guidance Section V',
            regulatoryExcerpt:
              'If a previously approved Comparability Protocol designates CBE-30 reporting upon meeting all predefined acceptance criteria, the downstream site transfer may be filed via CBE-30.',
            ichReference: 'ICH Q5E & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(2)(i)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval + Potential PAI)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Module 3.2.S.2.1–3.2.S.2.5 purification facility, column reuse, viral clearance & PPQ data',
            'ICH Q5E side-by-side comparability study (3 lots) & comparative stability data',
            'Site FEI / cGMP readiness documentation',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2)(i) & Section IV.A',
            regulatoryExcerpt:
              'Addition or replacement of a downstream purification manufacturing site for a biological Drug Substance requires a Prior Approval Supplement (PAS) due to impurity and viral clearance criticality.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.1.k',
    code: 'B.I.a.1.k',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change to storage site of Master Cell Bank (MCB) or Working Cell Bank (WCB)',
    description:
      'Addition, replacement, or transfer of a cryogenic/ultra-low temperature storage facility for Master Cell Bank (MCB) or Working Cell Bank (WCB) ampoules/vials without modifying bank vials or manufacturing process.',
    keywords: [
      'B.I.a.1.k',
      'cell bank storage',
      'MCB storage',
      'WCB storage',
      'cryogenic storage',
      'liquid nitrogen',
      'bank repository',
      'LN2 storage',
    ],
    cmcImpact: 'Cell Bank & Raw Material',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Verify continuous LN2 vapor-phase temperature monitoring and dual-site backup redundancy.',
      'Recombinant Protein': 'Document cold-chain shipping validation (-150°C / LN2 dry shipper) and post-transfer viability check.',
      Vaccine: 'Include viral seed bank / cell substrate biosecurity and BSL containment verification.',
      'Cell & Gene Therapy': 'Validate cryogenic chain-of-identity tracking and LN2 vapor-phase alarm monitoring.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are validated cryogenic cold-chain transport (-150°C), continuous temperature monitoring, and post-transfer cell viability/integrity verified with no new MCB/WCB generation?',
        conditionTooltip:
          'Adding/changing a cell bank storage repository with validated cryogenic transport is typically Moderate; unvalidated conditions escalate to Major.',
        if_yes: {
          classification: 'CDSCO Moderate Change (Prior Notification)',
          subCode: 'CDSCO Cat. II (Cell Bank Storage B.I.a.1.k)',
          filingTier: 'Moderate Change — Qualified Cryogenic Repository',
          severity: 'moderate',
          timeline: '45–60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.2.3 (Cell Bank Storage)',
            'Cryogenic shipping qualification & continuous LN2 monitoring records',
            'Post-transfer cell viability / recovery check on sentinel vial (if moved)',
            'GMP / Quality Agreement with the off-site cell bank repository',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.2 / Category II (MCB/WCB Storage Site)',
            regulatoryExcerpt:
              'Addition or change of storage site for an approved MCB or WCB, supported by validated cryogenic transport and unchanged cell bank quality, is evaluated as a Moderate Change.',
            ichReference: 'ICH Q5D Section 2.3 (Cell Bank Storage & Handling)',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (Cell Bank Integrity Risk)',
          filingTier: 'Major Change — Unvalidated Storage / Temperature Excursion Risk',
          severity: 'prior_approval',
          timeline: '90 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier',
            'Full bank re-testing (viability, sterility, mycoplasma, identity, productivity)',
            'Deviation / temperature excursion root-cause and impact investigation',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.2 / Category III (Cell Bank Deviation/Change)',
            regulatoryExcerpt:
              'Any cell bank storage transfer lacking validated cryogenic monitoring or exhibiting temperature excursions requires full re-qualification and CDSCO Prior Approval.',
            ichReference: 'ICH Q5D Section 2.3 & 2.4',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly to a new/additional MCB or WCB storage site (no change in cell bank generation, testing, or manufacturing process) with validated transport/storage?',
        conditionTooltip:
          'Under EMA Variations Guidelines B.I.a.1.k, adding or changing a storage site for MCB/WCB is Type IA (when conditions are met) or Type IB.',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA B.I.a.1.k',
          filingTier: 'Type IA — Cell Bank Storage Site',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.S.2.3 listing new MCB/WCB storage facility',
            'Confirmation of GMP-compliant cryogenic storage, alarm monitoring & shipping validation',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.1.k',
            regulatoryExcerpt:
              'New storage site of Master Cell Bank and/or Working Cell Banks: Type IA provided storage conditions and transport are fully validated with no impact on cell bank quality.',
            ichReference: 'ICH Q5D Section 2.3',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Prior Notification)',
          subCode: 'EMA B.I.a.1.k (Conditions Not Met)',
          filingTier: 'Type IB — Unforeseen Storage Conditions',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB) & Module 3.2.S.2.3 storage risk assessment',
            'Post-transfer sentinel vial viability and sterility verification',
            'Quality Agreement & site inspection/audit summary',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.1.k (Fallback to Type IB)',
            regulatoryExcerpt:
              'Where standard Type IA conditions for MCB/WCB storage site addition are not met (e.g., modified cryogenic parameters), the variation defaults to Type IB.',
            ichReference: 'ICH Q5D Section 2.3',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the storage site strictly a qualified cryogenic repository with validated transport/monitoring and zero impact on cell bank viability or testing?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(3) / (d), adding a backup cryogenic storage facility for an approved MCB/WCB without manipulation is typically Annual Reportable (or CBE-30 if transport validation is complex).',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d)(2) / Storage Site',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report in next Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.S.2.3 noting cryogenic repository location & dual-site storage',
            'Summary of validated LN2 shipping and continuous temperature monitoring',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(d)(2) & Section IV (Storage-Only Facilities)',
            regulatoryExcerpt:
              'Adding or changing an off-site cryogenic storage repository for an approved MCB or WCB with validated temperature control and no bank manipulation has minimal potential to adversely affect quality.',
            ichReference: 'ICH Q5D Section 2.3',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c)(2)',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & Module 3.2.S.2.3',
            'Cryogenic cold-chain shipping validation & post-transfer cell bank viability data',
            'Site FEI / Quality Agreement verification',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section IV',
            regulatoryExcerpt:
              'When transfer of cell banks involves non-standard cryogenic conditions or sentinel vial re-qualification, a CBE-30 supplement provides appropriate FDA oversight.',
            ichReference: 'ICH Q5D Section 2.3',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.2.a',
    code: 'B.I.a.2.a',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Establishment of a new Master Cell Bank (MCB)',
    description:
      'Generation, full characterization, adventitious agent safety testing, genetic stability assessment, and qualification of a brand-new Master Cell Bank (MCB) to replace a depleted or legacy MCB.',
    keywords: [
      'B.I.a.2.a',
      'MCB',
      'master cell bank',
      'new MCB',
      'cell bank establishment',
      'CHO-K1',
      'genetic stability',
      'adventitious virus',
      'ICH Q5D',
    ],
    cmcImpact: 'Cell Bank & Raw Material',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Requires full genetic stability (copy number, Northern/Southern or sequencing), clonality, and glycan/potency comparability.',
      'Recombinant Protein': 'Verify amino acid sequence integrity (peptide mapping), plasmid retention, and productivity.',
      Vaccine: 'Confirm viral seed/cell substrate tumorigenicity, oncogenicity, and adventitious agent panel per WHO TRS.',
      'Cell & Gene Therapy': 'Full replication-competent virus (RCR/RCL/rcAAV) and vector sequencing characterization mandatory.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the new MCB derived directly from an approved pre-MCB / original clone with complete ICH Q5D testing and no vector/clone re-transfection?',
        conditionTooltip:
          'Both scenarios are Major Changes in CDSCO; re-cloning or re-transfection triggers additional biosimilarity/clinical bridging evaluation.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (B.I.a.2.a — New MCB)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application to CDSCO Biologicals Division',
            'Full ICH Q5D MCB characterization report (identity, purity, sterility, mycoplasma, viral/adventitious agents, genetic stability)',
            'ICH Q5E side-by-side Drug Substance comparability (3 batches from new MCB vs. legacy MCB)',
            'Updated eCTD Module 3.2.S.2.3 & 3-month comparative stability data',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.2 / Category III (Master Cell Bank Establishment)',
            regulatoryExcerpt:
              'Establishment of a new Master Cell Bank (MCB) has high potential to affect product safety, identity, and efficacy and requires full ICH Q5D characterization, ICH Q5E comparability, and prior CDSCO approval.',
            ichReference: 'ICH Q5D, ICH Q5A(R2) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval + Preclinical/Clinical Bridging)',
          subCode: 'CDSCO Cat. III (New Expression Clone / MCB)',
          filingTier: 'Major Change — New Clone / Clinical Bridging Assessment',
          severity: 'prior_approval',
          timeline: '150–180 calendar days (SEC Review + Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier + New Clone Justification',
            'Complete ICH Q5D cell substrate characterization & viral clearance re-validation',
            'Extended ICH Q5E physicochemical, functional & PK/immunogenicity comparability',
            'Subject Expert Committee (SEC) clinical bridging assessment / waiver justification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products & Similar Biologics Guidelines',
            sectionClause: 'Section 5.2.2 & Guidelines on Similar Biologics Section 6',
            regulatoryExcerpt:
              'Generation of a new MCB from a newly transfected or re-selected cell clone requires comprehensive characterization and may trigger non-clinical or clinical bridging studies.',
            ichReference: 'ICH Q5D, ICH Q5E & ICH S6(R1)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the new MCB established using an approved cell substrate/clone under an approved PACMP?',
        conditionTooltip:
          'Establishment of a new MCB is ALWAYS a Type II variation under EMA B.I.a.2.a (even when derived from an existing clone, full CHMP assessment is required).',
        if_yes: {
          classification: 'EMA Type II (Prior Approval Required — PACMP Supported)',
          subCode: 'EMA B.I.a.2.a',
          filingTier: 'Type II — Major Quality Variation (Prior Approval)',
          severity: 'prior_approval',
          timeline: '60 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Module 1.0 Cover Letter',
            'Complete eCTD Module 3.2.S.2.3 MCB characterization & adventitious agent testing (ICH Q5A/Q5D)',
            'ICH Q5E analytical & biological comparability across WCB/DS batches',
            'Limit of in vitro cell age (EOPC) verification & comparative stability',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2.a (Biological Active Substances)',
            regulatoryExcerpt:
              'Changes in the manufacturing process of a biological active substance, including establishment of a new Master Cell Bank (MCB), require Type II prior approval due to genetic stability and viral safety criticality.',
            ichReference: 'ICH Q5D & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.2.a',
          filingTier: 'Type II — Major Quality Variation (Prior Approval)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary (QOS)',
            'Full ICH Q5D MCB generation, cloning history, and viral safety dossier (Module 3.2.S.2.3 & 3.2.A.2)',
            'Comprehensive ICH Q5E comparability protocol and results (3 DS lots)',
            'End-of-Production Cells (EOPC) characterization & updated stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2.a & EMA/CHMP/BWP/534898/2008',
            regulatoryExcerpt:
              'Establishment of a new Master Cell Bank (MCB) for a biological medicinal product is a Type II variation requiring full CHMP scientific evaluation of cell bank characterization and ICH Q5E comparability.',
            ichReference: 'ICH Q5D, ICH Q5A(R2), ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) explicitly downgrading new MCB qualification?',
        conditionTooltip:
          'Even with a CP, FDA almost always requires a Prior Approval Supplement (PAS) for a new MCB under 21 CFR 601.12(b), though a CP streamlines review expectations.',
        if_yes: {
          classification: 'USFDA PAS (Streamlined via Approved CP) / CBE-30 if Specified',
          subCode: '21 CFR 601.12(b)/(e) — New MCB',
          filingTier: 'Prior Approval Supplement (PAS — CP Guided)',
          severity: 'prior_approval',
          timeline: '120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) citing Approved Comparability Protocol',
            'Full ICH Q5D MCB characterization, adventitious virus, mycoplasma, and genetic stability report',
            'ICH Q5E DS comparability data per CP criteria (Module 3.2.S.2.3 & 3.2.S.2.6)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2) & Section V.B (Cell Banks)',
            regulatoryExcerpt:
              'Establishment of a new Master Cell Bank (MCB) generally requires a Prior Approval Supplement (PAS); an approved Comparability Protocol defines the specific testing and comparability expectations.',
            ichReference: 'ICH Q5D & ICH Q5E',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(2)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h marked "PAS" & eCTD Module 1.2 Cover Letter',
            'Complete Module 3.2.S.2.3 (MCB lineage, clonality, karyology/sequencing, viral/mycoplasma/sterility)',
            'EOPC genetic stability verification & ICH Q5E analytical/potency comparability across 3 DS lots',
            'Comparative stability commitment (Module 3.2.S.7)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2) & FDA Points to Consider in Cell Line Characterization',
            regulatoryExcerpt:
              'Establishing a new Master Cell Bank (MCB) has substantial potential to adversely affect safety, purity, and potency and must be submitted as a Prior Approval Supplement (PAS) with full ICH Q5D and Q5E data.',
            ichReference: 'ICH Q5D & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.2.b',
    code: 'B.I.a.2.b',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Establishment/renewal of a new Working Cell Bank (WCB) from an approved MCB (per approved protocol vs. new protocol)',
    description:
      'Generation and qualification of a new Working Cell Bank (WCB) derived from the currently approved Master Cell Bank (MCB) either strictly following the approved WCB qualification protocol or using a modified protocol.',
    keywords: [
      'B.I.a.2.b',
      'WCB',
      'working cell bank',
      'WCB renewal',
      'new WCB',
      'approved MCB',
      'qualification protocol',
      'cell bank',
    ],
    cmcImpact: 'Cell Bank & Raw Material',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Confirm passage number stays within validated LIVCA/EOPC limit and check titer/glycan equivalence.',
      'Recombinant Protein': 'Verify sterility, mycoplasma, cell viability, and DS release batch equivalence.',
      Vaccine: 'Confirm viral seed passage consistency and adventitious agent testing per approved protocol.',
      'Cell & Gene Therapy': 'Verify helper/packaging cell WCB transduction efficiency and RCR/RCL absence.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the new WCB prepared from the approved MCB strictly according to the previously approved WCB qualification protocol and passing all acceptance criteria?',
        conditionTooltip:
          'If prepared per an already-approved WCB qualification protocol, CDSCO treats WCB renewal as a Minor/Moderate notification; a new protocol requires Prior Approval.',
        if_yes: {
          classification: 'CDSCO Minor / Moderate Notification (Approved Protocol)',
          subCode: 'CDSCO Cat. I/II (WCB Renewal B.I.a.2.b)',
          filingTier: 'Minor / Moderate — Pre-Approved Protocol Execution',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement upon protocol verification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form CT-21 Notification referencing approved WCB Qualification Protocol',
            'WCB CoA & summary test results (viability, sterility, mycoplasma, identity, productivity)',
            'Batch release comparison on 1–3 DS batches produced from new WCB',
            'Updated Module 3.2.S.2.3',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.2 / Category I–II (WCB Renewal per Approved Protocol)',
            regulatoryExcerpt:
              'Preparation of a new Working Cell Bank (WCB) from an approved MCB strictly following the approved qualification protocol and meeting all acceptance criteria may be notified without prior approval.',
            ichReference: 'ICH Q5D Section 2.2 & ICH Q12',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (New WCB Protocol)',
          filingTier: 'Major Change — Modified WCB Qualification Protocol',
          severity: 'prior_approval',
          timeline: '90 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & justification for revised WCB protocol',
            'Full ICH Q5D WCB characterization & viral/mycoplasma testing',
            'ICH Q5E analytical comparability across 3 DS batches from new WCB',
            'Updated EOPC verification if passage limit changed',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.2 / Category III (New WCB Protocol)',
            regulatoryExcerpt:
              'Establishment of a new WCB using a modified qualification protocol, new media, or altered passage limits requires full comparability and CDSCO Prior Approval.',
            ichReference: 'ICH Q5D & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the new WCB generated from the approved MCB using an already-approved qualification protocol in the dossier (with all acceptance criteria met)?',
        conditionTooltip:
          'Under EMA Variations Guidelines B.I.a.2.a / B.I.e.5, WCB qualification per an approved protocol is Type IA_IN / Type IB; without an approved protocol it is Type II.',
        if_yes: {
          classification: 'EMA Type IA_IN / Type IB (Approved WCB Protocol)',
          subCode: 'EMA B.I.a.2.b (Protocol Approved)',
          filingTier: 'Type IA_IN / Type IB — Pre-Approved Protocol',
          severity: 'moderate',
          timeline: 'Immediate (Type IA_IN) or 30 calendar days (Type IB)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'WCB qualification summary proving all pre-approved acceptance criteria passed',
            'Comparative DS batch release data (Module 3.2.S.2.3 & 3.2.S.4.4)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2 & B.I.e.5',
            regulatoryExcerpt:
              'Qualification of a new Working Cell Bank (WCB) derived from the approved MCB strictly in accordance with a previously approved WCB qualification protocol qualifies as Type IA_IN / Type IB.',
            ichReference: 'ICH Q5D Section 2.2',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.2.b (No Approved Protocol)',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary',
            'Full WCB characterization report (viability, adventitious agents, genetic stability, passage level)',
            'ICH Q5E analytical comparability report on Drug Substance batches',
            'Updated Module 3.2.S.2.3',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2.a / B.I.a.2.b',
            regulatoryExcerpt:
              'Generation of a new WCB where no approved qualification protocol exists in the dossier or where protocol deviations occur requires Type II prior approval.',
            ichReference: 'ICH Q5D & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the new WCB generated from the approved MCB per an FDA-approved WCB qualification protocol (21 CFR 601.12(e) / BLA Section 3.2.S.2.3)?',
        conditionTooltip:
          'Per FDA CMC Changes Guidance, qualifying a new WCB under an approved protocol is CBE-0 or Annual Reportable; without an approved protocol it is CBE-30 or PAS.',
        if_yes: {
          classification: 'USFDA CBE-0 / Annual Report (Per Approved Protocol)',
          subCode: '21 CFR 601.12(d) / (e) — WCB',
          filingTier: 'Minor / CBE-0 — Approved WCB Qualification Protocol',
          severity: 'minor',
          timeline: 'Notify & Implement (CBE-0 upon distribution or Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter referencing approved WCB protocol',
            'WCB testing CoA & summary report confirming all protocol criteria met',
            'Updated eCTD Module 3.2.S.2.3 & comparative DS release lot results',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(d) & Section V.B (Working Cell Bank Qualification)',
            regulatoryExcerpt:
              'Establishment of a new Working Cell Bank from an approved MCB following an approved qualification protocol and meeting all predefined specifications may be reported via CBE-0 or Annual Report as specified in the BLA.',
            ichReference: 'ICH Q5D Section 2.2',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (No Approved Protocol)',
          subCode: '21 CFR 601.12(c) / (b) — WCB',
          filingTier: 'Moderate (CBE-30) or PAS if New Protocol / Testing Changes',
          severity: 'moderate',
          timeline: '30 calendar days (CBE-30) or 120–180 days (PAS)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30 or PAS) & Module 1.2 Cover Letter',
            'Full WCB characterization, adventitious agent testing & qualification report',
            'ICH Q5E analytical comparability data across DS batches from new WCB',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section V.B',
            regulatoryExcerpt:
              'Qualification of a new WCB using a modified or previously unapproved protocol requires CBE-30 (if minimal changes to approved cell bank criteria) or PAS (if significant process/testing changes occur).',
            ichReference: 'ICH Q5D & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.2.c',
    code: 'B.I.a.2.c',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Extension of End-of-Production Cells (EOPC) / limit of in vitro cell age',
    description:
      'Extension of the maximum validated number of cell population doublings or passages (Limit of In Vitro Cell Age / LIVCA) from MCB/WCB through End-of-Production Cells (EOPC) during upstream cell culture.',
    keywords: [
      'B.I.a.2.c',
      'EOPC',
      'end of production cells',
      'LIVCA',
      'in vitro cell age',
      'cell age extension',
      'passage limit',
      'population doublings',
      'genetic stability',
    ],
    cmcImpact: 'Cell Bank & Raw Material',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Demonstrate intact antibody sequence, copy number, retrovirus-like particle levels, and glycan stability at extended cell age.',
      'Recombinant Protein': 'Verify transcript fidelity, absence of point mutations/variants, and consistent productivity.',
      Vaccine: 'Confirm viral vector/substrate stability and absence of adventitious agents at extended passage.',
      'Cell & Gene Therapy': 'Validate helper/packaging cell line stability and RCR/RCL absence beyond commercial harvest.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the extended cell age supported by complete ICH Q5D genetic stability, viral safety testing at/beyond the new LIVCA, and ICH Q5E DS comparability?',
        conditionTooltip:
          'Extending LIVCA / EOPC always requires Prior Approval from CDSCO; incomplete genetic stability or viral testing will trigger rejection.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (B.I.a.2.c — LIVCA Extension)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Module 3.2.S.2.3 / 3.2.S.2.2',
            'Full EOPC characterization at/beyond proposed LIVCA (mRNA/DNA sequencing, copy number, viral/mycoplasma testing)',
            'ICH Q5E analytical comparability of DS manufactured at extended cell age vs. approved age',
            'Updated process validation / PPQ data at upper limit of cell age',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.2 / Category III (Limit of In Vitro Cell Age)',
            regulatoryExcerpt:
              'Extension of the approved limit of in vitro cell age (LIVCA / EOPC) requires full genetic stability, adventitious agent testing, and CQA comparability under Prior Approval.',
            ichReference: 'ICH Q5B, ICH Q5D Section 2.4 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Data Deficient — Hold / Prior Approval)',
          subCode: 'CDSCO Cat. III (Insufficient EOPC Data)',
          filingTier: 'Major Change — Additional ICH Q5B/Q5D Studies Required',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Completion of ICH Q5B genetic stability (expression construct characterization) at extended passage',
            'Adventitious virus & retrovirus testing on EOPC at or beyond new limit',
            '3-batch DS comparability and stability verification at extended cell age',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.2 & ICH Q5B Adoption',
            regulatoryExcerpt:
              'Extending cell age without demonstrated genetic construct stability and viral safety at the extended EOPC limit is unacceptable for commercial biological manufacture.',
            ichReference: 'ICH Q5B & ICH Q5D',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the LIVCA / EOPC extension covered by an approved PACMP with predefined ICH Q5B/Q5D genetic stability acceptance criteria?',
        conditionTooltip:
          'Under EMA B.I.a.2.c / B.I.a.2.a, extending the limit of in vitro cell age for biologicals is Type II unless covered by an approved PACMP.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Step 2)',
          subCode: 'EMA B.I.e.5.b (PACMP — LIVCA)',
          filingTier: 'Type IB — Approved PACMP Implementation',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF citing approved PACMP',
            'EOPC genetic stability, viral safety & ICH Q5E comparability report confirming PACMP criteria met',
            'Updated Module 3.2.S.2.3 & 3.2.S.2.2',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.5.b (PACMP)',
            regulatoryExcerpt:
              'Extension of in vitro cell age executed under a previously approved PACMP meeting all genetic stability and comparability criteria may be submitted as Type IB.',
            ichReference: 'ICH Q5B, ICH Q5D & ICH Q12',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.2.c / B.I.a.2.a',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Module 1.0 Cover Letter',
            'Complete EOPC testing at/beyond proposed LIVCA (ICH Q5B genetic stability + ICH Q5A viral safety)',
            'ICH Q5E DS comparability at extended cell age (glycans, potency, charge variants, HCP)',
            'Updated Module 3.2.S.2.3 & Quality Overall Summary (QOS)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2.a (Biological Manufacturing Process)',
            regulatoryExcerpt:
              'Extension of the limit of in vitro cell age for a biological active substance requires Type II prior approval with full EOPC genetic stability and comparability evidence.',
            ichReference: 'ICH Q5B, ICH Q5D & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) for extending LIVCA / EOPC?',
        conditionTooltip:
          'Extending EOPC / in vitro cell age requires a PAS under 21 CFR 601.12(b) unless pre-authorized via an approved CP for CBE-30.',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / LIVCA CP',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & Module 1.2 Cover Letter',
            'EOPC genetic stability & viral testing report per approved CP',
            'ICH Q5E comparability data & updated Module 3.2.S.2.3',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols & 21 CFR 601.12(e)',
            sectionClause: '21 CFR 601.12(e) & CP Guidance Section V',
            regulatoryExcerpt:
              'Extension of cell age executed under an approved Comparability Protocol that specifies CBE-30 reporting may be submitted as a CBE-30 upon meeting all predefined acceptance criteria.',
            ichReference: 'ICH Q5B & ICH Q5D',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(2)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Full EOPC characterization (ICH Q5B genetic construct stability, viral/mycoplasma safety) at extended age',
            'ICH Q5E DS comparability at extended cell age vs. approved limit',
            'Updated Module 3.2.S.2.2, 3.2.S.2.3, and 3.2.S.2.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2) & Section V.B (Cell Age Limits)',
            regulatoryExcerpt:
              'Extending the limit of in vitro cell age beyond the currently approved boundary introduces potential genetic drift or adventitious agent risk and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5B, ICH Q5D & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.2.d',
    code: 'B.I.a.2.d',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change in biological raw material source/supplier affecting viral safety or TSE/BSE risk (e.g., serum, peptone, trypsin)',
    description:
      'Change in biological origin, species, geographic sourcing, or supplier of animal-derived or biological raw materials (such as bovine serum, porcine trypsin, peptones, hydrolysates, or albumin) affecting TSE/BSE or viral safety.',
    keywords: [
      'B.I.a.2.d',
      'viral safety',
      'TSE',
      'BSE',
      'animal derived',
      'serum',
      'peptone',
      'trypsin',
      'porcine',
      'bovine',
      'chemically defined',
      'animal-component-free',
    ],
    cmcImpact: 'Cell Bank & Raw Material',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Transitioning to chemically defined / animal-component-free (ACF) media still requires ICH Q5E glycan & charge comparability.',
      'Recombinant Protein': 'Verify trypsin/peptone viral inactivation & residual protease clearance.',
      Vaccine: 'Critical viral safety review for bovine serum / avian substrate geographic sourcing and EDQM TSE CEP.',
      'Cell & Gene Therapy': 'Verify human AB serum / platelet lysate / recombinant trypsin viral testing per USP <1043> / Ph. Eur. 5.2.12.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change a transition TO an animal-component-free (ACF) / chemically defined material OR supported by a valid EDQM TSE Certificate of Suitability with identical DS CQAs?',
        conditionTooltip:
          'Switching to an animal-derived material without TSE CEP or altering viral safety profile always requires CDSCO Prior Approval and viral safety re-evaluation.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval — Comparability Focused)',
          subCode: 'CDSCO Cat. III (ACF / TSE-Certified Transition)',
          filingTier: 'Major Change — Prior Approval Required (ICH Q5E)',
          severity: 'prior_approval',
          timeline: '90 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Module 3.2.S.2.3',
            'TSE/BSE free declaration / valid EDQM TSE CEP or Animal-Component-Free (ACF) certification',
            'ICH Q5E analytical comparability across 3 DS batches (glycans, HCP, potency, impurities)',
            'Comparative stability data (3 months accelerated/real-time)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 / Category III (Biological Raw Materials & Viral/TSE Safety)',
            regulatoryExcerpt:
              'Replacing a biological raw material—even toward an animal-component-free alternative—affects upstream cell culture kinetics and product glycosylation, requiring ICH Q5E comparability and CDSCO Prior Approval.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval + Full Viral/TSE Re-Validation)',
          subCode: 'CDSCO Cat. III (High Viral/TSE Risk)',
          filingTier: 'Major Change — Full Adventitious Agent & TSE Clearance',
          severity: 'prior_approval',
          timeline: '120–150 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change dossier & complete Module 3.2.A.2 (Adventitious Agents Safety)',
            'Full viral testing of donor herd/source, inactivation validation, and country-of-origin TSE risk assessment',
            'Scale-down viral clearance validation & 3-batch ICH Q5E comparability',
            'Updated raw material specifications and vendor audit report',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 & Module 3.2.A.2 Requirements',
            regulatoryExcerpt:
              'Introduction or source change of an animal-derived raw material lacking TSE certification requires comprehensive viral safety testing, country-of-origin risk assessment, and Prior Approval.',
            ichReference: 'ICH Q5A(R2) & WHO TSE Guidelines',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change solely a switch of an existing TSE-risk material to a valid new/updated EDQM TSE CEP with zero change in manufacturing process or biological safety?',
        conditionTooltip:
          'In EMA, changing animal-derived raw material source affecting viral safety or media composition is Type II (B.I.a.2.a / B.I.a.1.f) unless strictly a minor TSE CEP admin update (B.I.a.1.a).',
        if_yes: {
          classification: 'EMA Type IB (Valid TSE CEP Update Only)',
          subCode: 'EMA B.I.a.1.a (TSE CEP)',
          filingTier: 'Type IB — TSE Certificate Update',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Valid EDQM TSE Certificate of Suitability (Module 3.2.R)',
            'Confirmation of identical raw material specifications and zero impact on DS CQAs',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.1.a & Note for Guidance EMEA/410/01 Rev.3',
            regulatoryExcerpt:
              'Addition or replacement of a supplier for a TSE-relevant material fully covered by a valid EDQM TSE CEP with identical quality/viral safety is classified as Type IA_IN/IB.',
            ichReference: 'EMEA/410/01 Rev.3 (TSE Note for Guidance)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.2.a / B.I.a.1.f (Viral/TSE Risk)',
          filingTier: 'Type II — Major Quality & Viral Safety Variation',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary',
            'Updated Module 3.2.S.2.3 & Module 3.2.A.2 (Adventitious Agents & TSE Evaluation)',
            'Viral safety risk assessment (ICH Q5A) & inactivation/clearance data',
            'ICH Q5E analytical comparability report across 3 DS batches',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2.a & B.I.a.1.f',
            regulatoryExcerpt:
              'Changes in biological or animal-derived raw material source/supplier affecting viral safety, TSE/BSE risk, or media formulation require Type II prior CHMP approval.',
            ichReference: 'ICH Q5A(R2), ICH Q5E & Ph. Eur. 5.2.8',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) covering this raw material / viral safety change?',
        conditionTooltip:
          'Changes affecting viral safety, TSE/BSE sourcing, or animal-derived media components require a PAS under 21 CFR 601.12(b) unless guided by an approved CP.',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing Approved Comparability Protocol',
            'Viral/TSE safety certification & lot-to-lot CoA comparison',
            'ICH Q5E comparability data confirming all CP criteria satisfied',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols & 21 CFR 601.12(e)',
            sectionClause: '21 CFR 601.12(e) & Section V',
            regulatoryExcerpt:
              'Raw material supplier transitions executed under an approved Comparability Protocol specifying CBE-30 reporting may proceed as CBE-30 when all safety and CQA comparability gates pass.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.S.2.3 & Module 3.2.A.2 (BSE/TSE sourcing, viral testing & clearance)',
            'ICH Q5E analytical comparability across 3 DS batches',
            'Vendor DMF Letter of Authorization & 3-month comparative stability data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section V.A (Animal-Derived Materials)',
            regulatoryExcerpt:
              'Changing the source or supplier of biological/animal-derived raw materials affecting viral safety or TSE/BSE risk has substantial potential to affect safety and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5A(R2), ICH Q5E & 9 CFR 113',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.2.e',
    code: 'B.I.a.2.e',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change in DS upstream bioreactor scale-up or perfusion/fed-batch process parameters',
    description:
      'Modification of Drug Substance upstream bioreactor operating scale, mode (e.g., fed-batch to perfusion or single-use bioreactor transition), or proven acceptable ranges (PAR) for pH, DO, temperature, or feed strategy.',
    keywords: [
      'B.I.a.2.e',
      'bioreactor',
      'scale-up',
      'upstream process',
      'perfusion',
      'fed-batch',
      'single-use bioreactor',
      'SUB',
      'operating parameters',
      'PAR',
      'cell culture process',
    ],
    cmcImpact: 'Upstream / Downstream Process',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Closely evaluate glycosylation (afucosylation, mannose-5, galactosylation), charge heterogeneity, and sialylation.',
      'Recombinant Protein': 'Assess shear stress, disulfide scrambling, and host-cell protease clipping.',
      Vaccine: 'Verify MOI, harvest window, and viral antigen structural integrity at new bioreactor scale.',
      'Cell & Gene Therapy': 'Evaluate closed-system expansion kinetics, phenotype (CD4/CD8, memory markers), or vector titer/empty-full ratio.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are all process parameter adjustments strictly within the approved Design Space / Proven Acceptable Ranges (PAR) with zero impact on CQAs?',
        conditionTooltip:
          'Moving outside approved Design Space/PAR or changing bioreactor scale/mode (e.g., stainless steel to single-use or fed-batch to perfusion) requires CDSCO Prior Approval.',
        if_yes: {
          classification: 'CDSCO Moderate Change (Within Approved Design Space)',
          subCode: 'CDSCO Cat. II (Design Space / PAR)',
          filingTier: 'Moderate Change — Pre-Validated Parameter Range',
          severity: 'moderate',
          timeline: '45–60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.S.2.2 / 3.2.S.2.6',
            'Justification referencing approved Design Space / PAR validation in BLA/MA',
            'Batch release data confirming all CQAs remain within approved specifications',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 / Category II (Upstream Process Parameters)',
            regulatoryExcerpt:
              'Minor adjustments to upstream operating parameters within previously validated Proven Acceptable Ranges (PAR) or an approved Design Space are reviewed as Moderate Changes.',
            ichReference: 'ICH Q8(R2), ICH Q11 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (B.I.a.2.e — Bioreactor Scale/Mode)',
          filingTier: 'Major Change — Upstream Bioreactor Process Change',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application to CDSCO Biologicals Division',
            '3-batch PPQ validation at new bioreactor scale/mode (Module 3.2.S.2.5)',
            'Full ICH Q5E analytical & biological comparability (glycans, charge variants, potency, HCP, aggregates)',
            'Leachables & extractables assessment (if switching to Single-Use Bioreactors) + 3-month stability',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 / Category III (Major Upstream Change)',
            regulatoryExcerpt:
              'Changes in upstream bioreactor scale, culture mode (fed-batch/perfusion), or operating parameters outside approved ranges have high potential to alter post-translational modifications and require CDSCO Prior Approval.',
            ichReference: 'ICH Q5E & ICH Q11',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the upstream parameter/scale modification strictly within an EMA-approved Design Space or covered by an approved PACMP?',
        conditionTooltip:
          'Under EMA B.I.a.2.e / B.I.a.2.a, upstream bioreactor scale-up or process parameter changes for biologicals are Type II unless pre-authorized in a Design Space or PACMP.',
        if_yes: {
          classification: 'EMA Type IA_IN / Type IB (Approved Design Space / PACMP)',
          subCode: 'EMA B.I.e.2 / B.I.e.5.b',
          filingTier: 'Type IB — Design Space / PACMP Execution',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF referencing approved Design Space / PACMP',
            'Verification report confirming all CQA & ICH Q5E comparability metrics passed',
            'Updated Module 3.2.S.2.2 & 3.2.S.2.6',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.2 & B.I.e.5.b',
            regulatoryExcerpt:
              'Movements within an approved Design Space or upstream changes executed under an approved PACMP qualify for Type IB assessment (or no filing if strictly within Design Space boundaries).',
            ichReference: 'ICH Q8(R2), ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.2.e / B.I.a.2.a',
          filingTier: 'Type II — Major Quality Variation',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary (QOS)',
            'Updated Module 3.2.S.2.2 (process description) & 3.2.S.2.5 (3-lot PPQ validation)',
            'ICH Q5E side-by-side comparability study (extended characterization, glycosylation, potency, impurities)',
            'Single-use extractables/leachables assessment (if applicable) & comparative stability data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2.a / B.I.a.2.e (Biological Active Substances)',
            regulatoryExcerpt:
              'Substantial changes in upstream fermentation/cell culture parameters, bioreactor type, or scale-up outside approved ranges for a biological active substance require Type II prior CHMP approval.',
            ichReference: 'ICH Q5E & EMA Guideline on Process Validation (EMA/CHMP/BWP/187338/2014)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) specifying CBE-30 for this upstream scale-up or bioreactor change?',
        conditionTooltip:
          'Under 21 CFR 601.12(b), upstream bioreactor scale-up or mode changes require a PAS unless explicitly covered by an approved CP.',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / Upstream CP',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing Approved Comparability Protocol',
            'PPQ summary & ICH Q5E comparability data demonstrating all CP criteria met',
            'Updated Module 3.2.S.2.2 & 3.2.S.2.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols & 21 CFR 601.12(e)',
            sectionClause: '21 CFR 601.12(e) & CP Guidance Section V',
            regulatoryExcerpt:
              'Upstream bioreactor scale-up or parameter changes executed under an approved Comparability Protocol with CBE-30 designation may be filed as a CBE-30 supplement.',
            ichReference: 'ICH Q5E & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.S.2.2, 3.2.S.2.5 (3-lot PPQ), and 3.2.S.2.6 (Manufacturing Process Development)',
            'Full ICH Q5E analytical & biological comparability study (glycans, charge, potency, HCP, aggregates)',
            'Extractables/leachables (if SUB) & 3–6 month comparative stability data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section V.C (Manufacturing Process Changes)',
            regulatoryExcerpt:
              'Changes in upstream bioreactor scale, culture mode, or critical process parameters have substantial potential to alter product quality attributes and require a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & FDA Process Validation Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.I.a.2.f',
    code: 'B.I.a.2.f',
    section: 'B.I',
    sectionTitle: 'Drug Substance (DS) & Cell Banks',
    title: 'Change in DS downstream chromatography resin, viral filtration membrane, or viral inactivation step',
    description:
      'Replacement or modification of downstream purification unit operations including Protein A / ion-exchange / HIC chromatography resins, nanofiltration viral removal membranes, or low-pH/solvent-detergent viral inactivation parameters.',
    keywords: [
      'B.I.a.2.f',
      'chromatography resin',
      'Protein A',
      'viral filtration',
      'nanofiltration',
      'viral inactivation',
      'viral clearance',
      'resin replacement',
      'downstream purification',
      'membrane',
    ],
    cmcImpact: 'Upstream / Downstream Process',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Mandatory Protein A leaching, HCP/DNA clearance, and scale-down viral clearance (LRV) spiking studies.',
      'Recombinant Protein': 'Verify resin binding capacity, elution pH/conductivity, and aggregate/fragment removal.',
      Vaccine: 'Confirm viral/bacterial inactivation kinetics and antigen epitope preservation.',
      'Cell & Gene Therapy': 'Critical verification of affinity/IEX resin recovery, empty/full capsid ratio, and residual benzonase/DNA.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly a minor resin/filter replacement from the same chemical class with unchanged viral clearance (no change to viral inactivation/filtration step)?',
        conditionTooltip:
          'Any modification to viral filtration membranes, viral inactivation parameters, or Protein A resin chemistry requires full viral clearance validation and CDSCO Prior Approval.',
        if_yes: {
          classification: 'CDSCO Major Change (Prior Approval — Comparability)',
          subCode: 'CDSCO Cat. III (Downstream Resin Update)',
          filingTier: 'Major Change — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Module 3.2.S.2.2 / 3.2.S.2.5',
            'Resin lifetime / sanitization qualification & extractables/leachables evaluation',
            'ICH Q5E analytical comparability (HCP, residual DNA, leached ligand, aggregates, potency)',
            'Scale-down impurity clearance verification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 / Category III (Downstream Chromatography Changes)',
            regulatoryExcerpt:
              'Replacement of downstream chromatography resins requires impurity clearance verification, ICH Q5E comparability, and CDSCO Prior Approval.',
            ichReference: 'ICH Q5E & ICH Q11',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval + Viral Clearance Re-Validation)',
          subCode: 'CDSCO Cat. III (B.I.a.2.f — Viral Clearance)',
          filingTier: 'Major Change — Full Viral Clearance & Comparability',
          severity: 'prior_approval',
          timeline: '120–150 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application & updated Module 3.2.A.2 (Viral Safety)',
            'Scale-down viral clearance spiking studies (ICH Q5A) demonstrating >=4–6 log10 LRV',
            '3-batch commercial PPQ + ICH Q5E side-by-side comparability study',
            'Filter integrity test (bubble point/diffusion) & membrane compatibility data',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2.3 & Module 3.2.A.2 (Viral Inactivation/Removal)',
            regulatoryExcerpt:
              'Any change to a viral filtration membrane, viral inactivation step, or affinity resin impacting viral clearance carries critical safety risk and requires full ICH Q5A spiking re-validation and Prior Approval.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly limited to a minor filter/resin vendor equivalence covered by an approved PACMP (with NO impact on viral clearance)?',
        conditionTooltip:
          'Under EMA B.I.a.2.a / B.I.a.2.f, changes to downstream chromatography resins or viral clearance steps in biologicals are Type II unless pre-agreed in an approved PACMP.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Step 2)',
          subCode: 'EMA B.I.e.5.b (PACMP — Downstream)',
          filingTier: 'Type IB — PACMP Implementation',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF citing approved PACMP procedure number',
            'Resin/filter qualification & ICH Q5E comparability report confirming PACMP criteria passed',
            'Updated Module 3.2.S.2.2 & 3.2.S.2.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.e.5.b (PACMP)',
            regulatoryExcerpt:
              'Downstream chromatography or filtration updates executed strictly under a CHMP-approved PACMP may be filed as Type IB when predefined comparability and clearance criteria are met.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.I.a.2.a / B.I.a.2.f',
          filingTier: 'Type II — Major Quality & Viral Safety Variation',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type II) & Quality Overall Summary (QOS)',
            'Scale-down viral clearance validation studies (ICH Q5A) in Module 3.2.A.2',
            'Resin reuse/lifetime study, PPQ validation (3 lots), and leachables assessment',
            'ICH Q5E analytical & biological comparability study (HCP, DNA, aggregates, potency)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.I.a.2.a & EMA/CHMP/BWP/398498/2005',
            regulatoryExcerpt:
              'Changes in downstream chromatography resins, viral filtration membranes, or viral inactivation conditions for biological products are classified as Type II variations requiring prior CHMP approval.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is there an FDA-Approved Comparability Protocol (CP) under 21 CFR 601.12(e) for this resin/viral filter change with all viral LRV criteria met?',
        conditionTooltip:
          'Without an approved CP, changing chromatography resins, viral filters, or viral inactivation steps requires a Prior Approval Supplement (PAS) under 21 CFR 601.12(b).',
        if_yes: {
          classification: 'USFDA CBE-30 (Per Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / Downstream CP',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing Approved Comparability Protocol',
            'Scale-down viral clearance & impurity removal verification per CP',
            'ICH Q5E comparability data & updated Module 3.2.S.2',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Comparability Protocols & 21 CFR 601.12(e)',
            sectionClause: '21 CFR 601.12(e) & CP Guidance Section V',
            regulatoryExcerpt:
              'Downstream resin or viral filter changes executed under an approved Comparability Protocol designating CBE-30 may be submitted as CBE-30 once viral clearance and CQA criteria pass.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(1)',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.A.2 viral clearance validation (scale-down spiking studies)',
            'Updated Module 3.2.S.2.5 PPQ (3 lots), resin cycling/sanitization, and extractables/leachables',
            'ICH Q5E side-by-side comparability study (HCP, DNA, leached Protein A, charge/glycan variants)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(1) & Section V.C (Purification & Viral Clearance)',
            regulatoryExcerpt:
              'Changes to chromatography media, viral filtration membranes, or viral inactivation steps directly impact impurity and viral clearance and require a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
    },
  },
];
