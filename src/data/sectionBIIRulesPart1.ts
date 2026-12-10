import { BiologicRule } from '../types/regulatory';

export const SECTION_BII_RULES_PART_1: BiologicRule[] = [
  {
    id: 'B.II.a.1.a',
    code: 'B.II.a.1.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition, deletion, or replacement of a DP excipient (stabilizer, surfactant, buffer, cryoprotectant)',
    description:
      'Addition, deletion, or replacement of an established pharmacopeial or previously approved excipient (such as polysorbate 20/80, poloxamer 188, sucrose, trehalose, histidine/citrate buffer, or methionine) in a biological Drug Product formulation.',
    keywords: [
      'B.II.a.1.a',
      'B.II.a.3.b.3',
      'excipient',
      'stabilizer',
      'surfactant',
      'buffer',
      'polysorbate',
      'poloxamer',
      'trehalose',
      'sucrose',
      'cryoprotectant',
      'formulation excipient',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Assess sub-visible particle formation, aggregation (SEC/DLS), polysorbate hydrolysis, and interfacial stress stability.',
      'Recombinant Protein': 'Verify thermal unfolding (DSC/Tm), oxidation protection, and reconstitution kinetics across shelf life.',
      Vaccine: 'Evaluate antigen-adjuvant adsorption/desorption, LNP stability (for mRNA), and thermostability profile.',
      'Cell & Gene Therapy': 'Confirm cryopreservation DMSO/cryoprotectant osmolality, post-thaw cell viability, and vector capsid integrity.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is this only a minor non-critical excipient adjustment (e.g., deletion of a non-functional colorant/flavor) without altering stability, osmolality, or formulation composition?',
        conditionTooltip:
          'For biologicals, adding, deleting, or replacing stabilizers, buffers, or surfactants is a Level I Supplement requiring DCGI Prior Approval.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level II (NC)',
          filingTier: 'Level II Notifiable Change — Minor Excipient Adjustment',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.1 / 3.2.P.4',
            'Justification confirming no change in DP physical-chemical properties, stability, or CQAs',
            'Accelerated and real-time stability data commitment on 1–3 commercial lots',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Description and Composition of the Drug Product)',
            regulatoryExcerpt:
              'Minor adjustments to non-functional excipients that do not impact product stability, sterility, or CQA profile may be filed as a Level II Notifiable Change.',
            ichReference: 'ICH Q8(R2) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level I Supplement',
          filingTier: 'Level I Supplement — DP Excipient Addition / Replacement',
          severity: 'prior_approval',
          timeline: '30-day acknowledgement opinion window / 90–120 calendar days DCGI review (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement with prescribed fee & Module 3.2.P.1 / 3.2.P.2 rewrite',
            'Pharmaceutical development justification and excipient compatibility data (Module 3.2.P.2)',
            'ICH Q5E analytical comparability (aggregation, charge variants, potency) on 3 DP batches',
            '3-month accelerated and ongoing real-time stability studies (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Change in Formulation / Excipients)',
            regulatoryExcerpt:
              'Addition, deletion, or replacement of an excipient in a biological Drug Product formulation has substantial potential to affect stability, immunogenicity, and efficacy, requiring a Level I Supplement.',
            ichReference: 'ICH Q5E & ICH Q5C (Stability of Biotechnological Products)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the excipient change strictly covered by an approved Post-Approval Change Management Protocol (PACMP) with pre-agreed comparability criteria?',
        conditionTooltip:
          'Under EMA Variations Guidelines (2013/C 223/01) B.II.a.3.b.3, any change in excipients for a biological/immunological product is a Type II variation unless stepped down via an approved PACMP (B.II.g.5.c).',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Implementation)',
          subCode: 'EMA B.II.g.5.c (under B.II.a.3.b.3)',
          filingTier: 'Type IB — PACMP Implementation Step',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF (Type IB) & Module 1.0 Cover Letter referencing approved PACMP',
            'Protocol verification report demonstrating all predefined CQA & stability criteria met',
            'Updated eCTD Module 3.2.P.1, 3.2.P.4, and SmPC/PL',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.a.3.b.3',
            regulatoryExcerpt:
              'Implementation of changes foreseen in an approved Post-Approval Change Management Protocol may be submitted as Type IB when all agreed acceptance criteria are satisfied.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.a.3.b.3',
          filingTier: 'Type II — Changes in Excipients (Biological Product)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II, Quality Overall Summary (Module 2.3), & updated SmPC/PL',
            'Updated Module 3.2.P.1, 3.2.P.2 (Formulation Development), and 3.2.P.4 (Control of Excipients)',
            'Side-by-side ICH Q5E comparability data including sub-visible particulates & stressed stability',
            'Comparative real-time and accelerated stability data per ICH Q5C on 2–3 batches',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.3.b.3 (Changes in Composition — Biological/Immunological)',
            regulatoryExcerpt:
              'Changes in the composition (excipients) of the finished product where the product concerned is a biological/immunological medicinal product are classified as Type II.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is this change covered by an FDA-approved Comparability Protocol (21 CFR 601.12(e)) allowing CBE-30 implementation?',
        conditionTooltip:
          'Under FDA June 2021 CMC Changes Guidance Section 3.2.P.1/3.2.P.4, adding, deleting, or replacing DP excipients requires a PAS unless reduced by an approved CP.',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter citing approved CP',
            'Comparability study report confirming all pre-specified CP acceptance criteria met',
            'Updated Module 3.2.P.1, 3.2.P.4, and labeling (if excipient listed)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.1 (Description and Composition)',
            regulatoryExcerpt:
              'When an approved Comparability Protocol specifies reduced reporting for a formulation excipient change and all criteria are satisfied, a CBE-30 supplement may be submitted.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.1',
          filingTier: 'Major Change — Prior Approval Supplement (PAS)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.1, 3.2.P.2 (excipient function/compatibility), and 3.2.P.4',
            'ICH Q5E analytical comparability & stability study data (3 DP lots) in 3.2.P.8',
            'Updated Prescribing Information / Carton & Container labeling',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.1 / 3.2.P.4 (Excipients)',
            regulatoryExcerpt:
              'Addition, deletion, or substitution of an excipient (stabilizer, surfactant, buffer, or preservative) in a biological drug product requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.II.a.1.b',
    code: 'B.II.a.1.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Introduction of a novel excipient or human/animal-derived excipient in Drug Product',
    description:
      'Introduction of a novel excipient never previously approved in a parenteral/biological drug product at the proposed route/dose, or introduction of a human/animal-derived excipient (e.g., human serum albumin, recombinant albumin, bovine gelatin) carrying viral/TSE risk.',
    keywords: [
      'B.II.a.1.b',
      'B.II.a.3.b.4',
      'B.II.c.4',
      'novel excipient',
      'new excipient',
      'human serum albumin',
      'hsa',
      'gelatin',
      'animal derived',
      'tse',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Novel surfactants/chelators require non-clinical local tolerance, extractables/leachables interaction, and immunogenicity risk review.',
      'Recombinant Protein': 'Assess protein-excipient covalent adduct formation and immunogenic neo-epitope risk.',
      Vaccine: 'Novel adjuvants or LNP lipids may reclassify the change as a Line Extension or require clinical bridging.',
      'Cell & Gene Therapy': 'Novel cryoprotectants or human-derived proteins require adventitious agent clearance per Ph. Eur. 5.2.12.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is non-clinical safety / toxicology qualification already approved by DCGI for this excipient at the target parenteral dose and route?',
        conditionTooltip:
          'A novel excipient or human/animal-derived excipient requires Level I Supplement (Prior Approval) and New Drug toxicological bridging under NDCT Rules 2019 if not previously approved.',
        if_yes: {
          classification: 'CDSCO Level I — Supplement (Prior Approval Required)',
          subCode: 'CDSCO Sec. 4.2.1 & 4.2.3 / Level I Supplement',
          filingTier: 'Level I Supplement — Qualified Novel / Biological Excipient',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Level I Supplement & complete Module 3.2.P.4.6 (Novel Excipients)',
            'TSE/BSE & adventitious viral clearance certification (if human/animal origin)',
            'Full ICH Q5E comparability and accelerated/real-time stability studies',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 & Section 4.2.3 (Novel / Animal-Derived Excipients)',
            regulatoryExcerpt:
              'Introduction of a novel excipient or switching to an excipient of human/animal origin with TSE/viral risk requires a Level I Supplement prior to implementation.',
            ichReference: 'ICH Q5A(R2), ICH Q5E & ICH M3(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement + Non-Clinical / Clinical Bridging',
          subCode: 'CDSCO Sec. 4.2.1 / Level I + NDCT Novel Excipient',
          filingTier: 'Major Change — Novel Excipient Safety & CMC Supplement',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (SEC / DCGI Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & full Module 3.2.P.4.6 dossier',
            'Non-clinical toxicology, local tolerance, and pharmacokinetic safety package (Module 4)',
            'Complete viral/TSE safety dossier and ICH Q5E comparability (3 commercial-scale lots)',
            'Updated stability protocol and clinical bridging justification (Module 5 if required)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 / Section 4.2.3 & NDCT Rules 2019',
            regulatoryExcerpt:
              'An excipient used for the first time in a biological drug product or by a new route requires full CMC characterization in 3.2.P.4.6 plus non-clinical safety qualification via Level I Supplement.',
            ichReference: 'ICH Q3C / Q3D, ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the excipient comply with a Ph. Eur. TSE Certificate of Suitability (CEP) or prior EU MAA safety qualification at the proposed level?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.a.3.b.4 and B.II.c.4, biological/human/animal excipients and novel excipients always require Type II Prior Approval.',
        if_yes: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.a.3.b.4 / B.II.c.4.c',
          filingTier: 'Type II — Biological / Animal Origin Excipient Change',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Module 2.3 QOS update',
            'Valid Ph. Eur. TSE CEP / viral safety risk assessment in Module 3.2.A.2 & 3.2.R',
            'Full Module 3.2.P.4.5 / 3.2.P.4.6 & ICH Q5E comparability data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.3.b.4 & B.II.c.4.c',
            regulatoryExcerpt:
              'Change in excipient of human/animal origin or introduction of a novel excipient/adjuvant not supported by an existing monograph requires a Type II variation with full safety and quality data.',
            ichReference: 'Ph. Eur. 5.2.8 & EMA Guideline on Excipients (EMEA/CHMP/QWP/396951/2006)',
          },
        },
        if_no: {
          classification: 'EMA Type II (or Line Extension if New Adjuvant/Formulation)',
          subCode: 'EMA B.II.a.3.b.4 / B.II.c.4.c (Novel Excipient)',
          filingTier: 'Type II — Novel Excipient Full Module 3.2.P.4.6 & Module 4',
          severity: 'prior_approval',
          timeline: '90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (evaluate Annex I Line Extension if bioavailability/strength altered)',
            'Full chemistry, manufacture, and controls for novel excipient in eCTD Module 3.2.P.4.6',
            'Non-clinical toxicology / immunogenicity bridging studies (Module 4) & ICH Q5E comparability',
            'Updated SmPC, Package Leaflet, and Risk Management Plan (RMP)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.3.b.4, B.II.c.4.c & Commission Reg. (EC) 1234/2008 Annex I',
            regulatoryExcerpt:
              'Introduction of a novel excipient or change to a new biological/synthetic carrier requires comprehensive quality, safety, and non-clinical documentation via Type II (or Line Extension if pharmacokinetics/strength change).',
            ichReference: 'EMA/CHMP/QWP/396951/2006 & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the novel excipient supported by an active FDA Type IV/V Drug Master File (DMF) with prior parenteral safety qualification?',
        conditionTooltip:
          'Under 21 CFR 601.12(b) and FDA Guidance, novel or human/animal-derived excipients always require a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.4 (Novel/Biological Excipient)',
          filingTier: 'Major Change — PAS with DMF Cross-Reference',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'DMF Letter of Authorization (LoA) & Module 3.2.P.4.6 summary',
            'Viral/TSE clearance documentation & ICH Q5E comparability across 3 DP lots',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.4 (Control of Excipients)',
            regulatoryExcerpt:
              'Introduction of a novel excipient or human/animal-derived excipient (e.g., changing to a TSE-risk source) has substantial potential to impact safety and requires a PAS.',
            ichReference: 'FDA Guidance on Nonclinical Studies for Pharmaceutical Excipients & ICH Q5E',
          },
        },
        if_no: {
          classification: 'USFDA PAS + Non-Clinical Excipient Qualification',
          subCode: '21 CFR 601.12(b) / Novel Excipient Qualification',
          filingTier: 'Major Change — PAS (Full 3.2.P.4.6 + Toxicology)',
          severity: 'prior_approval',
          timeline: '180+ calendar days / BsUFA-PDUFA Efficacy/CMC Review (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & Pre-Submission Type C / CMC meeting summary (recommended)',
            'Full manufacturing, characterization, and specs for novel excipient in Module 3.2.P.4.6',
            'Non-clinical toxicology/genotoxicity/local tolerance studies (Module 4)',
            'Complete ICH Q5E comparability & stability data in 3.2.P.8',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.1 / 3.2.P.4',
            regulatoryExcerpt:
              'A novel excipient without prior FDA qualification requires full CMC characterization (3.2.P.4.6) and non-clinical safety assessment submitted under a Prior Approval Supplement.',
            ichReference: 'ICH Q5E & FDA Novel Excipient Review Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.II.a.2.a',
    code: 'B.II.a.2.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Qualitative change in Drug Product formulation composition (e.g., dosage form, preservative, or adjuvant type)',
    description:
      'Qualitative alteration to the approved biological Drug Product composition—such as switching from lyophilized powder to liquid solution, changing preservative system (e.g., phenol/m-cresol/benzyl alcohol), or modifying adjuvant formulation.',
    keywords: [
      'B.II.a.2.a',
      'qualitative',
      'formulation change',
      'lyophilized to liquid',
      'preservative',
      'adjuvant',
      'dosage form',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Lyophilized-to-liquid switches demand full agitation, freeze-thaw, light stress, and sub-visible particle comparability.',
      'Recombinant Protein': 'Preservative changes (multi-dose pens/vials) require antimicrobial effectiveness testing (USP <51> / Ph. Eur. 5.1.3) and protein aggregation checks.',
      Vaccine: 'Any qualitative adjuvant change typically requires clinical immunogenicity bridging in addition to CMC comparability.',
      'Cell & Gene Therapy': 'Switching cryopreservation or infusion vehicle requires full post-thaw functional potency and stability revalidation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the qualitative formulation change retain the identical dosage form, route of administration, and multi-dose preservative efficacy?',
        conditionTooltip:
          'Under CDSCO Section 4.2.1, changing formulation or introducing a new dosage form requires a Level I Supplement (or New Drug application if dosage form changes).',
        if_yes: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level I Supplement',
          filingTier: 'Level I Supplement — Qualitative Formulation Change',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Level I Supplement & updated Module 3.2.P.1 / 3.2.P.2',
            'Antimicrobial effectiveness testing (if preservative altered) & ICH Q5E comparability',
            'Real-time and accelerated stability data (minimum 3–6 months) on 3 lots',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Description and Composition — Formulation / Preservative)',
            regulatoryExcerpt:
              'Qualitative changes to Drug Product composition, including change in preservative or adjuvant formulation, require a Level I Supplement with comparability and stability data.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement / New Dosage Form Approval',
          subCode: 'CDSCO Sec. 4.2.1 / New Dosage Form',
          filingTier: 'Major Change — New Dosage Form / Formulation Architecture',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (SEC & DCGI Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / NDCT Rule application for new biological dosage form or presentation',
            'Full Module 3.2.P pharmaceutical development, process validation (3 PPQ lots), & stability',
            'PK / immunogenicity / clinical bridging data per CDSCO Similar Biologics / NDCT Rules',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (New Dosage Form / Formulation Change)',
            regulatoryExcerpt:
              'Changes creating a new pharmaceutical dosage form (e.g., lyophilized cake to ready-to-use liquid) require full CMC validation, stability, and clinical/PK bridging under Level I / New Drug provisions.',
            ichReference: 'ICH Q5E & NDCT Rules 2019',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the qualitative composition change preserve the exact pharmaceutical form and route of administration (no Annex I Line Extension)?',
        conditionTooltip:
          'Under Regulation (EC) 1234/2008, qualitative excipient changes that preserve the pharmaceutical form are Type II (B.II.a.3.b.3); changing pharmaceutical form triggers an Annex I Line Extension.',
        if_yes: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.a.3.b.3',
          filingTier: 'Type II — Qualitative Composition Change (Biological DP)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Module 2.3 QOS',
            'Updated Module 3.2.P.1, 3.2.P.2, 3.2.P.5, and antimicrobial efficacy data (Ph. Eur. 5.1.3)',
            'ICH Q5E comparability report & ICH Q5C stability studies',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.3.b.3',
            regulatoryExcerpt:
              'Qualitative changes in the excipients of a biological or immunological finished product (such as preservative or stabilizer system) are classified as Type II.',
            ichReference: 'ICH Q5E & Ph. Eur. 5.1.3',
          },
        },
        if_no: {
          classification: 'EMA Line Extension (Annex I Reg. 1234/2008)',
          subCode: 'Reg. (EC) 1234/2008 Annex I (2)(c)/(d)',
          filingTier: 'Line Extension — New Pharmaceutical Form / Presentation',
          severity: 'prior_approval',
          timeline: '210-day centralized assessment equivalent (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EU Line Extension Application Form & full Module 1–3 (3.2.P) dossier',
            'Process validation, extractables/leachables, and ICH Q5C stability data',
            'PK/bioavailability or clinical bridging data (Module 5) as required by CHMP',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01) & Reg. (EC) No 1234/2008',
            sectionClause: 'Regulation (EC) No 1234/2008 Annex I (Changes requiring Extension Application)',
            regulatoryExcerpt:
              'Change or addition of a new pharmaceutical form (e.g., powder for solution to pre-filled solution) or route of administration cannot be processed as a variation and requires a Line Extension.',
            ichReference: 'ICH Q5E & EU Notice to Applicants Vol. 2A',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the qualitative change limited to preservative/stabilizer adjustment within the same dosage form (rather than a new dosage form)?',
        conditionTooltip:
          'Under 21 CFR 601.12(b), qualitative formulation changes always require a PAS; a new dosage form may require a separate BLA or efficacy/CMC supplement.',
        if_yes: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.1 (Qualitative)',
          filingTier: 'Major Change — PAS (Qualitative Formulation / Preservative)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.1, 3.2.P.2, USP <51> antimicrobial effectiveness (if preservative)',
            'ICH Q5E comparability, process validation, & 3.2.P.8 stability data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.1 (Description and Composition)',
            regulatoryExcerpt:
              'Changing the type or concentration of a preservative or qualitatively modifying approved Drug Product composition requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & USP <51>',
          },
        },
        if_no: {
          classification: 'USFDA PAS / New Dosage Form Efficacy-CMC Supplement',
          subCode: '21 CFR 601.12(b) / New Dosage Form',
          filingTier: 'Major Change — PAS (New Dosage Form / Clinical Bridging)',
          severity: 'prior_approval',
          timeline: '180–300 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & complete Module 3.2.P dossier for new dosage form',
            '3-lot DP process performance qualification (PPQ) & real-time stability',
            'PK/PD or clinical bridging data (Module 5) & revised Prescribing Information',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b)(2) & FDA Guidance on Separate Marketing Applications',
            regulatoryExcerpt:
              'Transitioning to a qualitatively distinct dosage form (e.g., lyophilized cake to liquid formulation) substantially alters manufacturing, stability, and clinical administration, requiring PAS or separate BLA approval.',
            ichReference: 'ICH Q5E & 21 CFR 601.12(b)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.a.2.b',
    code: 'B.II.a.2.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Quantitative change in DP formulation composition or fill concentration (e.g., 20 unit/mL vs. 20 unit/2 mL)',
    description:
      'Quantitative change in the amount/ratio of approved excipients or active substance concentration/total fill strength per container (such as modifying protein concentration from 50 mg/mL to 100 mg/mL or altering buffer molarity/surfactant concentration).',
    keywords: [
      'B.II.a.2.b',
      'B.II.a.5',
      'quantitative',
      'concentration',
      'fill concentration',
      'strength',
      'buffer molarity',
      '20 unit/ml',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Higher mAb concentration (>100 mg/mL) alters viscosity, syringeability, glide force, and self-association/aggregation.',
      'Recombinant Protein': 'Verify concentration-dependent aggregation, pH drift, and dose-delivery accuracy.',
      Vaccine: 'Confirm antigen dose accuracy and adjuvant binding ratio per human dose.',
      'Cell & Gene Therapy': 'Vector genome (vg/mL) or viable cell concentration changes affect infusion volume and cryoprotectant dose.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the quantitative change limited to a minor fill-weight adjustment within the same concentration (no change to excipient ratio, strength, or clinical dosing)?',
        conditionTooltip:
          'CDSCO Section 4.2.1 classifies changing concentration (e.g., 20 unit/mL vs 20 unit/2 mL) or excipient quantities as a Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level II (NC)',
          filingTier: 'Level II Notifiable Change — Minor Quantitative Adjustment',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & revised Module 3.2.P.1 / 3.2.P.3',
            'Extractable volume / deliverable dose verification (Ph. Eur. / IP)',
            'Batch release data (3 lots) & stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Description and Composition — Quantitative Change)',
            regulatoryExcerpt:
              'Minor adjustments that preserve exact concentration, excipient ratios, and declared therapeutic dose may qualify for Level II Notifiable Change with batch verification.',
            ichReference: 'ICH Q5E & IP Extractable Volume',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level I (Concentration / Strength)',
          filingTier: 'Level I Supplement — Concentration or Excipient Quantity Change',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.1 / 3.2.P.2',
            'Viscosity, syringeability, osmolality, and ICH Q5E comparability data (3 lots)',
            'Accelerated and real-time stability data (3–6 months) supporting new concentration',
            'Updated Package Insert, SmPC, and vial/carton labels',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Change in Concentration, e.g. 20 unit/mL vs. 20 unit/2 mL)',
            regulatoryExcerpt:
              'A change in concentration of a biological Drug Product (e.g., 20 unit/mL to 20 unit/2 mL) or quantitative change in excipient amounts requires a Level I Supplement prior to marketing.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the quantitative change keep the active substance concentration and total content unchanged (excipient level only within an approved PACMP)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.a.5 (concentration change of single-dose total-use parenteral) and B.II.a.3.b.3 (biological excipient quantity), Type II applies unless covered by PACMP or triggering Annex I Line Extension.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP) / Type II (Excipient Quantity)',
          subCode: 'EMA B.II.g.5.c / B.II.a.3.b.3',
          filingTier: 'Type IB (if PACMP) or Type II (Biological Excipient Quantity)',
          severity: 'moderate',
          timeline: '30 calendar days (Type IB PACMP) / 60 days (Type II)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Module 3.2.P.1, 3.2.P.2, and ICH Q5E comparability verification',
            'Comparative stability data per ICH Q5C',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.3.b.3 & B.II.g.5.c',
            regulatoryExcerpt:
              'Quantitative changes to excipients of a biological product require Type II assessment unless pre-approved under a PACMP (Type IB).',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (or Line Extension if New Strength)',
          subCode: 'EMA B.II.a.5 / Reg. 1234/2008 Annex I (2)(c)',
          filingTier: 'Type II — Concentration Change (Single-Dose Parenteral) / Line Extension',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.a.5 for single-dose total-use parenteral; Annex I Extension if new strength)',
            'Module 3.2.P.1, 3.2.P.2 (viscosity/injectability), & 3.2.P.3 process validation',
            'Full ICH Q5E comparability & ICH Q5C stability data (3 batches)',
            'Updated SmPC, Labelling, and Package Leaflet',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.5 (Change in Concentration of Single-Dose Parenteral)',
            regulatoryExcerpt:
              'Change in concentration of a single-dose, total-use parenteral product (or quantitative formulation change for biologicals) is classified as Type II; addition of a new strength is a Line Extension.',
            ichReference: 'ICH Q5E & Commission Reg. (EC) 1234/2008',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change solely a target fill volume adjustment (keeping declared concentration and excipient ratios identical) covered by CBE-30?',
        conditionTooltip:
          'FDA June 2021 Guidance Appendix 3.2.P.1 classifies changing excipient concentration/composition or adding a new strength as PAS, while target fill volume adjustment alone can be CBE-30.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.1 (Target Fill Volume)',
          filingTier: 'Moderate Change — CBE-30 (Fill Volume Adjustment)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Extractable volume study (USP <1>) & updated Module 3.2.P.1 / 3.2.P.3',
            'Stability verification confirming container headspace / fill volume equivalence',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.1 (Target Fill Volume Change)',
            regulatoryExcerpt:
              'A change in target fill volume without altering formulation composition or declared concentration may be submitted as a CBE-30 supplement when supported by extractable volume verification.',
            ichReference: 'USP <1> / <697> & ICH Q5C',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.1 (Composition / Concentration)',
          filingTier: 'Major Change — PAS (Excipient Amount or Concentration Change)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Complete Module 3.2.P.1, 3.2.P.2, and 3.2.P.3 validation for new concentration/composition',
            'ICH Q5E comparability & 3-lot stability data (Module 3.2.P.8)',
            'Updated Prescribing Information & container/carton labels',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.1 (Change in Composition / Concentration)',
            regulatoryExcerpt:
              'Any quantitative change in the composition or concentration of excipients or active protein in a biological Drug Product requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.II.a.3.a',
    code: 'B.II.a.3.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in supplier or grade of a compendial DP excipient (e.g., polysorbate, trehalose, histidine/citrate)',
    description:
      'Addition or replacement of the manufacturer/supplier or compendial grade (e.g., IP/Ph. Eur./USP multi-compendial grade) of a well-characterized non-biological DP excipient without changing chemical identity or approved formulation.',
    keywords: [
      'B.II.a.3.a',
      'B.II.c.1',
      'compendial excipient',
      'excipient supplier',
      'polysorbate supplier',
      'trehalose',
      'histidine',
      'compendial grade',
      'pharmacopeial',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'For polysorbate 20/80 suppliers, compare ester distribution, peroxide levels, and fatty acid impurity profile to prevent oxidative/particle instability.',
      'Recombinant Protein': 'Verify trace heavy metals (ICH Q3D) and endotoxin equivalence across incoming excipient batches.',
      Vaccine: 'Confirm endotoxin (<0.25 EU/mL or tighter) and residual solvent equivalence for parenteral buffer salts.',
      'Cell & Gene Therapy': 'Verify multi-compendial endotoxin-free certification and container compatibility.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Are all excipient specifications, purity/impurity profile, and physical-chemical properties unchanged and compliant with IP/Ph. Eur./USP pharmacopeial standards?',
        conditionTooltip:
          'Under CDSCO Section 4.2.3, updating a compendial standard or switching a compendial excipient supplier with identical specifications is an Annual Notification (Level III) if conditions 1–3 are met.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.3 / Level III (AN)',
          filingTier: 'Level III Annual Notification — Compendial Excipient Supplier/Grade',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification; data ready in 15 days)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification summary & updated Module 3.2.P.4 (Control of Excipients)',
            'Comparative Certificates of Analysis (CoAs, 3 lots) demonstrating IP/Ph. Eur./USP compliance',
            'Vendor qualification & TSE/BSE-free declaration on file',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.3 (Control of Excipients — Standard/Supplier Update)',
            regulatoryExcerpt:
              'Updating an excipient to meet current pharmacopeial standards or changing a compendial excipient supplier with unchanged specifications and no TSE/human-plasma risk qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q4B & Ph. Eur. / IP General Chapters',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.3 / Level II (NC)',
          filingTier: 'Level II Notifiable Change — Excipient Grade / Spec Variance',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.4',
            'Comparative impurity/peroxide profile & stability commitment (1–3 DP lots)',
            'Vendor audit summary & compatibility assessment',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.3 (Control of Excipients — Conditions Not Met)',
            regulatoryExcerpt:
              'Where a compendial excipient grade or supplier change alters impurity profiles or non-compendial attributes, a Level II Notifiable Change submission is required.',
            ichReference: 'ICH Q5E & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the excipient a standard non-biological pharmacopeial excipient with no change to release specifications, functional characteristics, or TSE risk?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.c.1 / B.II.c.3, aligning compendial excipient specs or changing a non-biological excipient supplier without spec change is Type IA / IB.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.c.1.a / B.II.c.3.a.1',
          filingTier: 'Type IA — Compendial Excipient Specification / Supplier',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Notification eAF & updated Module 3.2.P.4.1 / 3.2.P.4.4',
            'Ph. Eur. compliance verification & comparative CoA (2–3 batches)',
            'TSE/BSE-free declaration (if chemical/synthetic/plant origin)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.c.1.a & B.II.c.3.a (Control of Excipients)',
            regulatoryExcerpt:
              'Tightening of specification limits or alignment of a pharmacopeial excipient with unchanged functional properties is Type IA.',
            ichReference: 'Ph. Eur. Monographs & ICH Q4B',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Prior Notification)',
          subCode: 'EMA B.II.c.1.f / B.II.c.3.a.2',
          filingTier: 'Type IB — Excipient Grade / Critical Functional Change',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter',
            'Comparative functional characterization (e.g., polysorbate ester profile) in 3.2.P.4',
            'Batch analysis and stability verification on DP manufactured with new grade',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.c.1.f & B.II.c.3.a.2',
            regulatoryExcerpt:
              'Changes in excipient grade or source affecting functional characteristics or impurity profile require Type IB notification with supporting comparability data.',
            ichReference: 'Ph. Eur. 5.15 (Functionality-Related Characteristics)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the excipient supplier/grade change maintain the exact same source (non-animal/synthetic/plant) and identical or tighter compendial acceptance criteria?',
        conditionTooltip:
          'FDA June 2021 Guidance Appendix 3.2.P.4 classifies changing an excipient supplier with NO change in source or specifications as Annual Report (AR), whereas relaxing criteria to meet compendia is CBE-30.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.4 (Same Source Supplier)',
          filingTier: 'Minor Change — Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.4',
            'Comparative vendor CoAs confirming USP/NF compliance and unchanged source',
            'Vendor qualification & incoming QC verification summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.P.4 (Change in Supplier of Excipient)',
            regulatoryExcerpt:
              'Change in the supplier of a compendial excipient with no change in biological/synthetic source and unchanged specifications may be reported in the Annual Report.',
            ichReference: 'USP-NF & ICH Q4B',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.4 (Compendial Relaxation)',
          filingTier: 'Moderate Change — CBE-30 (Compendial Criteria / Grade Shift)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.4 & justification comparing impurity/peroxide profile',
            'DP batch analysis confirming no adverse stability impact',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)(2)(iv) & Appendix 3.2.P.4',
            regulatoryExcerpt:
              'Relaxation of an acceptance criterion or modification of a compendial excipient specification to comply with an official compendium (or grade shift) is submitted as a CBE-30 supplement.',
            ichReference: '21 CFR 601.12(c) & USP-NF',
          },
        },
      },
    },
  },
  {
    id: 'B.II.a.3.b',
    code: 'B.II.a.3.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in supplier, source, or grade of a non-compendial or biological/TSE-risk excipient (e.g., HSA, gelatin)',
    description:
      'Change in manufacturer, manufacturing process, or biological source (e.g., plant/synthetic to animal TSE-risk or vice versa, or human plasma-derived albumin/recombinant stabilizer) of a non-compendial or biological DP excipient.',
    keywords: [
      'B.II.a.3.b',
      'B.II.c.3.b',
      'non-compendial excipient',
      'biological excipient',
      'human serum albumin',
      'gelatin',
      'tse',
      'bse',
      'animal origin',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Check polysorbate plant vs. animal oleic acid origin for TSE/viral risk and trace peroxides.',
      'Recombinant Protein': 'Switching recombinant HSA vs. plasma-derived HSA alters host-cell protein impurities and ligand binding.',
      Vaccine: 'Gelatin or bovine-derived stabilizer source changes require full viral/TSE clearance and anaphylaxis/allergenicity risk assessment.',
      'Cell & Gene Therapy': 'Human serum albumin / platelet lysate supplier changes require donor screening, viral inactivation, and potency verification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change shifting FROM a TSE-risk animal source TO a vegetable/synthetic/non-TSE source (or minor change in non-human-plasma biological excipient with unchanged specs)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.3, shifting from vegetable/synthetic TO TSE-risk animal source is Level I Supplement, whereas shifting FROM TSE-risk TO vegetable/synthetic is Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.3 / Level II (TSE Risk Reduction)',
          filingTier: 'Level II Notifiable Change — TSE-Risk Reduction / Identical Biological Spec',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.4',
            'TSE/BSE-free certification proving vegetable/synthetic origin (Conditions 1–2)',
            'Comparative lot analysis (3 batches) & ICH Q5E CQA comparability verification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.3 (Control of Excipients — TSE Source Replacement)',
            regulatoryExcerpt:
              'Changing the source of an excipient from a TSE-risk material to a vegetable or synthetic material with unchanged specifications (Conditions 1–2) is a Level II Notifiable Change.',
            ichReference: 'ICH Q5A(R2) & Ph. Eur. 5.2.8',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.3 / Level I (TSE / Human Plasma Excipient)',
          filingTier: 'Level I Supplement — TSE-Risk or Non-Compendial Biological Excipient',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Level I Supplement & full Module 3.2.P.4.5 / 3.2.A.2',
            'Complete adventitious viral clearance, donor screening (if human plasma), & TSE dossier',
            'ICH Q5E analytical comparability & stability studies on 3 commercial DP lots',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.3 (Change to TSE-Risk / Human-Plasma Biological Excipient)',
            regulatoryExcerpt:
              'Changing an excipient from vegetable/synthetic to a TSE-risk animal source or modifying human-plasma-derived excipients requires a Level I Supplement prior to implementation.',
            ichReference: 'ICH Q5A(R2), ICH Q5E & Ph. Eur. 5.2.8',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change solely a move FROM an animal TSE-risk excipient TO a vegetable/synthetic material supported by an existing Ph. Eur. CEP (no functional or CQA impact)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.c.3.a.2 / b, shifting to TSE-free synthetic/vegetable source with CEP can be Type IB, whereas biological/non-compendial or TSE-risk changes require Type II.',
        if_yes: {
          classification: 'EMA Type IB (TSE-Risk Replacement with Valid CEP)',
          subCode: 'EMA B.II.c.3.a.2',
          filingTier: 'Type IB — Replacement of TSE-Risk Material by Vegetable/Synthetic',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.4 & Ph. Eur. CEP / TSE-free declaration in 3.2.R',
            'Comparative DP batch analysis confirming identical physical-chemical profile',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.c.3.a.2 (Change in Source of Excipient)',
            regulatoryExcerpt:
              'Change in source of an excipient from a TSE-risk material to a vegetable or synthetic material covered by Ph. Eur. standards without altering DP properties is Type IB.',
            ichReference: 'EMEA/410/01 (TSE Note for Guidance)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.c.3.b / B.II.a.3.b.4',
          filingTier: 'Type II — Non-Compendial / Biological / TSE-Risk Excipient Change',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Module 2.3 QOS',
            'Full viral safety / TSE risk assessment (Module 3.2.A.2) & non-compendial qualification (3.2.P.4)',
            'ICH Q5E comparability data & ICH Q5C stability on 2–3 DP batches',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.c.3.b & B.II.a.3.b.4',
            regulatoryExcerpt:
              'Changes in the source, synthesis, or manufacturer of a biological/human/animal-derived or non-compendial excipient with potential viral/TSE or quality impact are Type II.',
            ichReference: 'ICH Q5A(R2), ICH Q5E & Ph. Eur. 5.2.8',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change solely a move FROM an animal-derived TSE-risk source TO a plant/synthetic source with unchanged excipient specifications?',
        conditionTooltip:
          'Under FDA June 2021 Guidance Appendix 3.2.P.4, shifting TSE-risk animal -> plant/synthetic is CBE-30, whereas plant/synthetic -> animal TSE-risk or biological excipient supplier change is PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.4 (TSE Animal to Plant/Synthetic)',
          filingTier: 'Moderate Change — CBE-30 (TSE-Risk Elimination)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.4 & supplier certification of plant/synthetic non-animal origin',
            'Comparative DP batch testing demonstrating unchanged CQA profile',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.4 (Excipient Source Change)',
            regulatoryExcerpt:
              'Change in source of an excipient from a TSE-risk animal material to a plant-derived or synthetic material without changing specifications may be submitted as CBE-30.',
            ichReference: 'ICH Q5A(R2) & FDA Bovine/TSE Guidance',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.4 (Biological / TSE-Risk Excipient)',
          filingTier: 'Major Change — PAS (Non-Compendial / Biological Excipient)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Full Module 3.2.P.4 & 3.2.A.2 adventitious agent / viral clearance / TSE safety dossier',
            'ICH Q5E analytical comparability across 3 DP lots & stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.4 (Control of Excipients)',
            regulatoryExcerpt:
              'Changing an excipient source from plant/synthetic to animal TSE-risk or changing the manufacturer/process of a non-compendial biological excipient (e.g., HSA) requires a PAS.',
            ichReference: 'ICH Q5A(R2) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.II.a.4.a',
    code: 'B.II.a.4.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in Drug Product manufacturing overages (fill overage vs. active substance stability overage)',
    description:
      'Introduction, increase, or reduction/deletion of a manufacturing overage in the Drug Product—distinguishing routine extractable-volume overfill (to ensure labeled deliverable dose per USP <1151>/Ph. Eur. 2.9.17) from stability/potency overage of the active biological.',
    keywords: [
      'B.II.a.4.a',
      'B.II.b.3.e',
      'overage',
      'overfill',
      'excess fill',
      'extractable volume',
      'active substance overage',
      'manufacturing overage',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Distinguish standard vial/PFS extractable-volume overfill (accepted per USP <1151>) from active protein potency overage (strongly discouraged by ICH Q8).',
      'Recombinant Protein': 'Verify delivered dose accuracy and container headspace impact if overfill volume is adjusted.',
      Vaccine: 'For live-attenuated vaccines with shelf-life potency decay overage, any adjustment directly alters clinical safety/efficacy margins.',
      'Cell & Gene Therapy': 'Cell/vector overfill adjustments must account for dead-space loss in infusion tubing and filters.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly a minor adjustment or deletion of a container extractable-volume overfill (within Ph. Eur. 2.9.17 / IP) without adding an active-substance potency overage?',
        conditionTooltip:
          'Introducing or increasing an active-substance overage is a Level I Supplement under CDSCO Section 4.2.1; minor extractable-volume overfill alignment is Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level II (Overfill Adjustment)',
          filingTier: 'Level II Notifiable Change — Container Overfill Alignment',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.1 / 3.2.P.3.2 (Batch Formula)',
            'Extractable volume study (IP / USP <1>) proving accurate deliverable labeled dose',
            'Batch analysis on 3 commercial DP lots',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Description and Composition — Fill Overages)',
            regulatoryExcerpt:
              'Adjustments to container fill overage strictly to assure labeled deliverable volume without introducing an active biological overage are evaluated as a Level II Notifiable Change.',
            ichReference: 'ICH Q8(R2) Section 2.2.1',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level I (Active Substance Overage)',
          filingTier: 'Level I Supplement — Active Substance Manufacturing Overage',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.1 / 3.2.P.2.2',
            'Scientific justification for potency/stability overage & impact on safety at release (T=0)',
            'ICH Q5E comparability & full stability data (3 lots) across proposed shelf life',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Quantitative Composition / Manufacturing Overage)',
            regulatoryExcerpt:
              'Introduction or increase of an active substance manufacturing overage alters release potency and safety margins, requiring a Level I Supplement.',
            ichReference: 'ICH Q8(R2) & ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change solely a reduction/deletion of an approved overage (or minor extractable overfill adjustment with no impact on delivered dose or stability)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.3.e, introduction or increase of an overage used for the active substance is strictly Type II.',
        if_yes: {
          classification: 'EMA Type IB (Overage Reduction / Overfill Alignment)',
          subCode: 'EMA B.II.b.3.z / B.II.a.3.a.2 (Overfill / Overage Reduction)',
          filingTier: 'Type IB — Reduction of Overage / Overfill Verification',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.1, 3.2.P.2.2, and 3.2.P.3.2',
            'Ph. Eur. 2.9.17 extractable volume & stability confirmation through end of shelf life',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3 (Manufacturing Process — Overages)',
            regulatoryExcerpt:
              'Reduction or alignment of overfill without introducing or increasing an active substance overage may be submitted as Type IB when extractable volume and shelf-life potency are verified.',
            ichReference: 'Ph. Eur. 2.9.17 & ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.3.e',
          filingTier: 'Type II — Introduction or Increase of Active Substance Overage',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Quality Overall Summary (Module 2.3)',
            'Module 3.2.P.2 justification (ICH Q8(R2)) detailing release-vs-end-of-shelf-life potency exposure',
            'Full stability data (3 batches) & ICH Q5E comparability report',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3.e (Introduction or Increase of Overages)',
            regulatoryExcerpt:
              'Introduction or increase of an overage that is used for the active substance is classified as Type II.',
            ichReference: 'ICH Q8(R2) & ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change solely a minor adjustment to vial overfill (keeping declared concentration and unit dose unchanged) vs. adding/increasing an active ingredient overage?',
        conditionTooltip:
          'FDA June 2021 Guidance Appendix 3.2.P.1 allows target fill volume adjustments as CBE-30, whereas modifying active-substance overage requires a PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.1 (Overfill Adjustment)',
          filingTier: 'Moderate Change — CBE-30 (Extractable Volume Overfill)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'USP <1> / <1151> extractable volume verification & Module 3.2.P.3.2 update',
            'Batch release verification confirming delivered dose accuracy',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.1 (Target Fill Volume)',
            regulatoryExcerpt:
              'Adjustments to container fill volume/overfill to ensure deliverable labeled volume without altering active concentration or introducing a stability overage may be submitted as CBE-30.',
            ichReference: 'USP <1151> & ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.1 (Active Overage)',
          filingTier: 'Major Change — PAS (Active Substance Overage)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Module 3.2.P.2 scientific justification for active-ingredient stability overage',
            'Stability & safety/potency range data across shelf life (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.1 (Formulation Overages)',
            regulatoryExcerpt:
              'Introducing or increasing an overage for an active biological ingredient alters release potency and total exposure, requiring a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q8(R2) & 21 CFR 601.12(b)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.a.6',
    code: 'B.II.a.6',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Replacement, addition, or deletion of diluent/solvent supplied with a lyophilized biological product',
    description:
      'Replacement, addition of a new source/manufacturer, or deletion of a co-packaged reconstitution diluent or solvent (e.g., Sterile Water for Injection, 0.9% NaCl, or bacteriostatic diluent) supplied with a lyophilized biological Drug Product.',
    keywords: [
      'B.II.a.6',
      'diluent',
      'solvent',
      'reconstitution',
      'lyophilized',
      'swfi',
      'water for injection',
      'co-packaged diluent',
    ],
    cmcImpact: 'Formulation & Excipients',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Verify reconstitution time, clarity, pH, osmolality, and in-use chemical/physical stability after reconstitution.',
      'Recombinant Protein': 'Confirm no extractables from diluent container or incompatibility with bacteriostatic preservatives.',
      Vaccine: 'For lyophilized vaccines with adjuvant-containing diluents, diluent changes require full antigen-adjuvant comparability and clinical/potency verification.',
      'Cell & Gene Therapy': 'Verify thaw/reconstitution buffer sterility, endotoxin, and post-reconstitution transduction or viability stability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly the deletion of an already approved co-packaged diluent (when product can still be reconstituted per approved labeling)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.1, deletion of a diluent is an Annual Notification (Level III), replacing/adding a diluent source is a Notifiable Change (Level II), and changing diluent composition is a Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.1 / Level III (Diluent Deletion)',
          filingTier: 'Level III Annual Notification — Deletion of Diluent',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.1 / secondary packaging summary',
            'Revised Carton/Package Insert clarifying approved reconstitution vehicle (e.g., WFI)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Change in Diluent — Deletion)',
            regulatoryExcerpt:
              'Deletion of a supplied diluent container when reconstitution instructions remain valid with standard compendial diluent qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (New Source) / Level I (New Diluent Type)',
          subCode: 'CDSCO Sec. 4.2.1 / Level II (Diluent Source) or Level I',
          filingTier: 'Level II Notifiable Change (Source) or Level I Supplement (New Composition)',
          severity: 'moderate',
          timeline: '15-day acknowledgement window (Level II) / 90 days if diluent composition changes',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & full Module 3.2.P for diluent manufacturer/sterilization',
            '3-month accelerated + 3-month real-time stability and reconstituted in-use stability study',
            'ICH Q5E post-reconstitution comparability verification (pH, particulates, potency)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.1 (Replacement or Addition of Diluent Source)',
            regulatoryExcerpt:
              'Replacement or addition of a diluent source requires a Level II Notifiable Change supported by 3-month accelerated, 3-month real-time, and reconstituted stability data; a new diluent formulation requires a Level I Supplement.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the change strictly the deletion of a solvent/diluent container from the pack (with no change to reconstituted quality or safety)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.a.6, deletion of a solvent/diluent container is Type IB, whereas replacement or addition of a new diluent is Type II (or Line Extension if strength/form changes).',
        if_yes: {
          classification: 'EMA Type IB (Deletion of Solvent/Diluent Container)',
          subCode: 'EMA B.II.a.6',
          filingTier: 'Type IB — Deletion of Solvent / Diluent Container',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.a.6) & Module 1.0 Cover Letter',
            'Justification that deletion does not affect clinical reconstitution or dosing accuracy',
            'Updated SmPC, Labelling, Package Leaflet, and Module 3.2.P.1 / 3.2.P.7',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.6 (Deletion of Solvent/Diluent Container)',
            regulatoryExcerpt:
              'Deletion of the solvent/diluent container from the pack is classified as a Type IB variation subject to justification and updated product information.',
            ichReference: 'EU QRD Template & ICH Q5C',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.a.3.b.3 / B.II.b.1.c (Diluent Replacement / Addition)',
          filingTier: 'Type II — Addition or Replacement of Co-Packaged Diluent',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Module 2.3 Quality Overall Summary',
            'Complete Module 3.2.P dossier for diluent manufacture, sterilization, & container closure',
            'Reconstituted in-use stability & ICH Q5E comparability data (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.a.6 Note & B.II.a.3.b.3',
            regulatoryExcerpt:
              'Replacement or addition of a solvent/diluent (new composition, container, or sterile manufacturing site) for a biological product requires a Type II variation.',
            ichReference: 'ICH Q5C & Ph. Eur. Parenteral Preparations',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change solely the deletion of a co-packaged compendial diluent (leaving the lyophilized biological vial and reconstitution instructions unchanged)?',
        conditionTooltip:
          'Under FDA June 2021 Guidance Appendix 3.2.P.1, co-packaging a new diluent (new manufacturer/line/sterilization) requires a PAS, whereas deleting a co-packaged standard diluent can be CBE-30/AR with labeling update.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Co-Packaged Diluent Deletion',
          filingTier: 'Moderate Change — CBE-30 (Deletion of Co-Packaged Diluent)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.1 / 3.2.P.7 & Carton/Package Insert labeling',
            'Verification that commercial USP Sterile WFI remains suitable per PI instructions',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Section 3.2.P.1 / 21 CFR 601.12(f)',
            regulatoryExcerpt:
              'Removing a co-packaged standard diluent while preserving approved reconstitution instructions and labeling accuracy is evaluated as a moderate CBE-30 change.',
            ichReference: '21 CFR 601.12(c) & (f)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.1 (Co-Packaged Diluent)',
          filingTier: 'Major Change — PAS (New / Replaced Co-Packaged Diluent)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Full Module 3.2.P CMC dossier for diluent (manufacturer, sterilization, container closure)',
            'Reconstituted compatibility, in-use stability, & ICH Q5E comparability data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.1 (Diluent Supplied with Lyophilized DP)',
            regulatoryExcerpt:
              'Addition or replacement of a diluent co-packaged with a lyophilized biological drug product (involving a new manufacturer, filling line, sterilization, or composition) requires a PAS.',
            ichReference: 'ICH Q5C & ICH Q5E',
          },
        },
      },
    },
  },
];
