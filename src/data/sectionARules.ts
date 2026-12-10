import { BiologicRule } from '../types/regulatory';

export const SECTION_A_RULES: BiologicRule[] = [
  {
    id: 'A.1',
    code: 'A.1',
    section: 'A',
    sectionTitle: 'Administrative Changes',
    title: 'Change in name and/or address of Marketing Authorization Holder (MAH)',
    description:
      'Administrative update to the legal name and/or registered address of the Marketing Authorization Holder (MAH) without transfer of legal ownership or manufacturing operations.',
    keywords: [
      'A.1',
      'MAH',
      'marketing authorization holder',
      'corporate name',
      'address change',
      'headquarters',
      'applicant name',
      'license holder',
      'restructuring',
    ],
    cmcImpact: 'Administrative',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Update MAH details across Product Information, Summary of Product Characteristics (SmPC), and eCTD Module 1.',
      'Recombinant Protein': 'Verify pharmacovigilance QPPV/PSMF contact synchronization alongside MAH address update.',
      Vaccine: 'Confirm National Control Laboratory / lot-release certificate addressee updates.',
      'Cell & Gene Therapy': 'Update chain-of-identity / chain-of-custody legal entity identifiers in patient-facing labeling.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the legal entity remain unchanged (name/address update only, without transfer of Marketing Authorization to a third party)?',
        conditionTooltip:
          'If ownership transfers to a new legal entity, CDSCO treats the filing as a fresh/transfer application under NDCT Rules 2019 rather than a Minor Administrative Notification.',
        if_yes: {
          classification: 'CDSCO Minor Change (Notification)',
          subCode: 'CDSCO Cat. I (Admin A.1)',
          filingTier: 'Minor Change — Administrative Notification',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement upon acknowledgment)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Covering letter to DCGI referencing original Import/Manufacturing License & Marketing Authorization',
            'Form CT-21 / Administrative Amendment Request with fee challan',
            'Certificate of Incorporation / Registrar of Companies (RoC) name-change certificate',
            'Updated Draft Labels, Carton, and Package Insert (SmPC/PI)',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products (Quality, Safety & Efficacy)',
            sectionClause: 'Section 5.1 / Category I (Administrative Changes — A.1)',
            regulatoryExcerpt:
              'Changes in the name and/or address of the Marketing Authorization Holder, provided the legal entity remains identical, are classified as Minor Administrative Changes subject to notification with documentary legal proof.',
            ichReference: 'ICH Q12 Section 3 (Established Conditions — Administrative)',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval / MA Transfer)',
          subCode: 'CDSCO Cat. III (MA Transfer)',
          filingTier: 'Major Change — Legal Entity Transfer',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Fresh Form CT-21 / Form 44/45 transfer dossier under NDCT Rules 2019',
            'Notarized Deed of Assignment / No-Objection Certificate (NOC) from outgoing MAH',
            'Updated Pharmacovigilance System Master File (PSMF) & QPPV appointment',
            'Revised Artwork, Labels, and Legal Undertaking on post-marketing commitments',
          ],
          sourceAttribution: {
            documentTitle: 'New Drugs and Clinical Trials (NDCT) Rules, 2019 & CDSCO Post-Approval Guidance',
            sectionClause: 'NDCT Rules 2019 Rule 80 & Guidance Section 5.1',
            regulatoryExcerpt:
              'Where a change in MAH reflects a transfer of Marketing Authorization to a separate legal entity, prior approval from the Central Licensing Authority (DCGI) is mandatory before commercial distribution.',
            ichReference: 'ICH M4 Module 1 Administrative Information',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the MAH remain the same legal entity (name/address change only, not a Transfer of Marketing Authorization)?',
        conditionTooltip:
          'Under Reg. (EC) No 1234/2008, a change in name/address of the same legal entity is Type IA_IN; a transfer to a different legal entity follows Reg. (EC) No 2141/96.',
        if_yes: {
          classification: 'EMA Type IA_IN (Immediate Notification)',
          subCode: 'EMA A.1',
          filingTier: 'Type IA_IN — Minor Variation (Immediate Notification)',
          severity: 'minor',
          timeline: 'Immediate notification upon implementation (30-day EMA validation)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA eCTD Module 1.0 Cover Letter & Variation Application Form (eAF)',
            'Official chamber of commerce / company registry extract confirming legal entity continuity',
            'Updated eCTD Module 1.3.1 (SmPC, Labelling, and Package Leaflet)',
            'EMA Type IA_IN fee payment confirmation',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.1 (Administrative Changes)',
            regulatoryExcerpt:
              'Change in the name and/or address of the marketing authorisation holder: Type IA_IN provided the marketing authorisation holder shall remain the same legal entity.',
            ichReference: 'EU eCTD Module 1 Specification v3.0 / ICH M4',
          },
        },
        if_no: {
          classification: 'EMA Marketing Authorization Transfer (Prior Approval)',
          subCode: 'Reg. (EC) 2141/96 Transfer',
          filingTier: 'Special Procedure — MA Transfer (Prior Approval)',
          severity: 'prior_approval',
          timeline: '30–60 calendar days Commission Decision (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Application for Transfer of Marketing Authorization under Commission Regulation (EC) No 2141/96',
            'Joint signed Transfer Agreement between current and proposed MAH',
            'Updated Pharmacovigilance System Master File (PSMF) summary & QPPV declaration',
            'Updated Product Information (Annexes I–III) and implementation timeline',
          ],
          sourceAttribution: {
            documentTitle: 'Commission Regulation (EC) No 2141/96 & EMA Post-Authorisation Guidance',
            sectionClause: 'Article 1–4 & EMA Variations Guideline A.1 Note',
            regulatoryExcerpt:
              'A change involving transfer of the marketing authorisation to a new legal entity is excluded from Type IA A.1 and must be submitted as a formal MA Transfer application requiring prior approval.',
            ichReference: 'ICH M4 Module 1 Administrative Information',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is this solely a corporate name or address update with no transfer of BLA ownership or change in manufacturing establishments?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(3) and 21 CFR 600.12, pure name/address updates of the same legal entity are Annual Reportable; ownership transfer requires formal 21 CFR 601.12 / 314.72 notifications.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(f)(3) / Admin',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report within 60 days of BLA anniversary date)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'eCTD Module 1.2 Cover Letter & Form FDA 356h (Annual Report)',
            'Updated Form FDA 356h applicant name/address fields and DUNS/FEI verification',
            'Revised Package Insert (PI) & carton/container labeling SPL (21 CFR 601.12(f)(3))',
            'Summary of administrative change in eCTD Module 1.12 / 1.14',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(f)(3) & Section VII (Administrative / Labeling Changes)',
            regulatoryExcerpt:
              'Editorial or corporate name/address changes of the applicant that have minimal potential to adversely affect safety or effectiveness may be implemented and documented in the next Annual Report.',
            ichReference: 'ICH M4 Module 1 / FDA eCTD Guidance',
          },
        },
        if_no: {
          classification: 'USFDA BLA Ownership Transfer / CBE-30 Supplement',
          subCode: '21 CFR 601.12(c) / Ownership Transfer',
          filingTier: 'Prior Notification / Ownership Transfer Filing',
          severity: 'moderate',
          timeline: '30 calendar days CBE-30 / Transfer Acceptance',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h signed by new BLA owner accepting all post-marketing commitments',
            'Transfer letter from former BLA holder relinquishing all rights under the BLA',
            'Updated Establishment Registration / FEI mapping and Labeling SPL',
            'Confirmation of complete manufacturing & quality system continuity',
          ],
          sourceAttribution: {
            documentTitle: '21 CFR 601.12 & FDA SOPP 8401.3 (Transfer of BLA Ownership)',
            sectionClause: '21 CFR 601.12(a) & SOPP 8401.3',
            regulatoryExcerpt:
              'Transfer of an approved Biologics License Application to a new legal owner requires formal written submissions from both the former and new owners prior to assuming regulatory responsibility.',
            ichReference: 'ICH Q10 Pharmaceutical Quality System',
          },
        },
      },
    },
  },
  {
    id: 'A.2',
    code: 'A.2',
    section: 'A',
    sectionTitle: 'Administrative Changes',
    title: 'Change in (invented) name of the biological medicinal product',
    description:
      'Change to the proprietary, brand, or invented trade name of an approved biological medicinal product or biosimilar without altering INN, strength, or formulation.',
    keywords: [
      'A.2',
      'invented name',
      'brand name',
      'proprietary name',
      'trade name',
      'product name',
      'trademark',
      'naming',
    ],
    cmcImpact: 'Administrative',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Include EMA Name Review Group (NRG) / FDA POCA phonetic-orthographic look-alike sound-alike (LASA) assessment.',
      'Recombinant Protein': 'Verify biosimilar suffix/qualifier rules (e.g., FDA 4-letter biological suffix under nonproprietary naming guidance).',
      Vaccine: 'Confirm strain/valency descriptor alignment in the revised proprietary name.',
      'Cell & Gene Therapy': 'Ensure autologous/allogeneic identifier clarity on bedside chain-of-identity labels.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the proposed invented/brand name free of phonetic/orthographic confusion with existing Indian approved biological products (Trademark/LASA clearance)?',
        conditionTooltip:
          'CDSCO requires look-alike sound-alike (LASA) verification and Drugs Rules Rule 96 compliance prior to approving a brand name change.',
        if_yes: {
          classification: 'CDSCO Moderate Change (Prior Notification / Approval)',
          subCode: 'CDSCO Cat. II (Brand Name A.2)',
          filingTier: 'Moderate Change — Labeling & Brand Amendment',
          severity: 'moderate',
          timeline: '45–60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 / Application for amendment of Brand Name on Marketing Authorization',
            'Trademark registration / search report confirming no LASA conflict',
            'Updated primary, secondary carton labels, and Package Insert (Rule 96 compliance)',
            'Undertaking that INN, composition, and manufacturing process remain unchanged',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products & Drugs Rules 1945',
            sectionClause: 'Section 5.1 (A.2) & Drugs Rules Rule 96',
            regulatoryExcerpt:
              'Any change in the brand/invented name of an approved biological product requires regulatory review to prevent medication errors and ensure compliance with labeling statutes.',
            ichReference: 'ICH M4 Module 1.3 Product Information',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Name Rejection Risk — Prior Approval)',
          subCode: 'CDSCO Cat. III (LASA Review)',
          filingTier: 'Major Review — Safety / Medication Error Assessment',
          severity: 'prior_approval',
          timeline: '90 calendar days (SEC / Subject Expert Committee review)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Comprehensive LASA (Look-Alike Sound-Alike) medication error risk assessment',
            'Alternative proposed brand name list (minimum 2 backups)',
            'Pharmacovigilance risk minimization plan for transition period',
            'Mock-ups of all revised labels and prescribing information',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance on Brand Name Approval & NDCT Rules 2019',
            sectionClause: 'CDSCO Labeling & Brand Name Circular / Section 5.1',
            regulatoryExcerpt:
              'Proposed invented names posing phonetic or orthographic similarity to marketed biologics require detailed risk mitigation and explicit prior approval before market release.',
            ichReference: 'ICH Q9 Quality Risk Management',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Has the EMA Name Review Group (NRG) issued prior acceptance for the proposed invented name under the Centralised Procedure?',
        conditionTooltip:
          'For centrally authorised biologics, EMA classifies an invented name change as Type IA_IN only after NRG acceptance has been obtained.',
        if_yes: {
          classification: 'EMA Type IA_IN (Immediate Notification)',
          subCode: 'EMA A.2.a',
          filingTier: 'Type IA_IN — Centrally Authorised Product (NRG Accepted)',
          severity: 'minor',
          timeline: 'Immediate notification after implementation (NRG pre-cleared)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation Application Form (eAF) & eCTD Module 1.0 Cover Letter',
            'Copy of positive EMA Name Review Group (NRG) acceptance letter',
            'Updated Product Information (SmPC, Labelling, Package Leaflet — QRD template)',
            'Updated Annex A and mock-ups/specimens if applicable',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.2.a (Centrally Authorised Products)',
            regulatoryExcerpt:
              'Change in the (invented) name of the medicinal product for Centrally Authorised Products: Type IA_IN provided EMA Name Review Group (NRG) acceptance has been obtained prior to submission.',
            ichReference: 'EMA QRD Template v10 / ICH M4 Module 1.3',
          },
        },
        if_no: {
          classification: 'EMA Type IB (Prior Notification)',
          subCode: 'EMA A.2.b',
          filingTier: 'Type IB — Non-Centralised or Pending Name Review',
          severity: 'moderate',
          timeline: '30 calendar days assessment (Do not implement before 30-day acceptance)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation Application Form (eAF) & Justification for proposed invented name',
            'Name safety / phonetic-orthographic LASA screening analysis across EU languages',
            'Updated SmPC, Labelling, and Package Leaflet across all EU member state translations',
            'Confirmation of identical INN, strength, and pharmaceutical form',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.2.b',
            regulatoryExcerpt:
              'Where NRG pre-acceptance does not apply (e.g., MRP/DCP procedures or unreviewed invented names), the change is classified as Type IB requiring assessment before implementation.',
            ichReference: 'ICH Q9 Quality Risk Management (Medication Error)',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change strictly a proprietary name update that has already received FDA DMEPA (Division of Medication Error Prevention and Analysis) conditional approval?',
        conditionTooltip:
          'Under 21 CFR 601.12(f), proprietary name changes require FDA DMEPA review via a Prior Approval Supplement (PAS) unless previously cleared.',
        if_yes: {
          classification: 'USFDA CBE-0 / Labeling Supplement (Pre-Cleared Name)',
          subCode: '21 CFR 601.12(f)(2) (Pre-Cleared)',
          filingTier: 'CBE-0 — Labeling Update Post-DMEPA Clearance',
          severity: 'moderate',
          timeline: 'Immediate implementation upon filing (with DMEPA concurrence letter)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter citing DMEPA acceptance date',
            'Copy of FDA DMEPA Proprietary Name Review acceptance letter',
            'Clean and annotated Prescribing Information, Carton/Container labels, and SPL',
            'Updated Medication Guide / IFU (if applicable)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: Contents of a Complete Submission for the Evaluation of Proprietary Names & 21 CFR 601.12(f)',
            sectionClause: '21 CFR 601.12(f)(2) & FDA Proprietary Name Guidance Section IV',
            regulatoryExcerpt:
              'When a proprietary name has undergone formal DMEPA phonetic/orthographic safety evaluation and received written clearance, final labeling implementation may proceed via labeling supplement.',
            ichReference: 'ICH M4 Module 1.14 Labeling',
          },
        },
        if_no: {
          classification: 'USFDA PAS (Prior Approval Supplement)',
          subCode: '21 CFR 601.12(f)(1)',
          filingTier: 'Prior Approval Supplement (PAS) — DMEPA Review',
          severity: 'prior_approval',
          timeline: '180 calendar days (4–6 months PDUFA/BsUFA goal; Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h marked "Prior Approval Supplement — Proprietary Name Review"',
            'POCA (Phonetic and Orthographic Computer Analysis) & FMEA medication error study',
            'Simulated clinical use / prescription interpretation testing report',
            'Draft revised Carton, Vial, and Prescribing Information labeling (SPL)',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(f)(1) & Section VII (Labeling Changes)',
            regulatoryExcerpt:
              'A change to a biological product proprietary name requires FDA Prior Approval Supplement (PAS) review by DMEPA to mitigate medication errors before marketing.',
            ichReference: 'ICH Q9 Quality Risk Management',
          },
        },
      },
    },
  },
  {
    id: 'A.4',
    code: 'A.4',
    section: 'A',
    sectionTitle: 'Administrative Changes',
    title: 'Change in name and/or address of DS/DP manufacturer or batch release site (no physical relocation)',
    description:
      'Administrative change in the legal name or street/postal re-designation of an already approved Drug Substance (DS), Drug Product (DP), or batch release site with zero physical relocation of equipment, suites, or personnel.',
    keywords: [
      'A.4',
      'manufacturer name',
      'site name',
      'address change',
      'no physical relocation',
      'batch release site',
      'rebranding',
      'FEI',
      'GMP certificate',
    ],
    cmcImpact: 'Administrative',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Confirm GMP / Manufacturing Authorization certificate reflects the updated site name before release.',
      'Recombinant Protein': 'Verify DS and DP batch release records reference the updated site designation.',
      Vaccine: 'Notify Official Medicines Control Laboratory (OMCL) / NCL for batch release certificate synchronization.',
      'Cell & Gene Therapy': 'Update apheresis/cryopreservation facility identifiers in eCTD Module 3.2.P.3.1.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the physical facility, cleanroom suite, equipment, and quality system 100% identical (administrative re-naming/postal re-numbering only)?',
        conditionTooltip:
          'Any physical relocation of manufacturing suites or utilities is NOT A.4 — it must be evaluated under B.I.a.1.e / B.I.a.1.f as a new manufacturing site.',
        if_yes: {
          classification: 'CDSCO Minor Change (Notification)',
          subCode: 'CDSCO Cat. I (Admin A.4)',
          filingTier: 'Minor Change — Administrative Site Update',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form CT-21 / Administrative Notification Letter to CDSCO',
            'Updated State FDA / WHO-GMP Certificate & Manufacturing License bearing new site name/address',
            'Written declaration confirming zero physical relocation, equipment change, or QMS change',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.P.3.1 manufacturer section',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.1 / Category I (Administrative Changes — A.4)',
            regulatoryExcerpt:
              'Change in the name and/or address of a manufacturer or importer of the active substance or finished product where the physical location and manufacturing operations remain completely unchanged is a Minor Change.',
            ichReference: 'ICH Q10 Pharmaceutical Quality System',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Physical Site Relocation)',
          subCode: 'CDSCO Cat. III (New/Relocated Site)',
          filingTier: 'Major Change — Physical Facility Transfer (Prior Approval)',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval + Potential Inspection)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Full Form CT-21 Major Change application for new manufacturing site',
            'Process Performance Qualification (PPQ) / 3 consecutive lot validation data',
            'ICH Q5E analytical comparability protocol and report',
            'New Site Master File (SMF), GMP certificate, and CDSCO inspection readiness dossier',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.2 (Drug Substance / Drug Product Manufacturing Site Change)',
            regulatoryExcerpt:
              'Physical relocation of biological manufacturing operations constitutes a new manufacturing site requiring full qualification, comparability data, and prior CDSCO approval.',
            ichReference: 'ICH Q5E & ICH Q11',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the physical location of the manufacturing site remain unchanged (no relocation of buildings, cleanrooms, or equipment)?',
        conditionTooltip:
          'Under EMA Variations Guidelines A.4, only name/postal address changes without physical movement qualify as Type IA.',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA A.4',
          filingTier: 'Type IA — Minor Administrative Variation',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report) or immediate if impacting Annex II',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation Application Form (eAF) & Module 1.0 Cover Letter',
            'Updated EudraGMDP Manufacturing Authorisation / GMP certificate',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.P.3.1 & Annex II (if batch release site)',
            'Declaration confirming manufacturing site remains in the same physical location',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.4',
            regulatoryExcerpt:
              'Change in the name and/or address of a manufacturer (including active substance manufacturer, finished product manufacturer, or batch release site): Type IA provided the manufacturing site remains in the same physical location.',
            ichReference: 'EU GMP Part I & II / ICH M4Q 3.2.S.2.1',
          },
        },
        if_no: {
          classification: 'EMA Type II (Physical Relocation of Biologic Site)',
          subCode: 'EMA B.I.a.1.e / B.II.b.1',
          filingTier: 'Type II — Major Quality Variation (Prior Approval)',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Full eCTD Module 3.2.S.2 / 3.2.P.3 site qualification & validation package',
            'ICH Q5E analytical comparability report across 3 commercial-scale batches',
            'Valid EU GMP certificate for the new physical site',
            'Quality Overall Summary (QOS) & updated Module 1.2 eAF',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.4 Cross-Reference to B.I.a.1 / B.II.b.1',
            regulatoryExcerpt:
              'Any physical move of biological manufacturing or batch release operations to a new building or facility is excluded from A.4 and requires assessment as a site addition/replacement (Type II).',
            ichReference: 'ICH Q5E Comparability of Biotechnological/Biological Products',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the physical facility (FEI number, building, cleanroom suite, and equipment) remain unchanged?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(3), legal entity name or postal updates at the same FEI are Annual Reportable; physical relocation is a PAS under 21 CFR 601.12(b).',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(f)(3) / A.4',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report in next Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated FDA Establishment Registration / FEI confirmation',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.P.3.1 & labeling manufacturer line',
            'Statement confirming no physical relocation or equipment change occurred',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(f)(3) & Section IV (Manufacturing Site Administrative Updates)',
            regulatoryExcerpt:
              'A change solely in the corporate name or street address designation of an existing approved biological manufacturing site without physical relocation has minimal potential to adversely affect product quality and is Annual Reportable.',
            ichReference: 'ICH M4Q Section 3.2.S.2.1 / 3.2.P.3.1',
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
            'Form FDA 356h marked Prior Approval Supplement (PAS)',
            'Updated Module 3.2.S.2 / 3.2.P.3 facility description, HVAC, WFI, and viral segregation',
            'PPQ / 3-lot validation & ICH Q5E comparability data',
            'Stability commitment on first 3 commercial batches manufactured at relocated site',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2)(i) & Section IV.A (Sites)',
            regulatoryExcerpt:
              'Moving manufacturing operations to a different physical building or site introduces substantial potential to adversely affect product quality and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q5E & ICH Q7 GMP',
          },
        },
      },
    },
  },
  {
    id: 'A.5.a',
    code: 'A.5.a',
    section: 'A',
    sectionTitle: 'Administrative Changes',
    title: 'Change in name/address of Quality Control (QC) testing site',
    description:
      'Administrative change in the corporate name or postal address of an already approved Quality Control (QC) analytical, microbiological, or bioassay testing laboratory with no physical relocation.',
    keywords: [
      'A.5.a',
      'QC site name',
      'testing site name',
      'laboratory address',
      'QC lab administrative',
      'no physical relocation',
    ],
    cmcImpact: 'Administrative',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Confirm contract testing lab GMP/ISO 17025 accreditation reflects the updated name.',
      'Recombinant Protein': 'Update Quality Agreement and eCTD Module 3.2.S.2.1 / 3.2.P.3.1.',
      Vaccine: 'Verify animal/bioassay lab accreditation certificate consistency.',
      'Cell & Gene Therapy': 'Update rapid sterility/mycoplasma testing lab name in QMS.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does the QC laboratory remain in the exact same physical location with unchanged analysts, instruments, and GLP/GMP accreditation?',
        conditionTooltip:
          'Physical relocation of a QC lab or addition of a new biological QC site falls under A.5.b, not A.5.a.',
        if_yes: {
          classification: 'CDSCO Minor Change (Notification)',
          subCode: 'CDSCO Cat. I (Admin A.5.a)',
          filingTier: 'Minor Change — Administrative Notification',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Notification letter to CDSCO with updated QC laboratory name/address',
            'Updated GLP / GMP approval certificate for the testing laboratory',
            'Updated Quality Agreement & Module 3.2.S.2.1 / 3.2.P.3.1',
            'Confirmation of zero physical relocation or analytical instrument movement',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.1 / Category I (Administrative Changes — A.5.a)',
            regulatoryExcerpt:
              'Administrative name or address updates of an approved quality control testing facility with no physical move or equipment re-qualification are categorized as Minor Changes.',
            ichReference: 'ICH Q10 Pharmaceutical Quality System',
          },
        },
        if_no: {
          classification: 'CDSCO Moderate/Major Change (New QC Testing Site)',
          subCode: 'CDSCO Cat. II/III (A.5.b)',
          filingTier: 'Moderate/Major Change — Method Transfer Required',
          severity: 'prior_approval',
          timeline: '60–90 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application for QC testing site relocation/addition',
            'Comparative analytical method transfer / co-validation report',
            'Valid GMP / NABL / ISO 17025 certificate for new QC laboratory',
            'Updated eCTD Module 3.2.S.4 / 3.2.P.5 control sections',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3 (Analytical Testing Site Addition/Relocation)',
            regulatoryExcerpt:
              'Relocation of biological/immunochemical QC testing laboratories requires formal method transfer data and CDSCO prior approval before batch release testing.',
            ichReference: 'ICH Q2(R2) Validation of Analytical Procedures',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does the QC testing site remain at the exact same physical location (no physical laboratory relocation)?',
        conditionTooltip:
          'Under EMA Variations Guidelines A.5.a, only non-relocated QC testing sites named in the dossier (excluding batch release sites) qualify as Type IA.',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA A.5.a',
          filingTier: 'Type IA — Minor Administrative Variation',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation Application Form (eAF) & Module 1.0 Cover Letter',
            'Updated EudraGMDP / national GMP certificate for the QC testing site',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.P.3.1',
            'Declaration that physical location and analytical operations are unchanged',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.5.a',
            regulatoryExcerpt:
              'Change in the name and/or address of a manufacturer/importer of the finished product (including quality control sites): Type IA when the physical location remains unchanged.',
            ichReference: 'EU GMP Annex 15 / ICH M4Q',
          },
        },
        if_no: {
          classification: 'EMA Type II / Type IB (QC Site Addition/Replacement)',
          subCode: 'EMA A.5.b / B.I.a.1 / B.II.b.2',
          filingTier: 'Type IB or Type II — Dependent on Biological Assay Scope',
          severity: 'moderate',
          timeline: '30–60 calendar days assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA Variation eAF & eCTD Module 3.2.S.2.1 / 3.2.P.3.1 update',
            'Method transfer protocol and summary report per ICH Q2(R2)',
            'Valid GMP certificate for the relocated testing site',
            'Quality Overall Summary update',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.5.b / B.II.b.2',
            regulatoryExcerpt:
              'Physical relocation of a biological QC testing laboratory requires method transfer demonstration and regulatory evaluation prior to routine testing.',
            ichReference: 'ICH Q2(R2) Validation of Analytical Procedures',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Is the change purely an administrative name/address update at the exact same physical laboratory facility (same FEI)?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(3), pure name/address updates of an existing testing facility are Annual Reportable.',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(f)(3) / A.5.a',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report in Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated testing laboratory name/address in eCTD Module 3.2.S.2.1 / 3.2.P.3.1',
            'Confirmation of unchanged FEI and analytical procedures',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(f)(3) & Section IV (Testing Sites)',
            regulatoryExcerpt:
              'Administrative name or address modifications of an already approved QC testing site without physical movement or method changes have minimal potential to adversely affect product quality.',
            ichReference: 'ICH M4Q Section 3.2.S.2.1',
          },
        },
        if_no: {
          classification: 'USFDA CBE-30 / PAS (Physical QC Site Change)',
          subCode: '21 CFR 601.12(c)/(b)',
          filingTier: 'CBE-30 or PAS — Method Transfer Required',
          severity: 'moderate',
          timeline: '30–180 calendar days (Wait for CBE-30 / PAS clearance)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 3.2.S.4 / 3.2.P.5 updates',
            'Comparative method transfer report across representative lots',
            'Updated FDA Establishment Registration / FEI and cGMP audit summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section IV.B',
            regulatoryExcerpt:
              'Relocating QC release or stability testing to a new physical laboratory requires comparative analytical transfer data under CBE-30 (for non-potency tests) or PAS (for biological potency/safety assays).',
            ichReference: 'ICH Q2(R2) & FDA Analytical Procedures Guidance',
          },
        },
      },
    },
  },
  {
    id: 'A.5.b',
    code: 'A.5.b',
    section: 'A',
    sectionTitle: 'Administrative Changes',
    title: 'Addition or replacement of a biological/immunochemical QC batch release testing site',
    description:
      'Addition or replacement of a Quality Control laboratory responsible for performing biological, immunochemical, cell-based potency, or batch release testing of a biologic Drug Substance or Drug Product.',
    keywords: [
      'A.5.b',
      'QC batch release',
      'biological testing site',
      'immunochemical',
      'ELISA',
      'bioassay lab',
      'contract testing lab',
      'addition of testing site',
      'replacement of QC site',
    ],
    cmcImpact: 'Analytical & Specifications',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Requires full transfer/co-validation for ADCC/CDC, cell-based potency, ELISA, and HCP assays.',
      'Recombinant Protein': 'Demonstrate inter-laboratory precision and accuracy across 3 DS/DP batches.',
      Vaccine: 'Verify in-vivo/in-vitro antigenic potency and adjuvant characterization transfer.',
      'Cell & Gene Therapy': 'Include rapid sterility, RCL/RCR, VCN (ddPCR), and CAR expression flow cytometry transfer.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Is the added site strictly performing routine physico-chemical/compendial tests only (NO biological, immunochemical, or potency assay)?',
        conditionTooltip:
          'Under CDSCO guidelines, adding a biological/immunochemical/potency QC release lab always requires Prior Approval (Cat. III); purely compendial physico-chemical labs may qualify as Cat. II.',
        if_yes: {
          classification: 'CDSCO Moderate Change (Physico-Chemical QC Lab)',
          subCode: 'CDSCO Cat. II (Non-Biological QC)',
          filingTier: 'Moderate Change — Prior Notification / Approval',
          severity: 'moderate',
          timeline: '60 calendar days',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 application & updated Module 3.2.P.3.1 / 3.2.S.2.1',
            'Valid GMP / NABL ISO 17025 accreditation certificate',
            'Method verification / transfer summary report for compendial assays',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3.2 (Addition of Physico-Chemical QC Testing Site)',
            regulatoryExcerpt:
              'Addition of a GMP-certified QC site restricted to compendial physico-chemical testing with documented method verification is processed as a Moderate Change.',
            ichReference: 'ICH Q2(R2) Validation of Analytical Procedures',
          },
        },
        if_no: {
          classification: 'CDSCO Major Change (Prior Approval Required)',
          subCode: 'CDSCO Cat. III (Biological QC Release Site)',
          filingTier: 'Major Change — Biological/Immunochemical QC Site',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form CT-21 Major Change application to CDSCO Biologicals Division',
            'Side-by-side method transfer & co-validation report for biological/immunochemical potency assays',
            'Valid GMP/GLP license & Quality Agreement with new QC laboratory',
            'Batch release comparative testing results on minimum 3 batches',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.3.1 (Biological / Immunochemical QC Release Testing Site)',
            regulatoryExcerpt:
              'Addition or replacement of a testing site performing biological, microbiological, or immunochemical batch release assays requires full method transfer validation and Prior Approval from CDSCO.',
            ichReference: 'ICH Q2(R2) & ICH Q6B Section 2.1',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Is the site strictly limited to non-biological physico-chemical tests (i.e., NO biological, immunological, or immunochemical method)?',
        conditionTooltip:
          'Under EMA Variations Guidelines B.II.b.2.a vs. B.II.b.2.b, biological/immunological/immunochemical QC release sites are Type II (no Type IB downgrade).',
        if_yes: {
          classification: 'EMA Type IA_IN / Type IB (Non-Biological QC Site)',
          subCode: 'EMA B.II.b.2.a',
          filingTier: 'Type IA_IN (if same EU/EEA GMP) or Type IB',
          severity: 'moderate',
          timeline: '30 calendar days (Type IB)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA eAF & eCTD Module 1.0 Cover Letter',
            'Valid EU GMP certificate / EudraGMDP entry for the testing site',
            'Updated Module 3.2.P.3.1 / 3.2.S.2.1 and method transfer summary',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.2.a',
            regulatoryExcerpt:
              'Replacement or addition of a site where batch control/testing takes place for non-biological/non-immunochemical tests: Type IA (conditions met) or Type IB.',
            ichReference: 'EU GMP Annex 15 / ICH Q2(R2)',
          },
        },
        if_no: {
          classification: 'EMA Type II (Prior Approval Required)',
          subCode: 'EMA B.II.b.2.b / B.I.a.1.j',
          filingTier: 'Type II — Biological / Immunochemical QC Site',
          severity: 'prior_approval',
          timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'EMA eAF Type II & eCTD Module 1.0 Cover Letter',
            'Complete analytical method transfer & co-validation report for biological/immunochemical assays (ELISA, bioassay, HCP)',
            'Valid EU GMP certificate & QP Declaration for the new testing site',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.P.3.1 and Quality Overall Summary (QOS)',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section B.II.b.2.b & B.I.a.1.j',
            regulatoryExcerpt:
              'Addition or replacement of a quality control testing site performing biological, immunological, or immunochemical methods for a biological medicinal product is classified as a Type II variation.',
            ichReference: 'ICH Q2(R2) & ICH Q6B',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does the new QC testing site have a satisfactory cGMP compliance status AND are ONLY non-biological/compendial tests (no potency/bioassay) transferred?',
        conditionTooltip:
          'Under 21 CFR 601.12, adding a contract lab for biological potency/immunochemical release requires PAS unless covered by an approved Comparability Protocol or compendial-only CBE-30.',
        if_yes: {
          classification: 'USFDA CBE-30 (Changes Being Effected in 30 Days)',
          subCode: '21 CFR 601.12(c)(2)',
          filingTier: 'Moderate Change — CBE-30 Supplement',
          severity: 'moderate',
          timeline: '30 calendar days waiting period after FDA receipt',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Form FDA 356h marked "CBE-30" & eCTD Module 1.2 Cover Letter',
            'Site FEI / Establishment Registration & recent FDA inspectional history',
            'Method verification / transfer protocol and results in Module 3.2.S.4 / 3.2.P.5',
            'Updated Quality Agreement summary',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(c)(2) & Section IV.B (Quality Control Testing Laboratories)',
            regulatoryExcerpt:
              'Addition of a cGMP-compliant testing site for non-potency, physico-chemical, or compendial tests with completed method transfer may be filed as a CBE-30 supplement.',
            ichReference: 'ICH Q2(R2) Validation of Analytical Procedures',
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
            'Full inter-laboratory method transfer & qualification report for biological potency / ELISA / immunochemical assays',
            'Valid cGMP compliance history & FDA FEI for the contract testing laboratory',
            'Updated Module 3.2.S.2.1 / 3.2.P.3.1 & comparative lot release data',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(b)(2) & Section IV.B (Biological Potency Testing Sites)',
            regulatoryExcerpt:
              'Addition or replacement of a laboratory performing critical biological potency, bioassay, or immunochemical release testing has substantial potential to affect product quality and requires a Prior Approval Supplement (PAS).',
            ichReference: 'ICH Q6B & FDA Guidance on Analytical Procedures',
          },
        },
      },
    },
  },
  {
    id: 'A.7',
    code: 'A.7',
    section: 'A',
    sectionTitle: 'Administrative Changes',
    title: 'Deletion of manufacturing sites (DS, DP, packaging, or testing)',
    description:
      'Removal or decommissioning of an approved Drug Substance, Drug Product, primary/secondary packaging, or Quality Control testing site from the approved Marketing Authorization / BLA while at least one approved site remains active.',
    keywords: [
      'A.7',
      'deletion of site',
      'remove manufacturing site',
      'site decommissioning',
      'drop site',
      'delete testing site',
      'delete packaging site',
    ],
    cmcImpact: 'Administrative',
    requiresIchQ5e: false,
    modalityNotes: {
      mAb: 'Ensure remaining approved DS/DP site(s) cover full commercial supply and stability commitments.',
      'Recombinant Protein': 'Verify ongoing stability batches from the deleted site are tracked to completion.',
      Vaccine: 'Confirm remaining site batch release capacity prevents public health supply shortage.',
      'Cell & Gene Therapy': 'Validate patient slot continuity across remaining viral vector or cell processing centers.',
    },
    agencies: {
      CDSCO: {
        conditionQuestion:
          'Does at least one fully approved and active manufacturing/testing site remain on the license for every deleted operation?',
        conditionTooltip:
          'Deleting the sole approved site without a replacement approved site is not permitted as a simple deletion.',
        if_yes: {
          classification: 'CDSCO Minor Change (Notification)',
          subCode: 'CDSCO Cat. I (Admin A.7)',
          filingTier: 'Minor Change — Site Deletion Notification',
          severity: 'minor',
          timeline: '30 calendar days (Notify & Implement)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form CT-21 Notification Letter requesting deletion of specified site',
            'Confirmation that an active approved site remains for all manufacturing/testing steps',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.P.3.1 & Manufacturing License schedule',
            'Disposition plan for remaining inventory and ongoing stability lots from deleted site',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.1 / Category I (Administrative Changes — A.7)',
            regulatoryExcerpt:
              'Deletion of a manufacturing, packaging, or testing site where at least one approved site remains registered for the respective function is classified as a Minor Change.',
            ichReference: 'ICH Q10 Pharmaceutical Quality System',
          },
        },
        if_no: {
          classification: 'CDSCO Major / Supply Continuity Hold',
          subCode: 'CDSCO Cat. III (Sole Site Deletion)',
          filingTier: 'Prior Approval Required — Replacement Site Needed',
          severity: 'prior_approval',
          timeline: '90–120 calendar days (Cannot delete sole site without replacement)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Concurrent replacement manufacturing site Major Change dossier (Form CT-21)',
            'Supply continuity and market inventory transition plan',
            'Withdrawal/surrender request if product is being discontinued',
          ],
          sourceAttribution: {
            documentTitle: 'CDSCO Guidance for Industry on Post-Approval Changes in Biological Products',
            sectionClause: 'Section 5.1 (A.7) & NDCT Rules 2019',
            regulatoryExcerpt:
              'A manufacturing or release site cannot be deleted via minor notification if doing so leaves the Marketing Authorization without an approved site for that critical step.',
            ichReference: 'ICH Q10 Supply Chain Continuity',
          },
        },
      },
      EMA: {
        conditionQuestion:
          'Does at least one approved site remain in the Marketing Authorization for the relevant manufacturing, batch release, or testing operation?',
        conditionTooltip:
          'Under EMA Variations Guidelines A.7, deletion of a site is Type IA provided another approved site remains for that step.',
        if_yes: {
          classification: 'EMA Type IA (Do and Tell)',
          subCode: 'EMA A.7',
          filingTier: 'Type IA — Minor Administrative Variation',
          severity: 'minor',
          timeline: 'Notify within 12 months (Annual Report; immediate if Annex II batch release site)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'EMA Variation Application Form (eAF) & Module 1.0 Cover Letter',
            'Updated eCTD Module 3.2.S.2.1 / 3.2.P.3.1 (and Annex II / Package Leaflet if batch release site)',
            'Confirmation that an approved site remains active for all operations',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.7',
            regulatoryExcerpt:
              'Deletion of manufacturing sites for an active substance, intermediate or finished product, packaging site, manufacturer responsible for batch release, site where batch control takes place, or supplier: Type IA provided at least one approved site remains.',
            ichReference: 'EU eCTD Module 3.2.S.2.1 / 3.2.P.3.1',
          },
        },
        if_no: {
          classification: 'EMA Invalid / Concurrent Replacement Required (Type II)',
          subCode: 'EMA A.7 Excluded — Replacement Site Required',
          filingTier: 'Prior Approval Required — Concurrent Replacement Filing',
          severity: 'prior_approval',
          timeline: '60–90 calendar days (Grouped with replacement site Type II)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Grouped Variation eAF adding replacement site alongside deletion of legacy site',
            'Full site qualification and ICH Q5E comparability data for replacement site',
            'Product shortage / supply continuity notification under EMA Article 23a if applicable',
          ],
          sourceAttribution: {
            documentTitle: 'EMA Variations Classification Guidelines (2013/C 223/01)',
            sectionClause: 'Annex Section A.7 Condition 1',
            regulatoryExcerpt:
              'Condition 1 of A.7 mandates that there should still be at least one site/manufacturer remaining in the dossier performing the same function; otherwise, A.7 cannot be used.',
            ichReference: 'ICH Q10 Pharmaceutical Quality System',
          },
        },
      },
      USFDA: {
        conditionQuestion:
          'Does at least one approved facility remain on the BLA for the discontinued function, with no change to product distribution or stability commitments?',
        conditionTooltip:
          'Under 21 CFR 601.12(f)(3), deleting a redundant approved site is Annual Reportable (with drug shortage notification rules considered if capacity is impacted).',
        if_yes: {
          classification: 'USFDA Annual Report (AR)',
          subCode: '21 CFR 601.12(f)(3) / Site Deletion',
          filingTier: 'Minor Change — Annual Report',
          severity: 'minor',
          timeline: 'Notify & Implement (report in next Annual Report)',
          implementationRule: 'Notify & Implement',
          dossierChecklist: [
            'Form FDA 356h & eCTD Module 1.2 Cover Letter',
            'Updated Module 3.2.S.2.1 / 3.2.P.3.1 removing the decommissioned facility',
            'Confirmation of remaining approved active site(s) and ongoing stability coverage',
          ],
          sourceAttribution: {
            documentTitle: 'FDA Guidance: CMC Changes to an Approved Application: Certain Biological Products (21 CFR 601.12)',
            sectionClause: '21 CFR 601.12(f)(3) & Section IV (Deletion of Duplicate Sites)',
            regulatoryExcerpt:
              'Deletion of a duplicate or redundant approved manufacturing or testing facility when at least one approved site remains active has minimal potential to adversely affect product quality and is Annual Reportable.',
            ichReference: 'ICH M4Q Section 3.2.S.2.1',
          },
        },
        if_no: {
          classification: 'USFDA PAS / FDASIA Section 506C Shortage Notification',
          subCode: '21 CFR 601.12(b) / 21 CFR 600.82',
          filingTier: 'Prior Approval Required — Replacement or Discontinuance Filing',
          severity: 'prior_approval',
          timeline: '180 calendar days (plus 6-month advance notice under 21 CFR 600.82 if discontinuance)',
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            'Prior Approval Supplement (PAS) qualifying the replacement facility OR 21 CFR 600.82 discontinuance notice',
            'Drug shortage mitigation assessment submitted to CBER/CDER Drug Shortage Staff',
            'Updated Form FDA 356h and Module 3.2.S.2 / 3.2.P.3',
          ],
          sourceAttribution: {
            documentTitle: '21 CFR 601.12(b) & 21 CFR 600.82 (Notification of Permanent Discontinuance or Interruption)',
            sectionClause: '21 CFR 600.82 & 21 CFR 601.12(b)',
            regulatoryExcerpt:
              'Removal of the sole manufacturing site for a biological product requires prior approval of a qualified replacement site or mandatory advance discontinuance notification to FDA.',
            ichReference: 'ICH Q10 Management Review',
          },
        },
      },
    },
  },
];
