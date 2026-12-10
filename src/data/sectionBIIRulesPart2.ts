import { BiologicRule } from '../types/regulatory';

export const SECTION_BII_RULES_PART_2: BiologicRule[] = [
  {
    id: 'B.II.b.1.a',
    code: 'B.II.b.1.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition or replacement of a secondary packaging, labeling, or serialization site for Drug Product',
    description:
      'Addition or replacement of a manufacturing/packaging facility performing solely secondary packaging, cartoning, outer labeling, or track-and-trace serialization of already sealed primary DP containers (vials, PFS, cartridges).',
    keywords: [
      'B.II.b.1.a',
      'secondary packaging site',
      'labeling site',
      'cartoning',
      'serialization site',
      'secondary packager',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Confirm cold-chain temperature excursion controls (2–8°C) during secondary packaging operations.',
      'Recombinant Protein': 'Verify light-protection cartoning and serialization print legibility on cold vials/pens.',
      Vaccine: 'Confirm VVM (Vaccine Vial Monitor) or cold-chain labeling verification where applicable.',
      'Cell & Gene Therapy': 'Cryogenic/ultra-cold secondary labeling must validate label adhesive integrity at -80°C or LN2 vapor phase.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the site strictly restricted to secondary packaging/labeling/storage of already sealed primary DP with valid GMP/Manufacturing License and unchanged labeling text?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, replacing/adding a secondary packaging, labeling, or storage site meeting Conditions 2–3 is a Level III Annual Notification.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level III (Secondary Packaging)',
          filingTier: 'Level III Annual Notification — Secondary Packaging / Labeling Site',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.3.1 (Manufacturers)',
            'Copy of valid CDSCO / State FDA Manufacturing or Packaging License & GMP certificate',
            'Confirmation of cold-chain excursion controls and unchanged primary container',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Manufacture — Replacement of Secondary Packaging/Labelling Site)',
            regulatoryExcerpt:
              'Addition or replacement of a secondary packaging, labelling, storage, or distribution facility meeting Conditions 2–3 with valid GMP status qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q10 (Pharmaceutical Quality System)',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Secondary Site Conditions Not Met)',
          filingTier: 'Level II Notifiable Change — Secondary Packaging Site (Special Conditions)',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.1',
            'Valid GMP certificate & cold-chain packaging validation summary',
            'Updated outer carton artwork/labeling (if layout altered)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Manufacture — Secondary Packaging Site)',
            regulatoryExcerpt:
              'Where secondary packaging site addition alters cold-chain handling or label artwork beyond approved conditions, a Level II Notifiable Change applies.',
            ichReference: 'ICH Q10 & WHO Good Distribution Practices',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the secondary packaging site registered in EudraGMDP with a valid EU GMP certificate / MIA covering secondary packaging and no primary packaging/testing?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.1.a, adding or replacing a secondary packaging site with valid EU GMP/MIA is Type IA_IN (immediate notification).',
        if_yes: {
          classification: 'EMA Type IA_IN (Immediate Notification)',
          subCode: 'EMA B.II.b.1.a',
          filingTier: 'Type IA_IN — Secondary Packaging Site Addition / Replacement',
          severity: 'minor',
          timeline: 'Immediate notification upon implementation (30-day validation)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA_IN Variation eAF & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.3.1 & EudraGMDP / MIA reference',
            'Qualified Person (QP) declaration & SmPC/PL Section 6 (if site listed)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.1.a (Secondary Packaging Site)',
            regulatoryExcerpt:
              'Replacement or addition of a manufacturing site for part or all of the manufacturing process of the finished product: Secondary packaging site is classified as Type IA_IN (Conditions 1–2).',
            ichReference: 'EU GMP Part I & EudraLex Vol. 4',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Prior Notification)',
          subCode: 'EMA B.II.b.1.z (Secondary Site Pending GMP Verification)',
          filingTier: 'Type IB — Secondary Packaging Site (Conditions Not Met)',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter',
            'Manufacturing Authorization (MIA) / GMP inspection certificate & cold-chain qualification',
            'Updated Module 3.2.P.3.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.1.a (Conditions 1–2 Not Met)',
            regulatoryExcerpt:
              'When conditions for Type IA_IN immediate notification (e.g., valid EU GMP/MIA verification) are not met for a secondary packaging site, Type IB applies.',
            ichReference: 'EU GMP Annex 15 & EudraLex Vol. 4',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the secondary packaging/labeling site hold an acceptable FDA CGMP inspectional status with no changes to primary container or approved labeling text?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3 (Sites), adding or replacing a secondary packaging site is reported in the Annual Report (AR); if CGMP status is unverified/lacking, CBE-30/PAS applies.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.3 (Secondary Packaging Site)',
          filingTier: 'Minor Change — Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.3.1 (FEI / DUNS number)',
            'Confirmation of acceptable CGMP status and identical primary container/labeling text',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.P.3 (Secondary Packaging Site)',
            regulatoryExcerpt:
              'Addition or replacement of a secondary packaging/labeling site (where primary container closure integrity is not altered and CGMP status is acceptable) is submitted in the Annual Report.',
            ichReference: '21 CFR 601.12(d) & DSCSA Serialization',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (Pending CGMP or Labeling Change)',
          subCode: '21 CFR 601.12(c) / (b) — Secondary Site Verification',
          filingTier: 'Moderate/Major — CBE-30 or PAS (Unverified CGMP Status)',
          severity: 'moderate',
          timeline: '30 calendar days (CBE-30) or 120 days (PAS if no CGMP history)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30/PAS) & eCTD Module 1.2 Cover Letter',
            'Facility FEI details, CGMP readiness, & packaging validation summary in 3.2.P.3',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)/(b) & Appendix 3.2.P.3 (Facility CGMP Status)',
            regulatoryExcerpt:
              'When a packaging site lacks an acceptable CGMP inspectional status for the type of operation or alters labeling beyond minor editorial updates, CBE-30 or PAS is required.',
            ichReference: '21 CFR Part 211 & 21 CFR 601.12',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.1.b',
    code: 'B.II.b.1.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition or replacement of a primary packaging site for Drug Product (non-sterile vs. sterile biologicals)',
    description:
      'Addition or replacement of a facility performing primary packaging operations—such as loading/assembling pre-filled syringes, cartridges into autoinjectors, or primary container sealing—distinguishing non-sterile device assembly from sterile/aseptic primary packaging.',
    keywords: [
      'B.II.b.1.b',
      'primary packaging site',
      'device assembly',
      'autoinjector assembly',
      'primary packager',
      'sterile primary packaging',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Distinguish post-fill mechanical autoinjector assembly (already sealed sterile PFS) from open aseptic syringe/vial stoppering.',
      'Recombinant Protein': 'Verify plunger-stopper movement does not compromise container closure integrity (CCI) during device assembly.',
      Vaccine: 'Confirm cold-chain residence time and mechanical agitation limits during high-speed primary labeling/assembly.',
      'Cell & Gene Therapy': 'Cryo-bag or vial primary overwrap sealing at ultra-low temperature requires validated seal strength.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the operation strictly post-seal non-sterile primary assembly/overwrapping (with no exposure of sterile drug product) at an already DCGI-licensed facility?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, primary packaging of sterile biologicals involving open product or aseptic sealing is a Level I Supplement; post-seal assembly/suite replacement meeting Conditions 1–3,6–7 is Level II.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Non-Sterile Primary Assembly)',
          filingTier: 'Level II Notifiable Change — Post-Seal Primary Packaging Site',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.1',
            'Container Closure Integrity (CCI) & functional device verification after assembly (3 lots)',
            'Valid GMP certificate and thermal excursion / hold-time justification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Manufacture — Primary Packaging Site / Suite)',
            regulatoryExcerpt:
              'Primary packaging operations limited to post-seal assembly without aseptic exposure at a GMP-qualified facility may be submitted as a Level II Notifiable Change.',
            ichReference: 'ICH Q10 & USP <1207> CCI',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Sterile Primary Packaging)',
          filingTier: 'Level I Supplement — Sterile DP Primary Packaging Facility',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.3.1 / 3.2.P.3.5',
            'Media fill / aseptic process simulation, CCI validation, & 3-lot DP validation',
            'ICH Q5E comparability & stability data (3 months accelerated + real-time)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Replacement or Addition of Sterile DP Facility)',
            regulatoryExcerpt:
              'Addition or replacement of a facility performing primary packaging of a sterile biological drug product requires a Level I Supplement with full aseptic/CCI validation.',
            ichReference: 'ICH Q5E & PIC/S GMP Annex 1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the finished product strictly NON-sterile AND NON-biological (note: parenteral biologics fail this gate and classify under B.II.b.1.c)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.1.b, Type IA_IN applies ONLY to non-sterile, non-biological products (Conditions 1–5). For sterile biologicals, primary packaging/sterile assembly falls under B.II.b.1.c (Type II) unless purely secondary/device assembly of sealed PFS.',
        if_yes: {
          classification: 'EMA Type IA_IN (Non-Sterile / Non-Biological Only)',
          subCode: 'EMA B.II.b.1.b (Conditions 1–5)',
          filingTier: 'Type IA_IN — Primary Packaging Site (Non-Sterile Only)',
          severity: 'minor',
          timeline: 'Immediate notification (30-day validation)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA_IN Variation eAF & Module 1.0 Cover Letter',
            'EudraGMDP / MIA verification & updated Module 3.2.P.3.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.1.b (Primary Packaging Site — Non-Sterile)',
            regulatoryExcerpt:
              'B.II.b.1.b (Type IA_IN) explicitly excludes sterile products and biological/immunological products (Condition 3–4).',
            ichReference: 'EU GMP Part I',
          },
        },
        if_no: {
          classification: 'EMA Type II (Sterile / Biological Product)',
          subCode: 'EMA B.II.b.1.c (Biological / Sterile Primary Packaging)',
          filingTier: 'Type II — Primary Packaging Site for Biological / Sterile DP',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Quality Overall Summary (Module 2.3)',
            'Valid EU GMP / MIA authorization for sterile biological manufacturing/primary packaging',
            'Process validation (3 lots), CCI / device assembly validation, & ICH Q5E comparability',
            'Comparative stability commitment (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.1.b Condition 3–4 & B.II.b.1.c',
            regulatoryExcerpt:
              'Because biological and sterile medicinal products are excluded from B.II.b.1.b, a primary packaging site for a sterile biological DP requires a Type II variation under B.II.b.1.c.',
            ichReference: 'EU GMP Annex 1 & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the primary packaging site an existing approved/CGMP-compliant packaging location performing ONLY post-seal labeling/assembly (with no aseptic filling or product contact)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3 (Sites), primary packaging of sterile/aseptic DP or a site without acceptable CGMP status is PAS, whereas CBE-30/CBE-0 applies to qualified post-seal packaging sites with acceptable CGMP history.',
        if_yes: {
          classification: 'USFDA CBE-30 (or CBE-0 if Existing Packaging Facility)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.3 (Primary Packaging Site — Acceptable CGMP)',
          filingTier: 'Moderate Change — CBE-30 (Qualified Primary Packaging Site)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period (or immediate CBE-0 under 601.12(c)(5) if existing)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.1 (FEI) & acceptable FDA CGMP inspection status confirmation',
            'CCI & device functional testing summary confirming unchanged sealed DP quality',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.3 (Primary Packaging Site with CGMP History)',
            regulatoryExcerpt:
              'Addition or replacement of a primary packaging site with acceptable CGMP status for post-seal operations may be filed as CBE-30 (or CBE-0 under 601.12(c)(5) for an existing approved location).',
            ichReference: '21 CFR 601.12(c) & USP <1207>',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3 (Primary Packaging — Sterile / No CGMP)',
          filingTier: 'Major Change — PAS (Sterile Primary Packaging or Unverified CGMP)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Pre-Approval Inspection (PAI) readiness package & Module 3.2.P.3.5 process validation',
            'Container Closure Integrity (CCI), media fill (if open sterile), & stability data (3 lots)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3 (Primary Packaging / Aseptic Site)',
            regulatoryExcerpt:
              'Primary packaging of sterile biologicals involving product exposure/stoppering or at a facility without acceptable CGMP inspectional history requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR Part 211 & FDA Sterile Drug Products Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.1.c',
    code: 'B.II.b.1.c',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition or replacement of a sterile/aseptic DP fill-finish or lyophilization manufacturing site',
    description:
      'Addition or replacement of a sterile manufacturing facility responsible for formulation compounding, sterile filtration, aseptic vial/syringe/cartridge filling, stoppering, capping, or lyophilization of a biological Drug Product.',
    keywords: [
      'B.II.b.1.c',
      'fill-finish site',
      'fill finish',
      'aseptic site',
      'lyophilization site',
      'dp manufacturing site',
      'sterile manufacturing site',
      'cmo fill finish',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Assess shear stress during transfer/pumping, silicone oil / tungsten extractables (if PFS), and sub-visible particulate comparability.',
      'Recombinant Protein': 'Verify freeze-drying cake appearance, residual moisture, and reconstitution profile at the new lyophilization site.',
      Vaccine: 'Adjuvanted vaccines require uniform mixing/suspension homogeneity validation across the filling run.',
      'Cell & Gene Therapy': 'Closed-system aseptic filling at sub-zero or rapid-cryopreservation rates demands full post-thaw viability & potency PPQ.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change ONLY adding an identical formulation/filling suite within an ALREADY DCGI-approved DP facility (same company, equipment, & SOPs)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, adding/replacing a different DP manufacturing facility is a Level I Supplement; adding/replacing an identical formulation/filling suite at the same approved facility (Cond 1–3,6–7) is Level II.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Identical Suite at Approved Facility)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Identical Suite)',
          filingTier: 'Level II Notifiable Change — Additional Identical Filling Suite',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.1 / 3.2.P.3.5',
            'Media fill (aseptic process simulation, 3 consecutive runs) & isolator/RABS qualification',
            'Comparative batch analysis (3 PPQ lots) & ICH Q5E CQA comparability',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Addition of Identical Formulation/Filling Suite at Approved Facility)',
            regulatoryExcerpt:
              'Addition of an identical formulation/filling suite within an already DCGI-approved biological DP facility meeting Conditions 1–3 and 6–7 may be filed as a Level II Notifiable Change.',
            ichReference: 'ICH Q5E & PIC/S Annex 1',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (New DP Facility)',
          filingTier: 'Level I Supplement — New / Replacement Sterile DP Fill-Finish Facility',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (DCGI GMP / Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & full Module 3.2.P.3 rewrite for new DP site',
            'Valid Manufacturing License / WHO-GMP / COPP & site master file',
            'Aseptic media fill validation, sterile filtration validation, & 3 commercial-scale PPQ lots',
            'ICH Q5E comparability & 3-month accelerated + real-time stability studies (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Replacement or Addition of DP Manufacturing Facility)',
            regulatoryExcerpt:
              'Replacement or addition of a biological Drug Product fill-finish or lyophilization manufacturing facility has substantial potential to impact sterility and quality, requiring a Level I Supplement.',
            ichReference: 'ICH Q5E, ICH Q5C & Schedule M / PIC/S Annex 1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is this sterile fill-finish site transfer explicitly covered by an EMA-approved Post-Approval Change Management Protocol (PACMP)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.1.c, adding or replacing a manufacturing site for a biological/immunological FP is Type II; an approved PACMP (B.II.g.5.c) steps down the implementation step to Type IB.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Implementation)',
          subCode: 'EMA B.II.g.5.c (under B.II.b.1.c)',
          filingTier: 'Type IB — Fill-Finish Site Transfer via Approved PACMP',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter referencing approved PACMP',
            'EU GMP / MIA certificate (EudraGMDP) & QP declaration',
            'Protocol verification report (3 PPQ lots, media fills, & ICH Q5E comparability)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.b.1.c',
            regulatoryExcerpt:
              'Implementation of a biological DP site change under an approved PACMP meeting all predefined criteria is classified as Type IB.',
            ichReference: 'ICH Q12 & EU GMP Annex 1',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.1.c',
          filingTier: 'Type II — Biological / Sterile DP Manufacturing Site',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II, Quality Overall Summary (Module 2.3), & QP Declaration',
            'Valid EU GMP / MIA authorization in EudraGMDP for sterile biological fill-finish',
            'Module 3.2.P.3.5 process validation, aseptic media fill, & CCI validation',
            'ICH Q5E analytical comparability (3 batches) & ICH Q5C stability data (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.1.c (Manufacturing Site for Biological/Immunological FP)',
            regulatoryExcerpt:
              'Site changes for a biological/immunological medicinal product or sterile aseptic finished product manufacturing site (fill-finish/lyophilization) are classified as Type II.',
            ichReference: 'EU GMP Annex 1, ICH Q5E & ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the sterile fill-finish site transfer executed under an FDA-approved Comparability Protocol (21 CFR 601.12(e)) designating CBE-30 reporting?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3 (Sites), adding or replacing a sterile DP fill-finish facility always requires a PAS unless an approved CP explicitly permits CBE-30.',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — DP Site',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter citing approved CP',
            'Facility FEI & acceptable FDA CGMP inspection status verification',
            'Comparability report (3 PPQ lots, aseptic validation, & ICH Q5E data) per CP',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.3 (DP Manufacturing Site)',
            regulatoryExcerpt:
              'Where an FDA-approved Comparability Protocol establishes reduced reporting for a DP site transfer with acceptable CGMP status, CBE-30 may be used upon meeting all criteria.',
            ichReference: 'ICH Q12 & 21 CFR 601.12(e)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3 (New DP Facility)',
          filingTier: 'Major Change — PAS (Sterile Fill-Finish / Lyophilization Facility)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (PAI & Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.1 (FEI), 3.2.P.3.3, and 3.2.P.3.5 aseptic/lyophilization validation',
            'Media fill runs, sterilizing filter validation, & CCI qualification',
            'ICH Q5E comparability (3 lots) & real-time/accelerated stability (3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3 (Addition/Replacement of DP Facility)',
            regulatoryExcerpt:
              'Addition or replacement of a facility performing sterile Drug Product manufacturing, aseptic filling, or lyophilization requires a Prior Approval Supplement (PAS).',
            ichReference: 'FDA Aseptic Processing Guidance (2004) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.2.a',
    code: 'B.II.b.2.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition or replacement of DP Quality Control (QC) release or stability testing site',
    description:
      'Addition or replacement of a Quality Control laboratory responsible for DP batch release or stability testing—distinguishing physico-chemical/compendial testing (appearance, pH, osmolality, particulate matter) from biological/immunochemical/sterility/endotoxin assays.',
    keywords: [
      'B.II.b.2.a',
      'B.II.b.2.b',
      'dp qc site',
      'release testing site',
      'stability testing site',
      'quality control laboratory',
      'method transfer site',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Differentiate compendial tests (pH, sub-visible particles) from cell-based ADCC/CDC potency or glycan mapping.',
      'Recombinant Protein': 'Method transfer across QC sites requires co-validation / bridging per USP <1224> and ICH Q2(R2).',
      Vaccine: 'Sterility, pyrogen/MAT, and in vivo/in vitro antigen potency sites attract strict regulatory scrutiny.',
      'Cell & Gene Therapy': 'Rapid sterility, mycoplasma (PCR), RCL/RCR, and flow-cytometry potency testing sites require complete transfer validation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the transfer strictly for a pharmacopoeial test OR moving within the same company (under identical QA/QC oversight) with completed method transfer?',
        conditionTooltip:
          'Under CDSCO Section 4.2.4, transferring a pharmacopoeial test or transferring within the same company (same QA/QC) is Annual Notification (Level III); transferring a non-pharmacopoeial/biological assay to a new company is Notifiable Change (Level II).',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level III (DP QC Transfer)',
          filingTier: 'Level III Annual Notification — Pharmacopoeial / Intra-Company QC Site',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.3.1 / 3.2.P.5',
            'Method verification / transfer report (USP <1224> / <1225>) on file',
            'Valid GLP/GMP laboratory certification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Control of DP — Transfer of QC Testing Site)',
            regulatoryExcerpt:
              'Transfer of pharmacopoeial assays or QC testing to another facility within the same company under identical QA/QC governance qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q2(R2) & WHO Good Practices for QC Labs',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.4 / Level II (Non-Pharmacopoeial Contract QC Site)',
          filingTier: 'Level II Notifiable Change — External Contract Biological QC Site',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.1 / 3.2.P.5.3',
            'Comparative inter-laboratory method transfer protocol & report (3 lots)',
            'Contract lab GMP/GLP license and Quality Technical Agreement summary',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.4 (Non-Pharmacopoeial Assay Transfer to New Company)',
            regulatoryExcerpt:
              'Transferring an in-house non-pharmacopoeial or biological potency/CQA release assay to an external contract laboratory requires a Level II Notifiable Change.',
            ichReference: 'ICH Q2(R2) & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the QC testing site strictly limited to physico-chemical/compendial DP tests (NO biological, immunological, or immunochemical methods)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, B.II.b.2.a (non-biological QC site) is Type IA, whereas B.II.b.2.b (biological/immunological/immunochemical testing site) is Type II.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.b.2.a',
          filingTier: 'Type IA — Physico-Chemical DP Quality Control Site',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.3.1 & EudraGMDP GMP compliance verification',
            'Successful analytical method transfer report on file',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.2.a (Replacement/Addition of Site Where Batch Control Takes Place)',
            regulatoryExcerpt:
              'Addition or replacement of a site where batch control/testing takes place for non-biological/physico-chemical tests with successful method transfer is classified as Type IA.',
            ichReference: 'EU GMP Part I Chapter 6 & ICH Q2(R2)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Biological / Immunochemical Testing Site)',
          subCode: 'EMA B.II.b.2.b',
          filingTier: 'Type II — Biological / Immunological DP QC Testing Site',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Module 2.3 QOS',
            'Inter-laboratory method transfer / co-validation report for biological potency/CQA methods',
            'EudraGMDP / EU GMP certificate for biological testing & updated Module 3.2.P.3.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.2.b (Biological/Immunological/Immunochemical Methods)',
            regulatoryExcerpt:
              'Replacement or addition of a site where batch control/testing takes place for a biological medicinal product using biological, immunological, or immunochemical methods is Type II.',
            ichReference: 'ICH Q2(R2) & EU GMP Annex 15',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the testing transfer strictly for In-Process Control (IPC) testing OR moving within an existing approved site (vs. a new external release/stability lab)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.5, adding a new release/stability testing site is PAS; moving within an existing site is CBE-30; IPC testing site is Annual Report.',
        if_yes: {
          classification: 'USFDA CBE-30 (Same Approved Site) / Annual Report (IPC Lab Only)',
          subCode: '21 CFR 601.12(c) / (d) — Appendix 3.2.P.5 (QC Location)',
          filingTier: 'Moderate/Minor — CBE-30 (Existing Site) or AR (IPC Lab Only)',
          severity: 'moderate',
          timeline: '30 calendar days (CBE-30) / Annual Report (IPC only)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) or Annual Report CMC summary',
            'Method transfer / verification report & updated Module 3.2.P.3.1',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)/(d) & Appendix 3.2.P.5 (Testing Laboratory Location)',
            regulatoryExcerpt:
              'Moving release/stability testing within an existing approved facility is CBE-30, while changing an In-Process Control (IPC) testing site may be reported in the Annual Report.',
            ichReference: 'USP <1224> (Transfer of Analytical Procedures)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.5 (New Release/Stability Lab)',
          filingTier: 'Major Change — PAS (New DP Release / Stability Testing Facility)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.1 (FEI) & acceptable CGMP inspection status of new QC lab',
            'Full analytical method transfer & comparative lot testing report (USP <1224>)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.5 (New Release/Stability Testing Lab)',
            regulatoryExcerpt:
              'Addition or replacement of a quality control release or stability testing laboratory at a new geographic location requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & USP <1224>',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.2.c',
    code: 'B.II.b.2.c',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change to importer, DP batch release arrangements, or Qualified Person (QP) certification site',
    description:
      'Addition, replacement, or modification of the importer, EU Qualified Person (QP) batch certification site, or domestic release entity for Drug Product—distinguishing administrative batch release without testing from release including biological batch control.',
    keywords: [
      'B.II.b.2.c',
      'B.II.b.2.c.1',
      'B.II.b.2.c.3',
      'importer',
      'batch release',
      'qp certification',
      'qualified person',
      'batch release site',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Confirm EU OCABR exemption / import testing obligations and cold-chain temperature-logger review SOPs at the release site.',
      'Recombinant Protein': 'Ensure Quality Technical Agreement defines batch record review and stability program responsibility.',
      Vaccine: 'Batch release of vaccines in EU/India often mandates Official Control Authority Batch Release (OCABR / CDL Kasauli) coordination.',
      'Cell & Gene Therapy': 'QP certification for autologous/allogeneic ATMPs requires chain-of-identity and apheresis/infusion release verification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the importer / batch release change keep the overseas DP manufacturing site, Form 41/10 import specifications, and CDL Kasauli / NIB batch release testing unchanged?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2 and Drugs Rules, changing an Indian importer/authorized agent or adding an authorized release entity without changing manufacturing requires Level II Notifiable Change or Form 10 amendment.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Import / Release Arrangement)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Importer / Release Arrangement)',
          filingTier: 'Level II Notifiable Change — Authorized Importer / Release Update',
          severity: 'moderate',
          timeline: '15–30 calendar days (Import License / Form 10 Endorsement)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / Form 8-10 amendment application & updated Module 1 / 3.2.P.3.1',
            'Power of Attorney / Quality Technical Agreement & Wholesale License of importer',
            'Cold-chain storage & distribution validation summary',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 & Drugs Rules 1945 (Import & Batch Release)',
            regulatoryExcerpt:
              'Changes to authorized importer or batch release arrangements without altering manufacturing or analytical testing sites are handled via Notifiable Change / Import License endorsement.',
            ichReference: 'ICH Q10 & CDSCO Import Registration Guidelines',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Release + New Testing / Manufacturing)',
          subCode: 'CDSCO Sec. 4.2.2 & 4.2.4 / Level I Supplement',
          filingTier: 'Level I Supplement — Importer + Biological Control Transfer',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Level I Supplement & complete Module 3.2.P.3.1 / 3.2.P.5 update',
            'Method transfer & CDL/NIB batch release coordination documentation',
            'Updated Import Registration Certificate (Form 41) & License (Form 10)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 & Section 4.2.4 (Batch Release with Control Testing)',
            regulatoryExcerpt:
              'Batch release site changes accompanied by transfer of biological release testing or manufacturing responsibilities require a Level I Supplement.',
            ichReference: 'ICH Q10 & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the importer / batch certification site perform ONLY batch release (QP certification) WITHOUT performing batch control / biological testing?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.2.c.1, adding/replacing an importer or batch release site NOT including batch control/testing is Type IA_IN (Cond 1,2,5); B.II.b.2.c.3 (including biological/immunological testing) is Type II.',
        if_yes: {
          classification: 'EMA Type IA_IN (Immediate Notification)',
          subCode: 'EMA B.II.b.2.c.1',
          filingTier: 'Type IA_IN — Importer / QP Batch Release (Without Batch Testing)',
          severity: 'minor',
          timeline: 'Immediate notification upon implementation (30-day validation)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA_IN Variation eAF & Module 1.0 Cover Letter',
            'Valid EU MIA (Manufacturing & Importation Authorization) & EudraGMDP entry',
            'Updated SmPC Annex II.B, Package Leaflet, & Module 3.2.P.3.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.2.c.1 (Batch Release Not Including Control/Testing)',
            regulatoryExcerpt:
              'Replacement or addition of a site responsible for importation and/or batch release NOT including batch control/testing is classified as Type IA_IN (Conditions 1, 2, 5).',
            ichReference: 'EU GMP Annex 16 (Certification by a Qualified Person)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.2.c.3',
          filingTier: 'Type II — Batch Release Including Biological / Immunological Testing',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II, Quality Overall Summary (Module 2.3), & QP Declaration',
            'Valid EU MIA covering importation, biological testing, & QP batch release',
            'Analytical method transfer reports for biological/immunological release tests',
            'Updated Annex II.B, Package Leaflet, & Module 3.2.P.3.1',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.2.c.3 (Batch Release Including Biological Control)',
            regulatoryExcerpt:
              'Replacement or addition of a manufacturer responsible for importation and/or batch release that includes batch control/testing for a biological/immunological product is Type II.',
            ichReference: 'EU GMP Annex 16 & ICH Q2(R2)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change solely an administrative US agent / importer logistics update with zero change to the physical testing, packaging, or release QA entity?',
        conditionTooltip:
          'Under 21 CFR 601.12, pure US agent/importer logistics updates without changing manufacturing/QC release sites are Annual Report; shifting final QA batch release/testing control to a new site requires CBE-30 or PAS.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Administrative Importer Update',
          filingTier: 'Minor Change — Annual Report (Importer Logistics Only)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report administrative update & revised Module 1.2 / 3.2.P.3.1',
            'Updated US Agent authorization & cold-chain import verification summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) (Administrative / Distribution Logistics)',
            regulatoryExcerpt:
              'Changes to distribution/importation logistics that do not alter approved manufacturing, packaging, or release testing facilities are documented in the Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q10',
          },
        },
        if_no: {
          classification: 'USFDA PAS / CBE-30 (Release QA / Testing Transfer)',
          subCode: '21 CFR 601.12(b)/(c) — Batch Release Responsibility Transfer',
          filingTier: 'Major/Moderate — PAS (if New QC Lab) or CBE-30 (QA Release Governance)',
          severity: 'prior_approval',
          timeline: '120–180 days (PAS if testing moves) / 30 days (CBE-30 if QA review only)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.1 (FEI), Quality Agreement, & method transfer (if testing included)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.5 (Release Authority / Testing)',
            regulatoryExcerpt:
              'Transferring final batch release testing or Quality Unit release disposition to a new facility has substantial or moderate quality impact and requires a PAS (if testing moves) or CBE-30.',
            ichReference: '21 CFR 211.22 & ICH Q10',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.3.a',
    code: 'B.II.b.3.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in DP compounding/formulation vessel, mixing parameters, or non-sterile process step',
    description:
      'Modification of Drug Product compounding vessel geometry/material (e.g., stainless steel to single-use mixing bag), impeller speed/mixing time, pH/buffer adjustment sequence, or thawing parameters prior to sterile filtration.',
    keywords: [
      'B.II.b.3.a',
      'compounding vessel',
      'formulation vessel',
      'mixing parameters',
      'single-use mixer',
      'thawing',
      'mixing speed',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Single-use compounding bags require extractables/leachables (BPOG/USP <665>) and shear-induced aggregation checks.',
      'Recombinant Protein': 'Verify temperature control during DS thawing and compounding to prevent precipitation or oxidation.',
      Vaccine: 'For adjuvanted vaccines, mixing energy and order of addition directly control particle size and antigen adsorption.',
      'Cell & Gene Therapy': 'Shear rate and residence time in formulation manifolds directly impact viral vector titer and cell viability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly a minor compounding parameter adjustment or like-for-like mixing vessel swap within previously validated Design Space / PARs with unchanged product-contact polymer?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, minor equipment/parameter updates within approved operating ranges are Annual Notification / Notifiable Change; new product-contact equipment or parameter shifts outside PAR require Level II / Level I.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Compounding Equipment / Parameters)',
          filingTier: 'Level II Notifiable Change — Validated Compounding Range / Like-for-Like Vessel',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.3 / 3.2.P.3.5',
            'Mixing homogeneity validation & extractables assessment (if single-use film changed)',
            'Batch analysis (3 lots) confirming unchanged CQAs & ICH Q5E comparability',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Manufacture — Formulation / Compounding Equipment & Process)',
            regulatoryExcerpt:
              'Addition of product-contact compounding equipment or adjustment of mixing parameters within validated limits requires a Level II Notifiable Change with mixing validation.',
            ichReference: 'ICH Q8(R2) & ICH Q5E',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Outside Validated Compounding Range)',
          filingTier: 'Level I Supplement — Substantial Compounding Process / Contact Change',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.3.3 / 3.2.P.3.5',
            'Full mixing/homogeneity validation, extractables/leachables study (USP <665>), & 3 PPQ lots',
            'ICH Q5E analytical comparability & 3-month accelerated/real-time stability data',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Substantial DP Manufacturing Process Change)',
            regulatoryExcerpt:
              'Compounding process or mixing parameter changes outside validated Proven Acceptable Ranges (PARs) with potential to affect homogeneity or aggregation require a Level I Supplement.',
            ichReference: 'ICH Q5E & ICH Q8(R2)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the compounding modification strictly a minor adjustment within previously validated parameters shown to have no impact on biological CQAs or stability (Conditions 1–7 of B.II.b.3.a)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.3.a, minor process changes meeting Conditions 1–7 are Type IA (if non-biological/non-critical); for biological products requiring comparability, B.II.b.3.b (Type II) applies unless covered by PACMP.',
        if_yes: {
          classification: 'EMA Type IA / Type IB (Minor Within Validated Range)',
          subCode: 'EMA B.II.b.3.a (Conditions 1–7) / B.II.b.3.z (IB)',
          filingTier: 'Type IA (Validated Non-Critical) or Type IB (Biological Confirmation)',
          severity: 'minor',
          timeline: 'Notify within 12 months (Type IA) / 30 calendar days (Type IB)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation eAF & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.3.3 & engineering/mixing equivalence verification',
            'Comparative batch analysis (2–3 batches)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3.a (Minor Change in Manufacturing Process)',
            regulatoryExcerpt:
              'Minor change in the manufacturing process of the finished product (e.g., mixing time/speed within validated limits where process is previously shown not to affect quality) is Type IA under Conditions 1–7.',
            ichReference: 'ICH Q8(R2) & EU GMP Annex 15',
          },
        },
        if_no: {
          classification: 'EMA Type II (Substantial Process Change / Biological Comparability)',
          subCode: 'EMA B.II.b.3.b',
          filingTier: 'Type II — Substantial Compounding / Process Change (Biological)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Quality Overall Summary (Module 2.3)',
            'Updated Module 3.2.P.3.3 / 3.2.P.3.5 process validation & extractables/leachables',
            'ICH Q5E analytical comparability & ICH Q5C stability data (3 batches)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3.b (Substantial Changes in Manufacturing Process)',
            regulatoryExcerpt:
              'Substantial changes to the manufacturing process of a biological finished product likely to have a significant impact on quality, safety, or efficacy (requiring comparability) are Type II.',
            ichReference: 'ICH Q5E & EMA Biologicals Guideline',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change limited to replacing a compounding vessel with similar/same-design equipment without changing operating parameters, contact polymer, or aseptic assurance?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3 / 3.2.P.8, using similar non-identical equipment not affecting methodology/parameters is CBE-30 (or AR if identical), whereas changing process parameters outside validated range is PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.3 (Similar Compounding Equipment)',
          filingTier: 'Moderate Change — CBE-30 (Equipment Swap / Unchanged Parameters)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Engineering IQ/OQ/PQ, mixing homogeneity, & extractables comparison in 3.2.P.3',
            'Batch release testing confirming unchanged CQAs',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.3 / Equipment (Similar Non-Identical)',
            regulatoryExcerpt:
              'Using similar non-identical compounding equipment that does not alter process methodology, validated operating parameters, or product-contact compatibility may be filed as CBE-30.',
            ichReference: 'ICH Q8(R2) & FDA Process Validation Guidance',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3 (Process Parameter Change)',
          filingTier: 'Major Change — PAS (Modified Compounding Parameters / New Unit Op)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.3, 3.2.P.3.5 PPQ report, & extractables/leachables (if new contact material)',
            'ICH Q5E comparability & comparative stability (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3 (Operating Parameters Outside Validated Range)',
            regulatoryExcerpt:
              'Changing DP compounding unit operations or critical mixing parameters outside the approved validated operating range requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & FDA Process Validation Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.3.b',
    code: 'B.II.b.3.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in sterile filtration membrane, aseptic filling line, or isolator filling speed',
    description:
      'Change in sterilizing-grade 0.22 µm filtration membrane material/supplier/surface area, introduction of an alternate aseptic filling line (RABS/isolator), or modification of aseptic filling speed / line configuration impacting sterility assurance.',
    keywords: [
      'B.II.b.3.b',
      'sterile filtration',
      '0.22 micron filter',
      'aseptic filling line',
      'isolator',
      'rabs',
      'filling speed',
      'filter membrane',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Validate protein adsorption onto new filter membrane (PES vs. PVDF), bubble-point/diffusion integrity limits, and pump shear at higher fill speeds.',
      'Recombinant Protein': 'Assess filter flush volume, surfactant binding losses on sterilizing membranes, and fill-weight accuracy.',
      Vaccine: 'For large viral vectors/VLPs/adjuvants, 0.22 µm filter retention and clogging require pressure/flux revalidation.',
      'Cell & Gene Therapy': 'Viral vectors (AAV/LVV) are shear- and filter-binding-sensitive; verify vector genome recovery across new membranes.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly a like-for-like 0.22 µm filter supplier/redundant filter update (identical membrane polymer, pore size, & sterile process) at the same approved line?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, changing sterile filtration membrane chemistry, filling line, or aseptic conditions affecting sterility assurance requires a Level I Supplement (or Level II if identical validated suite/filter polymer).',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Identical Polymer / Line Validation)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Sterile Filter / Line Parameters)',
          filingTier: 'Level II Notifiable Change — Same Polymer Filter / Validated Speed Band',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.3 / 3.2.P.3.5',
            'Bacterial retention study (ASTM F838), bubble-point verification, & extractables review',
            'Fill-weight precision & media fill bracketing verification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Manufacture — Sterile Filtration / Filling Suite)',
            regulatoryExcerpt:
              'Replacement of sterile filtration supplier with identical membrane chemistry and validated integrity limits, or filling speed adjustments bracketed by media fills, is a Level II Notifiable Change.',
            ichReference: 'PIC/S Annex 1 & PDA TR No. 26',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Sterility Assurance / Aseptic Line)',
          filingTier: 'Level I Supplement — New Sterile Membrane Polymer or Aseptic Filling Line',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.3.3 / 3.2.P.3.5',
            'Full filter validation (B. diminuta retention, compatibility, extractables/leachables, adsorption)',
            '3 consecutive aseptic process simulations (media fills) & 3 PPQ lots with ICH Q5E comparability',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Change Impacting Sterility Assurance / Aseptic Processing)',
            regulatoryExcerpt:
              'Changing sterilizing filter membrane material, pore architecture, or introducing a new/modified aseptic filling line directly impacts sterility assurance and requires a Level I Supplement.',
            ichReference: 'PIC/S Annex 1, ICH Q5E & PDA TR 26',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the sterile filtration or aseptic line adjustment pre-agreed under an approved EMA PACMP (with zero change to sterility assurance level)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.3.b, any substantial change to sterile filtration or aseptic processing of a biological product is Type II (unless executed under PACMP B.II.g.5.c).',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Implementation)',
          subCode: 'EMA B.II.g.5.c (under B.II.b.3.b)',
          filingTier: 'Type IB — Aseptic / Filtration Step via Approved PACMP',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter referencing PACMP',
            'Sterilizing filter validation / media fill report meeting pre-agreed PACMP criteria',
            'Updated Module 3.2.P.3.3 / 3.2.P.3.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.b.3.b',
            regulatoryExcerpt:
              'Execution of a pre-approved PACMP for aseptic process or sterile filtration updates meeting all protocol criteria is Type IB.',
            ichReference: 'ICH Q12 & EU GMP Annex 1',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.3.b',
          filingTier: 'Type II — Sterile Filtration / Aseptic Filling Change (Biological)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Quality Overall Summary (Module 2.3)',
            'Complete sterilizing filter validation (EMA Guideline on Sterilisation) & media fill runs',
            'ICH Q5E comparability (protein adsorption, particles, potency) & ICH Q5C stability data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3.b (Sterilisation / Aseptic Processing Changes)',
            regulatoryExcerpt:
              'Substantial changes to the manufacturing process of a finished product, including changes in sterile filtration or aseptic filling lines/speeds for biologicals, are Type II.',
            ichReference: 'EU GMP Annex 1 (2022) & EMA Sterilisation Guideline',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change strictly changing the sterilizing filter SUPPLIER (same polymer material, pore size, dimensions, & method) OR adding an alternate filling line already approved at the same site for other BLA products?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3 / Equipment & Aseptic Processing, changing filter supplier (same material/dimensions) or using an already-approved alternate filling line is CBE-30; changing filter membrane material/dimensions or modifying aseptic line sterility assurance is PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.3 (Filter Supplier / Approved Alternate Line)',
          filingTier: 'Moderate Change — CBE-30 (Same-Material Filter or Approved Line)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Filter validation (same polymer/dimensions) or media fill / line qualification summary',
            'Updated Module 3.2.P.3.3 & 3.2.P.3.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.3 (Aseptic Processing & Sterilizing Filter)',
            regulatoryExcerpt:
              'Changing a sterilizing filter supplier with identical membrane material/dimensions/method, or transferring to an alternate filling line already approved at the site with equivalent aseptic controls, is CBE-30.',
            ichReference: '21 CFR 601.12(c) & FDA Sterile Drug Products Guidance',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b)(2)(vi) / Appendix 3.2.P.3 (Aseptic / Filter Membrane Change)',
          filingTier: 'Major Change — PAS (Filter Material / New or Modified Aseptic Line)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Full bacterial retention, extractables, compatibility, & protein adsorption filter validation',
            '3 consecutive aseptic media fill runs, smoke studies, & 3 PPQ lots with ICH Q5E data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b)(2)(vi) & Appendix 3.2.P.3 (Aseptic Processing / Filter Material)',
            regulatoryExcerpt:
              'Changing sterilizing filter membrane material or dimensions, or modifying an aseptic filling line/isolator speed in a manner that may affect sterility assurance, requires a Prior Approval Supplement (PAS).',
            ichReference: 'FDA Aseptic Processing Guidance (2004) & ICH Q5E',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.3.c',
    code: 'B.II.b.3.c',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in lyophilization (freeze-drying) cycle parameters or lyophilizer equipment',
    description:
      'Modification of lyophilization cycle parameters (freezing ramp, annealing temperature, primary/secondary drying shelf temperatures, chamber vacuum pressure) or replacement/addition of a freeze-dryer (lyophilizer) chamber or shelf loading pattern.',
    keywords: [
      'B.II.b.3.c',
      'lyophilization',
      'freeze drying',
      'lyophilizer',
      'freeze dryer',
      'lyo cycle',
      'residual moisture',
      'annealing',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Verify cake morphology, reconstitution time, residual moisture (<1–2%), glass transition (Tg\'), and aggregation stability.',
      'Recombinant Protein': 'Assess freeze-concentration pH shifts and primary drying ice-sublimation stress on tertiary structure.',
      Vaccine: 'Live-attenuated or mRNA-LNP vaccines are highly sensitive to residual moisture and secondary drying temperature.',
      'Cell & Gene Therapy': 'Lyophilized viral vectors or ancillary reagents require full post-reconstitution infectious titer verification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the change strictly adding an identical backup lyophilizer (same model/capacity/cycle parameters, dedicated to product) at the approved facility?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, adding new product-contact critical equipment (such as a lyophilizer) or converting dedicated->shared is Level II Notifiable Change if cycle/CQAs remain identical; altering lyo cycle parameters requires Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Identical Lyophilizer Addition)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (New Lyophilizer — Same Cycle)',
          filingTier: 'Level II Notifiable Change — Additional Identical Lyophilizer',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.3 / 3.2.P.3.5',
            'Lyophilizer SIP/CIP, shelf-temperature mapping, & 3-lot validation (residual moisture, cake, reconstitution)',
            'ICH Q5E comparability & stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Addition of Critical Equipment — Lyophilizer)',
            regulatoryExcerpt:
              'Addition of new critical equipment (such as a lyophilizer) or transition from dedicated to shared lyophilizer with unchanged cycle parameters is a Level II Notifiable Change.',
            ichReference: 'ICH Q5E & PIC/S Annex 1',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Lyo Cycle / Non-Identical Equipment)',
          filingTier: 'Level I Supplement — Modified Lyophilization Cycle / New Equipment',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.2.3 / 3.2.P.3.5',
            'Thermal characterization (Tg\'/Tc), cycle development, SIP/vial-stoppering validation, & 3 PPQ lots',
            'ICH Q5E comparability (residual moisture, aggregation, potency) & 3-month accelerated + real-time stability',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Change in Lyophilization Cycle Parameters)',
            regulatoryExcerpt:
              'Modifying lyophilization cycle parameters (shelf temperature, vacuum, primary/secondary drying duration) alters thermal stress and residual moisture, requiring a Level I Supplement.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the lyophilization cycle or lyophilizer equipment update implemented under an approved EMA PACMP with predefined residual moisture & CQA limits?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.3.b/c, modifying lyophilization cycle parameters or introducing new lyophilizer equipment for a biological DP is Type II unless stepped down via PACMP (B.II.g.5.c).',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Implementation)',
          subCode: 'EMA B.II.g.5.c (under B.II.b.3.b)',
          filingTier: 'Type IB — Lyophilization Update via Approved PACMP',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter referencing PACMP',
            'Lyophilizer qualification / cycle verification report (residual moisture, cake, potency)',
            'Updated Module 3.2.P.3.3 / 3.2.P.3.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.b.3.b',
            regulatoryExcerpt:
              'Implementation of a lyophilization equipment or cycle optimization foreseen in an approved PACMP is Type IB when all agreed criteria are met.',
            ichReference: 'ICH Q12 & EU GMP Annex 1 (2022)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.3.b (Lyophilization Process / Equipment)',
          filingTier: 'Type II — Lyophilization Cycle or Equipment Change (Biological)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Quality Overall Summary (Module 2.3)',
            'Full Module 3.2.P.2.3 & 3.2.P.3.5 lyophilization validation (SIP, leak rate, shelf mapping, 3 lots)',
            'ICH Q5E comparability & comparative ICH Q5C stability (residual moisture, aggregation, potency)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3.b (Substantial Process / Sterilisation / Lyophilisation Change)',
            regulatoryExcerpt:
              'Changes to lyophilization cycle parameters or lyophilizer equipment for a biological medicinal product require comparability and stability assessment as a Type II variation.',
            ichReference: 'ICH Q5E, ICH Q5C & EU GMP Annex 1',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change strictly using an identical/similar backup lyophilizer with NO change to validated cycle parameters, SIP sterilization, or sterility assurance?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3 / Equipment & Sterilization, a backup lyophilizer using identical validated cycle/parameters may be CBE-30, whereas modifying lyophilization cycle parameters or sterility/SIP cycles requires PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.3 (Similar Lyophilizer — Same Cycle)',
          filingTier: 'Moderate Change — CBE-30 (Backup Lyophilizer, Unchanged Cycle)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Lyophilizer OQ/PQ, SIP validation, & 3-lot comparability (moisture, reconstitution, CQAs)',
            'Updated Module 3.2.P.3.3 & 3.2.P.3.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.3 (Equipment / Duplicated Step)',
            regulatoryExcerpt:
              'Adding a similar lyophilizer running identical validated cycle parameters and sterility assurance controls without changing DP specifications is submitted as CBE-30.',
            ichReference: '21 CFR 601.12(c) & FDA Lyophilization Inspection Guide',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3 (Lyophilization Cycle Change)',
          filingTier: 'Major Change — PAS (Modified Freeze-Drying Cycle / Sterility Impact)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.3 & 3.2.P.3.5 cycle development/validation (3 PPQ lots)',
            'ICH Q5E comparability & comparative real-time/accelerated stability (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3 (Sterilization / Lyophilization Parameters)',
            regulatoryExcerpt:
              'Modifying lyophilization cycle parameters (shelf temperatures, vacuum, drying times) or changing SIP/sterility assurance parameters requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & 21 CFR 601.12(b)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.3.d',
    code: 'B.II.b.3.d',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Extension or modification of DP bulk hold-time prior to sterile filtration or aseptic filling',
    description:
      'Extension of the maximum permitted hold time or storage temperature/vessel conditions for formulated bulk Drug Product solution between compounding, bioburden-reduction filtration, final sterile filtration, and completion of aseptic filling.',
    keywords: [
      'B.II.b.3.d',
      'hold time',
      'hold-time',
      'bulk hold',
      'pre-filtration hold',
      'formulated bulk hold',
      'holding time',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Evaluate deamidation, oxidation, polysorbate degradation, and bioburden/endotoxin growth over extended hold times.',
      'Recombinant Protein': 'Verify non-sterile pre-filtration bioburden (<10 CFU/100 mL per EU Annex 1) and aggregate formation.',
      Vaccine: 'Confirm adjuvant settling/agitation stability and antigen integrity throughout the extended hold window.',
      'Cell & Gene Therapy': 'Short hold times at 2–8°C or ambient require immediate potency, viability, and sterility assurance verification.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the hold-time extension strictly a reduction (shortening) of approved hold time OR supported by pre-approved validation within unchanged IPC bioburden/endotoxin limits?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, tightening/shortening hold time is Annual Notification (Level III) or Notifiable Change (Level II); extending formulated DP bulk hold time requires Level II Notifiable Change (or Level I if stability/bioburden risk).',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Validated Hold-Time Update)',
          filingTier: 'Level II Notifiable Change — Hold-Time Reduction / Bracketed Extension',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.3 / 3.2.P.3.5',
            'Commercial-scale hold-time validation report (bioburden, endotoxin, pH, CQAs at T_max)',
            'Finished DP stability data from worst-case maximum hold-time batch',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Manufacture — Bulk Hold-Time Modification)',
            regulatoryExcerpt:
              'Hold-time modifications supported by commercial-scale microbial (bioburden/endotoxin) and CQA hold validation within approved IPC limits are evaluated as a Level II Notifiable Change.',
            ichReference: 'PIC/S Annex 1 & ICH Q5C',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Extended Bulk Hold-Time)',
          filingTier: 'Level I Supplement — Extended DP Bulk Hold-Time / Temperature Change',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.3.3 / 3.2.P.3.5',
            '3-lot commercial hold-time validation (bioburden, endotoxin, aggregation, charge, potency)',
            'End-of-shelf-life / accelerated stability on worst-case hold-time DP lots (ICH Q5E / Q5C)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Extension of Hold Time Impacting Bioburden/Stability)',
            regulatoryExcerpt:
              'Extending formulated DP bulk hold time prior to sterile filtration or filling introduces microbial and chemical degradation risk and requires a Level I Supplement with stability data.',
            ichReference: 'ICH Q5E, ICH Q5C & PIC/S Annex 1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the hold-time change strictly a tightening/shortening of the approved hold time (or covered by an approved EMA PACMP)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.3.b/z, shortening hold time is Type IB/IA, whereas extending bulk DP hold time before sterile filtration/filling for a biological DP requires Type II assessment (bioburden/endotoxin & shelf-life stability).',
        if_yes: {
          classification: 'EMA Type IB (Hold-Time Tightening / Approved PACMP)',
          subCode: 'EMA B.II.b.3.z / B.II.g.5.c (Shortened Hold or PACMP)',
          filingTier: 'Type IB — Shortening of DP Hold Time / PACMP Execution',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.3.3 & hold-time validation summary',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3 / B.II.g.5.c',
            regulatoryExcerpt:
              'Shortening an approved hold time or executing a pre-agreed hold-time extension under an approved PACMP may be filed as Type IB.',
            ichReference: 'EU GMP Annex 1 (2022) & ICH Q12',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.3.b (Extension of Biological DP Bulk Hold Time)',
          filingTier: 'Type II — Extension of Formulated Bulk DP Hold Time',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Quality Overall Summary (Module 2.3)',
            'Hold-time validation report (bioburden, endotoxin, CQA comparability at T_max) in 3.2.P.3.5',
            'Real-time / accelerated stability data on DP filled at maximum extended hold time (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.3.b & EU GMP Annex 1 (Pre-Filtration Bioburden/Hold)',
            regulatoryExcerpt:
              'Extending bulk DP hold time prior to sterile filtration or filling in a biological product affects microbial control and product stability, requiring Type II assessment.',
            ichReference: 'EU GMP Annex 1 (2022) & ICH Q5C',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the hold-time change strictly shortening the approved hold time (tightening control) without introducing new holding steps?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.2.4 / 3.2.P.3 (Holding Steps), extending holding step parameters or adding a new holding step requires a PAS; tightening/shortening an approved hold time is Annual Report / CBE-0.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Hold-Time Shortening',
          filingTier: 'Minor Change — Annual Report (Tightening Hold Time)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.3.3',
            'Batch record update confirming tightened maximum hold limit',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.S.2.4 / 3.2.P.3 (Tightening Process Limits)',
            regulatoryExcerpt:
              'Shortening an approved in-process bulk hold time tightens microbial and chemical stability controls and may be submitted in the Annual Report.',
            ichReference: '21 CFR 601.12(d)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3 (Hold-Time Extension)',
          filingTier: 'Major Change — PAS (Extension of DP Bulk Hold Time)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.3 & 3.2.P.3.5 commercial hold-time validation (bioburden, endotoxin, CQAs)',
            'Comparative DP stability data from worst-case extended hold-time lots (3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.S.2.4 / 3.2.P.3 (Holding Step Parameter Change)',
            regulatoryExcerpt:
              'Extending a bulk Drug Product holding step duration or changing hold storage temperature requires a Prior Approval Supplement (PAS) with microbiological and stability validation.',
            ichReference: 'FDA Aseptic Processing Guidance & ICH Q5C',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.4.a',
    code: 'B.II.b.4.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Change in DP batch size or fill run duration within validated equipment/scale range (or line duplication)',
    description:
      'Change in Drug Product batch size (up to 10-fold or within approved tank/isolator capacity) or fill run duration using identical equipment and validated aseptic process parameters without altering formulation or critical process controls.',
    keywords: [
      'B.II.b.4.a',
      'B.II.b.4.f',
      'dp batch size',
      'within validated range',
      'line duplication',
      'up to 10-fold',
      'fill duration',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Verify fill-weight drift from start-middle-end of run and cumulative shear exposure in recirculation loops.',
      'Recombinant Protein': 'Confirm homogenizer/compounding tank mixing time sufficiency across the adjusted batch volume.',
      Vaccine: 'Verify adjuvant suspension homogeneity across beginning, middle, and end of extended fill runs.',
      'Cell & Gene Therapy': 'For viral vectors, verify filling time duration does not reduce infectious titer or cell viability at end-of-fill.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the batch size change use the same approved equipment with strictly linear IPC/process parameters, no unexpected events, and no impact on sterilization/aseptic duration?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, formulation/filling scale-up meeting Conditions 4–7 (same approved equipment, linear parameters, no sterilization impact) is Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (DP Scale Within Approved Equipment)',
          filingTier: 'Level II Notifiable Change — Validated DP Batch Size Adjustment',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.2 / 3.2.P.3.3',
            'Start/Middle/End batch release data (3 lots) & media fill duration bracketing',
            'Stability commitment on 1–3 commercial lots at new batch size',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Scale-Up at Formulation/Filling Stage — Conditions 4–7)',
            regulatoryExcerpt:
              'DP batch size changes within approved equipment capacity with linear parameter scaling and unchanged sterilization/aseptic validation (Conditions 4–7) qualify as Level II Notifiable Change.',
            ichReference: 'ICH Q5E & ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Scale Conditions Not Met)',
          filingTier: 'Level I Supplement — DP Batch Size Change Requiring Revalidation',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.3.2 / 3.2.P.3.5',
            '3-lot PPQ validation, extended media fill run, & ICH Q5E comparability',
            'Accelerated and real-time stability studies (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Scale-Up When Conditions Not Met)',
            regulatoryExcerpt:
              'Where DP batch size changes exceed approved equipment capacity or alter aseptic fill duration outside validated media fill brackets, a Level I Supplement is required.',
            ichReference: 'ICH Q5E & PIC/S Annex 1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the biological DP scale change strictly without a process change (e.g., duplication of filling/compounding line without requiring comparability, per B.II.b.4.f)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01, B.II.b.4.a/b (Type IA up to 10x) excludes biologicals; for biologicals, B.II.b.4.f (Type IB) applies when scale changes without process change and comparability is not required, whereas B.II.b.4.c (Type II) applies when comparability is required.',
        if_yes: {
          classification: 'EMA Type IB (Biological Scale — No Process Change)',
          subCode: 'EMA B.II.b.4.f',
          filingTier: 'Type IB — Biological Scale Change Without Process Change',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.b.4.f) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.3.2 & 3.2.P.3.5 confirming identical process and no comparability needed',
            'Comparative batch analysis (start/middle/end of fill, 1–3 batches)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.4.f (Scale Change in Biological FP Without Process Change)',
            regulatoryExcerpt:
              'Change in the batch size of a biological/immunological finished product without a change to the manufacturing process (e.g., line duplication where comparability is not required per Doc 6) is Type IB.',
            ichReference: 'EU GMP Annex 15 & ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Biological Batch Size Requiring Comparability)',
          subCode: 'EMA B.II.b.4.c',
          filingTier: 'Type II — Biological DP Batch Size Change Requiring Comparability',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.b.4.c) & Quality Overall Summary (Module 2.3)',
            'Process validation (3 batches), extended aseptic media fill, & ICH Q5E comparability',
            'Stability commitment (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.4.c (Biological Batch Size Requiring Comparability)',
            regulatoryExcerpt:
              'Changes in batch size of a biological/immunological finished product that modify process parameters or require ICH Q5E comparability are classified as Type II.',
            ichReference: 'ICH Q5E & EMA Biologicals Guideline',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the batch size change strictly within the already approved validated range (or achieved via duplicated process train with no change in parameters or aseptic controls)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3, operating within an approved batch-size range or duplicating a step with no parameter changes is CBE-30 (or AR if within approved range); scale outside validated range is PAS.',
        if_yes: {
          classification: 'USFDA CBE-30 (Duplicated Train / Validated Scale Adjustment)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.3 (Scale Within Approved Controls)',
          filingTier: 'Moderate Change — CBE-30 (Duplicated Equipment / Unchanged Parameters)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.2 & batch release comparability (start/middle/end)',
            'Confirmation of bracketed media fill & unchanged aseptic parameters',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.3 (Duplicated Process Train / Scale)',
            regulatoryExcerpt:
              'Adjusting batch size within validated aseptic capacity via a duplicated step without changing critical operating parameters or product specifications may be filed as CBE-30.',
            ichReference: '21 CFR 601.12(c) & FDA Process Validation Guidance',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3 (Scale Outside Approved Range)',
          filingTier: 'Major Change — PAS (DP Batch Size / Fill Duration Beyond Validated Range)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Full Module 3.2.P.3.5 PPQ validation (3 lots), media fill extension, & ICH Q5E comparability',
            'Stability commitment on commercial-scale batches (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3 (Change in Scale)',
            regulatoryExcerpt:
              'Scaling up or scaling down Drug Product manufacturing outside the approved validated batch size range requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & 21 CFR 601.12(b)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.4.b',
    code: 'B.II.b.4.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'DP batch size scale-up (>10-fold) or scale-down requiring new equipment / process revalidation',
    description:
      'Major scale-up (>10-fold above approved commercial batch size) or significant scale-down of Drug Product compounding/filling operations requiring larger/smaller vessels, modified filling line configuration, or extended aseptic processing times.',
    keywords: [
      'B.II.b.4.b',
      'B.II.b.4.c',
      'scale-up >10',
      '10-fold',
      'scale-down',
      'dp scale up',
      'commercial scale-up',
      'batch size increase',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Assess cumulative pumping shear, mixing time, filter throughput capacity, and heat-transfer lag during >10x scale-up.',
      'Recombinant Protein': 'Verify freeze-thaw kinetics of larger DS pools and uniform temperature distribution in larger formulation vessels.',
      Vaccine: 'Confirm homogeneous adjuvant dispersion and vial-to-vial antigen uniformity across >10x commercial lot sizes.',
      'Cell & Gene Therapy': 'Large-scale fill-finish of viral vectors or cryopreserved cells requires strict end-of-fill viability and titer validation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the scale-up/scale-down achieved strictly on already DCGI-approved equipment with linear parameters and zero change to sterilization/aseptic processes (Conditions 4–7)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, >10x scale-up or scale changes requiring new vessels, non-linear parameter shifts, or aseptic revalidation require a Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Linear Scale / Same Equipment)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Scale Within Same Approved Equipment)',
          filingTier: 'Level II Notifiable Change — Linear DP Scale Adjustment',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.2 / 3.2.P.3.5',
            '3-lot batch verification & stability commitment',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Scale-Up — Conditions 4–7)',
            regulatoryExcerpt:
              'DP scale adjustments limited to approved equipment with linear parameters and no sterilization impact (Conditions 4–7) are Level II Notifiable Changes.',
            ichReference: 'ICH Q5E & ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Major Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (>10x DP Scale-Up / New Equipment)',
          filingTier: 'Level I Supplement — Major DP Scale-Up / Revalidation',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change Supplement & updated Module 3.2.P.3.2 / 3.2.P.3.3 / 3.2.P.3.5',
            '3 commercial-scale PPQ lots, mixing/filter/media-fill validation, & ICH Q5E comparability',
            '3-month accelerated and real-time stability data (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Major Scale-Up / Scale-Down Outside Conditions 4–7)',
            regulatoryExcerpt:
              'Major DP scale-up (>10-fold) or scale-down introducing new compounding/filling equipment or modified aseptic durations requires a Level I Supplement.',
            ichReference: 'ICH Q5E & ICH Q5C',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the >10x scale-up or scale-down explicitly governed by an approved EMA PACMP (B.II.g.5.c)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.4.c, biological finished product batch size changes (>10x or requiring comparability/new equipment) require Type II unless covered by an approved PACMP.',
        if_yes: {
          classification: 'EMA Type IB (Approved PACMP Implementation)',
          subCode: 'EMA B.II.g.5.c (under B.II.b.4.c)',
          filingTier: 'Type IB — Major Scale-Up via Approved PACMP',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB referencing approved PACMP',
            '3-lot PPQ validation & ICH Q5E comparability meeting all PACMP criteria',
            'Updated Module 3.2.P.3.2 / 3.2.P.3.5',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.b.4.c',
            regulatoryExcerpt:
              'Implementation of a pre-agreed scale-up under an approved PACMP meeting all comparability endpoints may be filed as Type IB.',
            ichReference: 'ICH Q12 & ICH Q5E',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.4.c (Biological Scale >10x / Comparability)',
          filingTier: 'Type II — Major Biological DP Scale-Up / Scale-Down',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.b.4.c) & Module 2.3 QOS',
            'Updated Module 3.2.P.3.2, 3.2.P.3.3, & 3.2.P.3.5 (3 PPQ lots + media fills)',
            'Full ICH Q5E comparability report & ICH Q5C stability data (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.4.c (Scale Change in Biological FP Requiring Comparability)',
            regulatoryExcerpt:
              'Batch size scale-up (>10-fold) or scale-down of a biological/immunological finished product requiring new equipment or ICH Q5E comparability is Type II.',
            ichReference: 'ICH Q5E & EU GMP Annex 15',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the >10x scale-up or scale-down executed under an FDA-approved Comparability Protocol (21 CFR 601.12(e)) designating CBE-30?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3, changing DP batch scale outside the validated range requires a PAS unless reduced by an approved CP.',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — DP Scale',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter citing approved CP',
            'CP execution comparability & 3-lot PPQ report in Module 3.2.P.3.5',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.3 (Scale Change)',
            regulatoryExcerpt:
              'When an approved Comparability Protocol covers a >10-fold DP scale change and all criteria are satisfied, CBE-30 may be used.',
            ichReference: 'ICH Q12 & 21 CFR 601.12(e)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3 (Scale Outside Validated Range)',
          filingTier: 'Major Change — PAS (DP Scale-Up >10x / Scale-Down)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.2, 3.2.P.3.3, & 3.2.P.3.5 (3 PPQ lots, filter/media-fill validation)',
            'ICH Q5E comparability & comparative stability (Module 3.2.P.8)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3 (Change in Scale)',
            regulatoryExcerpt:
              'Scaling Drug Product manufacturing (>10-fold scale-up or scale-down) beyond validated equipment and aseptic run limits requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & FDA Process Validation Guidance',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.5.a',
    code: 'B.II.b.5.a',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Tightening of DP In-Process Control (IPC) limits',
    description:
      'Tightening (narrowing) of an approved In-Process Control acceptance limit during Drug Product compounding, sterile filtration, aseptic filling, or lyophilization (e.g., tightening pre-filtration bioburden, fill-weight tolerance, or residual moisture IPC) using the existing validated analytical procedure.',
    keywords: [
      'B.II.b.5.a',
      'tightening ipc',
      'dp ipc',
      'in-process control',
      'narrowing ipc',
      'bioburden ipc',
      'fill weight ipc',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Tightening pre-filtration bioburden (<5 CFU/100 mL) or fill-weight statistical control strengthens sterility and dose accuracy.',
      'Recombinant Protein': 'Verify historical batch capability (Cpk) supports tightened IPC limits without unwarranted batch rejection.',
      Vaccine: 'Tightening adjuvant homogenization or inactivation IPC limits enhances batch-to-batch consistency.',
      'Cell & Gene Therapy': 'Verify tightened viability or volume IPC limits remain achievable across patient-to-patient autologous variability.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the tightening remain within previously approved analytical methods without altering process steps or triggering safety/quality defect remediation?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, tightening an in-process control limit meeting Conditions 1–4 qualifies as a Level III Annual Notification.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level III (Tightening DP IPC)',
          filingTier: 'Level III Annual Notification — Tightening of DP IPC Limits',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.3.4 (Controls of Critical Steps)',
            'Comparative old vs. new IPC limit table & historical capability summary',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Tightening of Limits)',
            regulatoryExcerpt:
              'Tightening of an approved Drug Product in-process control limit (Conditions 1–4, not resulting from unexpected manufacturing events) qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q6B & ICH Q10',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (IPC Tightening — Conditions Not Met)',
          filingTier: 'Level II Notifiable Change — IPC Tightening With Process/Event Context',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.4',
            'Root-cause / CAPA summary (if triggered by quality/process deviation) & 3-lot data',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Conditions Not Met)',
            regulatoryExcerpt:
              'When tightening of a DP IPC limit stems from an unexpected event or accompanies an analytical method modification, a Level II Notifiable Change applies.',
            ichReference: 'ICH Q10 & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the tightening strictly NOT a consequence of any unexpected event during manufacture and uses an unchanged test procedure (Conditions 1–3)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.5.a, tightening DP IPC limits meeting Conditions 1–3 is Type IA; if resulting from a safety/quality issue (B.II.b.5.f), Type IB applies.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.b.5.a',
          filingTier: 'Type IA — Tightening of DP In-Process Limits',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF & Module 1.0 Cover Letter',
            'Comparative old vs. new IPC table in Module 3.2.P.3.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.a (Tightening of In-Process Limits)',
            regulatoryExcerpt:
              'Tightening of in-process limits applied during the manufacture of the finished product (not triggered by unexpected events/safety issues) is classified as Type IA.',
            ichReference: 'ICH Q6B',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Safety/Quality Remediation Tightening)',
          subCode: 'EMA B.II.b.5.f',
          filingTier: 'Type IB — IPC Tightening Due to Quality/Safety Issue',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.b.5.f) & Module 1.0 Cover Letter',
            'CAPA / root-cause evaluation & updated Module 3.2.P.3.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.f (Tightening/Addition Following Safety/Quality Issue)',
            regulatoryExcerpt:
              'Changes to DP in-process tests or limits triggered by a safety, efficacy, or unexpected quality issue require Type IB notification.',
            ichReference: 'ICH Q10 & EU GMP Chapter 1',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the tightening preserve the validated analytical method and avoid relaxing any other IPC or specification?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3.3 & 3.2.S.2.4, tightening an IPC limit to provide greater assurance of quality is an Annual Report (AR).',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.3.3 (Tightening IPC)',
          filingTier: 'Minor Change — Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.3.4',
            'Comparative old vs. tightened IPC criteria & batch capability verification',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.S.2.4 / 3.2.P.3.3 (Tightening IPC)',
            regulatoryExcerpt:
              'Tightening of an existing Drug Product in-process control limit without modifying the underlying analytical method has minimal adverse potential and is reported in the Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q6B',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (If Coupled With Method/Process Change)',
          subCode: '21 CFR 601.12(c)/(b) — IPC + Method Modification',
          filingTier: 'Moderate/Major — CBE-30 or PAS (Method/Process Coupled)',
          severity: 'moderate',
          timeline: '30 days (CBE-30) or 120 days (PAS if critical method changed)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.4 & method validation summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)/(b) & Appendix 3.2.P.3.3',
            regulatoryExcerpt:
              'When tightening an IPC is accompanied by a substantive change in analytical procedure or manufacturing step, the higher reporting category governs.',
            ichReference: '21 CFR 601.12(a)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.5.b',
    code: 'B.II.b.5.b',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition of a new DP In-Process Control (IPC) test and limit',
    description:
      'Addition of a new in-process test and acceptance criterion during Drug Product manufacturing (e.g., adding pre-filtration bioburden check, inline optical inspection check, or intermediate pH/osmolality verification) in addition to existing approved controls.',
    keywords: [
      'B.II.b.5.b',
      'addition ipc',
      'new ipc',
      'add in-process test',
      'dp ipc addition',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Adding 100% automated container-closure leak testing (HVLD) or inline particle check strengthens commercial assurance.',
      'Recombinant Protein': 'Verify the added IPC sampling step does not compromise aseptic line exposure or bulk yield.',
      Vaccine: 'Adding an intermediate antigen-content IPC improves dose consistency across multi-component vaccines.',
      'Cell & Gene Therapy': 'Note: Under FDA Guidance, adding a new IPC for Cell & Gene Therapy products warrants FDA consultation.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the added DP IPC strictly supplemental (no deletion/relaxation of existing IPCs) using an established method and not triggered by an unexpected quality event?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, adding a new DP IPC meeting Conditions 1–4 is Level III Annual Notification; otherwise Level II Notifiable Change.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Minor Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level III (Addition of DP IPC)',
          filingTier: 'Level III Annual Notification — Additional DP IPC Test',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification summary & updated Module 3.2.P.3.4',
            'Method suitability/validation summary & justification for new IPC control',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Addition of New IPC)',
            regulatoryExcerpt:
              'Addition of a new DP in-process test and limit using an established analytical procedure (Conditions 1–4) qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q6B & ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (IPC Addition — Biological/New Method)',
          filingTier: 'Level II Notifiable Change — Novel Biological IPC / Remediation',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.4',
            'Analytical validation report for new IPC method & 3-lot IPC data',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Addition of IPC Outside Conditions 1–4)',
            regulatoryExcerpt:
              'Addition of a new DP IPC involving a biological assay or triggered by an unexpected manufacturing event requires a Level II Notifiable Change.',
            ichReference: 'ICH Q2(R2) & ICH Q6B',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the added DP IPC a non-biological, non-immunological method (NOT triggered by a safety/quality issue, meeting Conditions 1–5)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.5.b, adding a new DP IPC is Type IA only when Conditions 1–5 (non-biological method, not triggered by unexpected event) are met; otherwise B.II.b.5.f (Type IB) or Type II applies.',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.b.5.b',
          filingTier: 'Type IA — Addition of Non-Biological DP IPC',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF & updated Module 3.2.P.3.4',
            'Method validation summary (ICH Q2) & batch data on 2–3 batches',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.b (Addition of New In-Process Tests)',
            regulatoryExcerpt:
              'Addition of a new in-process test and limit applied during DP manufacture (non-biological method, not triggered by safety/quality issue) is classified as Type IA.',
            ichReference: 'ICH Q6B & ICH Q2(R2)',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Biological Method or Safety/Quality Issue)',
          subCode: 'EMA B.II.b.5.f / B.II.b.5.b (Conditions Not Met)',
          filingTier: 'Type IB — Addition of Biological IPC or Remediation Control',
          severity: 'moderate',
          timeline: '30 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.3.4 & validation report for biological/remediation IPC',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.f & B.II.b.5.b (Conditions 4–5)',
            regulatoryExcerpt:
              'Addition of a DP in-process test involving a biological/immunochemical method or arising from a quality/safety remediation requires Type IB notification.',
            ichReference: 'ICH Q2(R2) & EU GMP Chapter 1',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the product a non-CGT biological (mAb, Recombinant Protein, Vaccine) adding a supplemental IPC without replacing any existing control?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3.3 & 3.2.S.2.4, adding a new IPC is Annual Report (AR), though Cell & Gene Therapy sponsors are advised to consult FDA.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(d) / Appendix 3.2.P.3.3 (Addition of IPC)',
          filingTier: 'Minor Change — Annual Report (Notify & Implement)',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Report CMC summary & updated Module 3.2.P.3.4',
            'Method qualification summary & 3-lot IPC results',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(d) & Appendix 3.2.S.2.4 / 3.2.P.3.3 (Addition of IPC)',
            regulatoryExcerpt:
              'Adding an additional in-process control test and acceptance criterion during Drug Product manufacturing without deleting existing controls may be submitted in the Annual Report.',
            ichReference: '21 CFR 601.12(d) & ICH Q6B',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / FDA Consultation (CGT or Replacement IPC)',
          subCode: '21 CFR 601.12(c) / CGT IPC Addition',
          filingTier: 'Moderate Change — CBE-30 / Agency Consultation (CGT)',
          severity: 'moderate',
          timeline: '30 calendar days (or CBER consultation for Cell & Gene Therapy)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) or CBER CMC consultation summary',
            'Updated Module 3.2.P.3.4 & IPC assay qualification data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: 'Appendix 3.2.S.2.4 / 3.2.P.3.3 Note (Cell & Gene Therapy Products)',
            regulatoryExcerpt:
              'For Cell and Gene Therapy products, adding or modifying critical in-process controls can impact vector/cell release decisions; FDA recommends prior consultation/CBE-30.',
            ichReference: 'FDA CGT CMC Guidance (2020)',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.5.c',
    code: 'B.II.b.5.c',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Deletion of a non-significant DP In-Process Control (IPC) test',
    description:
      'Deletion of a redundant, obsolete, or non-significant Drug Product in-process control test where equivalent or superior verification is retained downstream at finished DP release or via automated online monitoring.',
    keywords: [
      'B.II.b.5.c',
      'delete non-significant ipc',
      'redundant ipc',
      'obsolete ipc',
      'deletion ipc',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Deleting manual intermediate pH check after automated inline pH/conductivity control is validated.',
      'Recombinant Protein': 'Confirm no loss of real-time process excursion detection prior to sterile filtration.',
      Vaccine: 'Ensure downstream release testing fully covers the removed non-significant IPC.',
      'Cell & Gene Therapy': 'Rarely non-significant for CGT; confirm full risk assessment per ICH Q9.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the deleted DP IPC strictly redundant (superseded by an identical or tighter validated control downstream, Condition 5)?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, deleting a DP IPC is a Level II Notifiable Change unless Condition 5 (redundant control retained) qualifies it for Level III Annual Notification.',
        if_yes: {
          classification: 'CDSCO Level III — Annual Notification (Redundant IPC)',
          subCode: 'CDSCO Sec. 4.2.2 / Level III (Condition 5 Redundant IPC)',
          filingTier: 'Level III Annual Notification — Redundant DP IPC Deletion',
          severity: 'minor',
          timeline: 'Notify & Implement (submit in Annual Notification)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Annual Notification update & revised Module 3.2.P.3.4',
            'Risk assessment proving redundant control is fully covered by approved downstream/release tests',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Deletion, Condition 5)',
            regulatoryExcerpt:
              'Deletion of a redundant DP in-process control test meeting Condition 5 qualifies as a Level III Annual Notification.',
            ichReference: 'ICH Q9 & ICH Q6B',
          },
        },
        if_no: {
          classification: 'CDSCO Level II — Notifiable Change (Moderate Quality Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Non-Significant IPC Deletion)',
          filingTier: 'Level II Notifiable Change — Deletion of Non-Redundant DP IPC',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window (Conditional Prior Notification)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.4',
            'Historical batch capability (minimum 10–30 lots) & ICH Q9 quality risk assessment',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Deletion)',
            regulatoryExcerpt:
              'Deletion of a DP in-process control where Condition 5 is not satisfied requires a Level II Notifiable Change supported by historical batch capability data.',
            ichReference: 'ICH Q9 & ICH Q8(R2)',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the deleted DP IPC strictly a non-significant/obsolete parameter (not linked to a critical process parameter, sterility, or biological potency)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.5.c, deletion of a non-significant IPC is Type IA; deletion of a significant IPC falls under B.II.b.5.d (Type II).',
        if_yes: {
          classification: 'EMA Type IA (Do & Tell)',
          subCode: 'EMA B.II.b.5.c',
          filingTier: 'Type IA — Deletion of Non-Significant DP IPC',
          severity: 'minor',
          timeline: 'Notify within 12 months (Do & Tell)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Type IA Variation eAF (B.II.b.5.c) & Module 1.0 Cover Letter',
            'Updated Module 3.2.P.3.4 & scientific justification demonstrating non-significance',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.c (Deletion of Non-Significant In-Process Test)',
            regulatoryExcerpt:
              'Deletion of a non-significant in-process test applied during the manufacture of the finished product (not a critical parameter or sterility control) is classified as Type IA.',
            ichReference: 'ICH Q8(R2) & ICH Q9',
          },
        },
        if_no: {
          classification: 'EMA Type II (Deletion of Significant IPC)',
          subCode: 'EMA B.II.b.5.d',
          filingTier: 'Type II — Deletion of Significant DP IPC',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.b.5.d) & Module 2.3 QOS',
            'Comprehensive ICH Q9 risk assessment & batch capability/process validation justification',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.d (Deletion of Significant IPC)',
            regulatoryExcerpt:
              'Deletion of a significant in-process test that may affect the quality, safety, or efficacy of the finished product requires a Type II variation.',
            ichReference: 'ICH Q9 & ICH Q6B',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the deleted IPC replaced/covered by an equivalent validated automated online control or tighter downstream release test (versus removing a control outright)?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.S.2.4 / 3.2.P.3.3, deleting an IPC requires a PAS unless strictly replaced by a superior automated control under CBE-30/CP.',
        if_yes: {
          classification: 'USFDA CBE-30 (Replaced by Superior Automated Control)',
          subCode: '21 CFR 601.12(c) / Appendix 3.2.P.3.3',
          filingTier: 'Moderate Change — CBE-30 (IPC Superseded by Automated Control)',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.4 & validation showing automated control equivalence',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c) & Appendix 3.2.P.3.3 (Superseded Control)',
            regulatoryExcerpt:
              'Replacing a manual IPC with a validated automated inline check providing equivalent or greater quality assurance may qualify as CBE-30.',
            ichReference: 'ICH Q8(R2) & PAT Guidance',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.S.2.4 & 3.2.P.3.3 (Deletion of IPC)',
          filingTier: 'Major Change — PAS (Deletion of In-Process Control)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.P.3.4 & historical manufacturing capability analysis (ICH Q9)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.S.2.4 / 3.2.P.3.3 (Deletion of IPC)',
            regulatoryExcerpt:
              'Deletion of an approved In-Process Control test from the Drug Product manufacturing process requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.5.d',
    code: 'B.II.b.5.d',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Deletion of a significant DP In-Process Control (IPC) test',
    description:
      'Deletion of a significant In-Process Control test applied during Drug Product manufacture (such as pre-filtration bioburden, fill-weight verification, or lyophilization moisture check) where removal may impact sterility assurance or CQAs.',
    keywords: [
      'B.II.b.5.d',
      'deletion of significant ipc',
      'delete critical ipc',
      'sterility ipc deletion',
      'dp ipc deletion',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Deleting pre-filtration bioburden or in-process concentration checks requires statistical capability and sterility-assurance justification.',
      'Recombinant Protein': 'Verify downstream release tests detect all failure modes previously caught by the deleted IPC.',
      Vaccine: 'Deleting inactivation or adjuvant-homogeneity IPC checks carries high safety risk and requires full clinical/PPQ rationale.',
      'Cell & Gene Therapy': 'Deleting viability, transduction, or closed-system integrity IPCs directly impacts release assurance.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the deleted IPC strictly replaced by an equivalent validated automated PAT/release control without altering sterility assurance?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, deleting a significant or sterility-assurance DP IPC requires Level I Supplement approval (or Level II Notifiable Change if covered by an approved equivalent control).',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Superseded Significant IPC)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Significant IPC Superseded)',
          filingTier: 'Level II Notifiable Change — Superseded DP IPC Control',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.4',
            'ICH Q9 risk assessment proving equivalent control at downstream release/PAT step',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Deletion)',
            regulatoryExcerpt:
              'Deletion of a DP in-process control where equivalent control is retained requires Level II review with historical batch data.',
            ichReference: 'ICH Q9 & ICH Q6B',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Deletion of Critical / Sterility IPC)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Critical IPC Deletion)',
          filingTier: 'Level I Supplement — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & updated Module 3.2.P.3.4 / 3.2.P.3.5',
            'Comprehensive ICH Q9 quality risk assessment, process capability, & sterility assurance rationale',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Critical IPC Deletion / Sterility Impact)',
            regulatoryExcerpt:
              'Deleting a sterility-critical or CQA-governing DP in-process control requires Level I Supplement approval.',
            ichReference: 'ICH Q9 & PIC/S Annex 1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the deleted IPC strictly covered by an already-approved DP PACMP designating Type IB (vs. standard B.II.b.5.d Type II)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.5.d, deletion of a significant DP in-process test is classified as Type II.',
        if_yes: {
          classification: 'EMA Type IB (Approved DP PACMP Execution — B.II.g.5.c)',
          subCode: 'EMA B.II.g.5.c (Approved PACMP)',
          filingTier: 'Type IB — Biological PACMP Implementation',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.g.5.c) & executed PACMP verification report',
            'Updated Module 3.2.P.3.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.b.5.d',
            regulatoryExcerpt:
              'Implementation of an approved PACMP for biological DP follows Type IB when all criteria are satisfied.',
            ichReference: 'ICH Q12 & ICH Q9',
          },
        },
        if_no: {
          classification: 'EMA Type II (Deletion of a Significant DP In-Process Test)',
          subCode: 'EMA B.II.b.5.d',
          filingTier: 'Type II — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.b.5.d) & Module 2.3 QOS',
            'ICH Q9 risk assessment, process capability data (3.2.P.3.5), & ICH Q5E CQA confirmation',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.d (Deletion of a Significant In-Process Test)',
            regulatoryExcerpt:
              'Deletion of a significant in-process test that may affect the overall quality of the finished product is classified as Type II.',
            ichReference: 'ICH Q9 & ICH Q8(R2)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the deleted significant IPC expressly governed by an FDA-approved Comparability Protocol designating CBE-30?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3.3, deleting an IPC requires a Prior Approval Supplement (PAS) unless authorized by an approved CP.',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — IPC Deletion',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing approved CP & updated Module 3.2.P.3.4',
            'CP validation summary confirming maintained CQA/sterility control',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.3.3',
            regulatoryExcerpt:
              'Deletion of an IPC covered by an approved Comparability Protocol follows the reduced CP reporting category.',
            ichReference: '21 CFR 601.12(e) & ICH Q12',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement — Deletion of Significant IPC)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3.3 (Deleting IPC)',
          filingTier: 'Major Change — PAS (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.P.3.4 / 3.2.P.3.5',
            'ICH Q9 risk assessment & historical commercial batch capability report',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3.3 (Deleting an IPC)',
            regulatoryExcerpt:
              'Deleting a significant Drug Product In-Process Control test requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.5.e',
    code: 'B.II.b.5.e',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Widening of approved DP In-Process Control (IPC) limits',
    description:
      'Widening (relaxing) of approved Drug Product In-Process Control acceptance limits (such as expanding fill-weight range, compounding pH/temperature limits, or pre-filtration bioburden action limits) that may impact finished product quality.',
    keywords: [
      'B.II.b.5.e',
      'widening dp ipc',
      'widening ipc limits',
      'relaxing ipc',
      'widen in-process',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: true,
    modalityNotes: {
      mAb: 'Widening compounding pH or pre-filtration bioburden limits can trigger charge-variant drift or endotoxin breakthrough.',
      'Recombinant Protein': 'Verify protein stability and aggregation rates at the outermost boundary of any widened IPC range.',
      Vaccine: 'Relaxing inactivation or adjuvant adsorption IPC ranges requires full safety and immunogenicity justification.',
      'Cell & Gene Therapy': 'Widening viable cell or vector genome IPC limits directly alters clinical dose delivery and requires Prior Approval.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the widening strictly within the already validated Proven Acceptable Range (PAR) with zero impact on sterility assurance or CQAs?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, relaxing a DP IPC within validated PAR is Level II Notifiable Change; widening outside PAR requires Level I Supplement.',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (Within Validated PAR)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (IPC Relaxation)',
          filingTier: 'Level II Notifiable Change',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.4',
            'Process validation data proving CQAs remain in spec at the widened IPC boundary',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Relaxation of Limits)',
            regulatoryExcerpt:
              'Relaxation of an approved Drug Product IPC limit within validated process boundaries requires a Level II Notifiable Change.',
            ichReference: 'ICH Q8(R2) & ICH Q6B',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Widening Beyond Validated Range)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (IPC Widening Outside PAR)',
          filingTier: 'Level I Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & updated Module 3.2.P.3.4 / 3.2.P.3.5',
            'Edge-of-failure validation batches at widened IPC limit & ICH Q5E comparability',
            'Comparative stability data & sterility assurance justification',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (IPC Relaxation Outside Validated Range)',
            regulatoryExcerpt:
              'Widening a DP IPC outside validated operating boundaries requires full revalidation and Level I Supplement approval.',
            ichReference: 'ICH Q5E & PIC/S Annex 1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the widened DP IPC limit executed strictly per an approved DP Design Space or PACMP (B.II.g.5.c)?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.5.e, widening approved DP in-process limits that may have a significant effect on overall DP quality requires a Type II variation.',
        if_yes: {
          classification: 'EMA Type IB (Approved DP Design Space / PACMP Implementation)',
          subCode: 'EMA B.II.g.5.c (Approved PACMP)',
          filingTier: 'Type IB — Biological PACMP Implementation',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.g.5.c) & Design Space / PACMP verification',
            'Updated Module 3.2.P.3.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.g.5.c & B.II.b.5.e',
            regulatoryExcerpt:
              'Implementation of pre-agreed boundary adjustments under an approved biological PACMP follows Type IB.',
            ichReference: 'ICH Q12 & ICH Q8(R2)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Widening of Approved DP In-Process Limits)',
          subCode: 'EMA B.II.b.5.e',
          filingTier: 'Type II — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II (B.II.b.5.e) & Module 2.3 QOS',
            'Process characterization / edge-of-failure data proving CQAs remain controlled (3.2.P.3.5)',
            'ICH Q5E comparability & comparative stability data',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.e (Widening Approved In-Process Limits)',
            regulatoryExcerpt:
              'Widening of the approved IPC limits, which may have a significant effect on the overall quality of the finished product, is classified as Type II.',
            ichReference: 'ICH Q8(R2) & ICH Q5E',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the widened DP IPC limit supported by an FDA-approved Comparability Protocol (21 CFR 601.12(e)) designating CBE-30?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3.3, widening an approved IPC limit requires a Prior Approval Supplement (PAS).',
        if_yes: {
          classification: 'USFDA CBE-30 (Approved Comparability Protocol)',
          subCode: '21 CFR 601.12(e) / CP Execution — IPC Limit',
          filingTier: 'Moderate Change — CBE-30 via Approved CP',
          severity: 'moderate',
          timeline: '30 calendar days waiting period',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) citing approved CP & updated Module 3.2.P.3.4',
            'Validation data meeting CP acceptance criteria',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(e) & Appendix 3.2.P.3.3',
            regulatoryExcerpt:
              'When an approved Comparability Protocol explicitly provides CBE-30 reporting for an IPC adjustment and all criteria pass, CBE-30 applies.',
            ichReference: 'ICH Q12 & 21 CFR 601.12(e)',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement — Widening DP IPC Limit)',
          subCode: '21 CFR 601.12(b) / Appendix 3.2.P.3.3 (Widening IPC)',
          filingTier: 'Major Change — PAS (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & updated Module 3.2.P.3.4 / 3.2.P.3.5',
            'Process validation demonstrating unchanged DP CQAs at widest range & ICH Q5E comparability',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3.3 (Widening IPC)',
            regulatoryExcerpt:
              'Widening an approved Drug Product In-Process Control acceptance criterion requires a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & ICH Q6B',
          },
        },
      },
    },
  },
  {
    id: 'B.II.b.5.f',
    code: 'B.II.b.5.f',
    section: 'B.II',
    sectionTitle: 'Drug Product (DP) & Packaging',
    title: 'Addition or replacement of DP In-Process Control (IPC) triggered by a safety or quality issue',
    description:
      'Addition, tightening, or replacement of an In-Process Control test or limit during Drug Product manufacture prompted by an unexpected manufacturing deviation, CAPA, or safety/quality issue.',
    keywords: [
      'B.II.b.5.f',
      'safety quality issue ipc',
      'capa ipc',
      'remediation ipc',
      'unexpected event ipc',
    ],
    cmcImpact: 'DP Manufacturing & Fill-Finish',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Covers adding sub-visible particle or filter integrity checks following a fill-line excursion or deviation CAPA.',
      'Recombinant Protein': 'Document root-cause effectiveness and 3-lot CAPA verification batches.',
      Vaccine: 'Confirm remediation IPC does not mask upstream contamination or potency drift.',
      'Cell & Gene Therapy': 'Coordinate remediation IPC changes closely with CBER/CAT/CDSCO if patient-lot release is impacted.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the remediation IPC strictly add/tighten control using a validated method without changing manufacturing steps or relaxing any specification?',
        conditionTooltip:
          'Under CDSCO Section 4.2.2, IPC changes arising from an unexpected manufacturing or quality event require Level II Notifiable Change (or Level I Supplement if coupled with process modifications).',
        if_yes: {
          classification: 'CDSCO Level II — Notifiable Change (CAPA / Quality-Issue IPC Update)',
          subCode: 'CDSCO Sec. 4.2.2 / Level II (Quality-Triggered IPC)',
          filingTier: 'Level II Notifiable Change',
          severity: 'moderate',
          timeline: '15-day acknowledgement opinion window',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Notifiable Change & updated Module 3.2.P.3.4',
            'CAPA / root-cause investigation summary & 3-lot verification data',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (In-Process Controls — Conditions Not Met)',
            regulatoryExcerpt:
              'When addition or tightening of a DP IPC stems from an unexpected manufacturing event or CAPA remediation, Level II Notifiable Change review is required.',
            ichReference: 'ICH Q10 & ICH Q6B',
          },
        },
        if_no: {
          classification: 'CDSCO Level I — Supplement (Remediation Coupled With Process/Spec Change)',
          subCode: 'CDSCO Sec. 4.2.2 / Level I (Remediation Process/IPC Change)',
          filingTier: 'Level I Supplement (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days DCGI review',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Supplement & complete CAPA + process/analytical revalidation package',
            'Updated Module 3.2.P.3.4 / 3.2.P.3.5',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry: Post-Approval Changes in Biological Products (Doc No. PAC/1108, Ver 1.1)',
            sectionClause: 'Section 4.2.2 (Quality Remediation Process Impact)',
            regulatoryExcerpt:
              'IPC changes arising from quality issues that alter manufacturing parameters or specifications require Level I Supplement approval.',
            ichReference: 'ICH Q10 & ICH Q5E',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the safety/quality-issue IPC change limited to adding or tightening an IPC control (B.II.b.5.f Type IB) without relaxing limits or altering DP specifications?',
        conditionTooltip:
          'Under EMA 2013/C 223/01 B.II.b.5.f, addition or replacement of an in-process test as a result of a safety or quality issue is classified as Type IB.',
        if_yes: {
          classification: 'EMA Type IB (IPC Addition/Replacement Due to Safety or Quality Issue)',
          subCode: 'EMA B.II.b.5.f',
          filingTier: 'Type IB — Quality/Safety Remediation IPC Update',
          severity: 'moderate',
          timeline: '30 calendar days assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type IB (B.II.b.5.f) & Module 1.0 Cover Letter',
            'Deviation/CAPA investigation report & updated Module 3.2.P.3.4',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.f (Safety or Quality Issue IPC Change)',
            regulatoryExcerpt:
              'Addition or replacement of an in-process test as a result of a safety or quality issue is classified as Type IB.',
            ichReference: 'EU GMP Chapter 1 & ICH Q10',
          },
        },
        if_no: {
          classification: 'EMA Type II (Remediation Coupled With Significant Process/Spec Change)',
          subCode: 'EMA B.II.b.5.z / Type II',
          filingTier: 'Type II — Prior Approval Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF Type II & Module 2.3 Quality Overall Summary',
            'Full root-cause CAPA, process revalidation, and batch impact report',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.5.f & B.II.b.5.e',
            regulatoryExcerpt:
              'Where quality remediation involves widening limits or modifying critical process steps, Type II evaluation applies.',
            ichReference: 'ICH Q10 & ICH Q8(R2)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the remediation IPC strictly add or tighten an in-process control without relaxing specifications or altering the manufacturing process?',
        conditionTooltip:
          'Under FDA June 2021 CMC Guidance Appendix 3.2.P.3.3, adding or tightening an IPC may be CBE-30 or Annual Report (if purely tightening); if coupled with process/method changes or BPDR remediation, CBE-30/PAS governs.',
        if_yes: {
          classification: 'USFDA CBE-30 / Annual Report (Remediation IPC Tightening/Addition)',
          subCode: '21 CFR 601.12(c) / 601.12(d) (Appendix 3.2.P.3.3)',
          filingTier: 'CBE-30 (CAPA / Method Validation) or Annual Report (Pure Tightening)',
          severity: 'moderate',
          timeline: '30 days (CBE-30) or next Annual Report',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (CBE-30) & updated Module 3.2.P.3.4',
            'CAPA verification & analytical qualification summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(c)/(d) & Appendix 3.2.P.3.3',
            regulatoryExcerpt:
              'Adding or tightening an IPC for quality assurance without relaxing specifications is filed via CBE-30 (if new method validation is needed) or Annual Report.',
            ichReference: '21 CFR 601.12(c)/(d) & ICH Q10',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Remediation Coupled With Process/Specification Change)',
          subCode: '21 CFR 601.12(b) — PAS (CAPA Process/Spec Change)',
          filingTier: 'Major Change — PAS (Prior Approval Required)',
          severity: 'prior_approval',
          timeline: '120–180 calendar days (4–6 month FDA review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h (PAS) & complete CAPA / BPDR assessment',
            'Updated Module 3.2.P.3.4 / 3.2.P.3.5 & stability/comparability summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (June 2021)',
            sectionClause: '21 CFR 601.12(b) & Appendix 3.2.P.3.3',
            regulatoryExcerpt:
              'Remediation changes altering critical manufacturing parameters or specifications require a Prior Approval Supplement (PAS).',
            ichReference: '21 CFR 601.12(b) & 21 CFR 600.14',
          },
        },
      },
    },
  },
];
