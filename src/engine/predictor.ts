import { AGENCY_CONFIG } from '../data/agencyConfig';
import {
  Agency,
  AgencyBranchOutcome,
  AuditLogEntry,
  BiologicRule,
  BundlingDetection,
  ConditionAnswers,
  Modality,
  PredictionResult,
  SubmissionProfile,
} from '../types/regulatory';

export interface ScoredRuleCandidate {
  rule: BiologicRule;
  score: number;
  matchedTerms: string[];
}

const DOMAIN_SYNONYMS: Record<string, string[]> = {
  mcb: ['master cell bank', 'b.i.a.2.a', 'cell substrate', 'clone', 'expression construct'],
  wcb: ['working cell bank', 'b.i.a.2.b', 'cell bank renewal'],
  eopc: ['end-of-production', 'livca', 'in vitro cell age', 'passage limit', 'doublings', 'b.i.a.2.c'],
  resin: ['chromatography', 'protein a', 'ion exchange', 'column', 'b.i.a.2.f', 'purification'],
  viral: ['nanofiltration', 'viral filtration', 'viral inactivation', 'viral clearance', 'tse', 'bse', 'b.i.a.2.d', 'b.i.a.2.f'],
  bioreactor: ['fermentation', 'cell culture', 'scale-up', 'perfusion', 'fed-batch', 'single-use', 'b.i.a.2.e'],
  potency: ['bioassay', 'reporter gene', 'elisa', 'immunochemical', 'analytical procedure', 'b.i.b.2.d', 'b.ii.d.2.c'],
  ipc: ['in-process control', 'in-process test', 'b.i.a.4', 'b.ii.b.5'],
  spec: ['specification', 'release limit', 'shelf-life', 'cqa', 'b.i.b.1', 'b.ii.d.1'],
  mah: ['marketing authorization holder', 'applicant', 'corporate name', 'a.1'],
  qc: ['quality control', 'testing site', 'laboratory', 'a.5.a', 'a.5.b', 'b.ii.b.2.a'],
  cep: ['certificate of suitability', 'edqm', 'starting material', 'b.i.a.1.a'],
  excipient: ['stabilizer', 'surfactant', 'buffer', 'polysorbate', 'poloxamer', 'trehalose', 'sucrose', 'cryoprotectant', 'b.ii.a.1', 'b.ii.a.3'],
  novel: ['novel excipient', 'human serum albumin', 'hsa', 'gelatin', 'b.ii.a.1.b', 'b.ii.a.3.b'],
  overage: ['overfill', 'excess fill', 'extractable volume', 'b.ii.a.4.a', 'b.ii.b.3.e'],
  diluent: ['solvent', 'reconstitution', 'swfi', 'water for injection', 'b.ii.a.6'],
  fillfinish: ['fill-finish', 'fill finish', 'aseptic filling', 'isolator', 'rabs', 'sterile filtration', 'compounding', 'b.ii.b.1.c', 'b.ii.b.3'],
  lyophilization: ['freeze-drying', 'freeze drying', 'lyophilizer', 'lyo cycle', 'residual moisture', 'b.ii.b.3.c'],
  holdtime: ['hold time', 'hold-time', 'bulk hold', 'pre-filtration hold', 'b.ii.b.3.d'],
  pfs: ['pre-filled syringe', 'prefilled syringe', 'autoinjector', 'cartridge', 'container closure', 'b.ii.e.1'],
  stopper: ['plunger', 'elastomeric', 'rtu', 'rts', 'headspace', 'fluoropolymer', 'b.ii.e.2', 'b.ii.e.7'],
  refstd: ['reference standard', 'working reference', 'primary reference', 'wrs', 'prs', 'b.ii.d.2.d'],
  device: ['delivery device', 'needle graduation', 'needle shield', 'vial adapter', 'pack size', 'serialization', 'b.ii.e.4', 'b.ii.e.5'],
  ds_ccs: ['cryobag', 'cryo bag', 'bulk bottle', 'carboy', 'polycarbonate bottle', 'ds container', 'immediate packaging', 'b.i.c.1', 'b.i.c.2'],
  stability: ['shelf-life', 'shelf life', 're-test', 'retest', 'frozen shelf-life', 'storage period', 'in-use', 'reconstitution', 'dilution', 'b.i.d.1', 'b.ii.f.1'],
  coldchain: ['storage condition', 'storage temperature', 'cold-chain', 'cold chain', 'shipping validation', 'temperature excursion', '2-8', '2–8', '-20', '-70', '-80', 'room temperature', 'b.i.d.1.b', 'b.ii.f.1.d'],
  pacmp: ['pacmp', 'post-approval change management protocol', 'comparability protocol', 'design space', 'b.i.e', 'b.ii.g', '21 cfr 601.12(e)'],
  usr_referral: ['urgent safety restriction', 'usr', 'referral', 'safety communication', 'black box', 'boxed warning', 'c.i.1'],
  biosimilar_rbp: ['biosimilar', 'reference biologic', 'rbp', 'reference product', '351(k)', 'similar biologic', 'c.i.2'],
  psur: ['psur', 'pbrer', 'periodic safety update', 'pharmacovigilance', 'pass', 'c.i.3'],
  labeling_data: ['smpc', 'uspi', 'prescribing information', 'package insert', 'immunogenicity', 'anti-drug antibody', 'ada', 'clinical data', 'preclinical', 'c.i.4'],
  indication: ['therapeutic indication', 'extrapolation', 'indication', 'c.i.6'],
  form_route: ['pharmaceutical form', 'dosage form', 'strength', 'route of administration', 'intravenous', 'subcutaneous', 'iv to sc', 'line extension', 'c.i.7'],
  artwork: ['patient information leaflet', 'pil', 'carton', 'mock-up', 'mockup', 'barcode', 'serialization', 'artwork', 'art. 61(3)', 'article 61(3)', '601.12(f)(3)', 'c.i.z'],
};

export function scoreRulesDeterministic(
  query: string,
  rules: BiologicRule[],
  agency: Agency
): ScoredRuleCandidate[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return rules.map((rule) => ({ rule, score: 0, matchedTerms: [] }));
  }

  const tokens = normalized
    .replace(/[^a-z0-9.\-/\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  const expandedTokens = new Set<string>(tokens);
  for (const token of tokens) {
    for (const [key, syns] of Object.entries(DOMAIN_SYNONYMS)) {
      if (token.includes(key) || syns.some((s) => normalized.includes(s))) {
        expandedTokens.add(key);
      }
    }
  }

  const scored: ScoredRuleCandidate[] = rules.map((rule) => {
    let score = 0;
    const matchedTerms = new Set<string>();

    // 1. Exact sub-code or CFR/agency sub-code match (highest weight)
    const ruleCodeLower = rule.code.toLowerCase();
    const agencyYesSub = rule.agencies[agency].if_yes.subCode.toLowerCase();
    const agencyNoSub = rule.agencies[agency].if_no.subCode.toLowerCase();

    if (normalized.includes(ruleCodeLower)) {
      score += 120;
      matchedTerms.add(rule.code);
    }
    if (agencyYesSub.includes(normalized) || (normalized.length >= 5 && agencyYesSub.includes(normalized))) {
      score += 85;
      matchedTerms.add(rule.agencies[agency].if_yes.subCode);
    }
    if (agencyNoSub.includes(normalized) || (normalized.length >= 5 && agencyNoSub.includes(normalized))) {
      score += 85;
      matchedTerms.add(rule.agencies[agency].if_no.subCode);
    }

    // 2. Title phrase & keyword matching (boost exact sub-code aliases in keywords like B.II.b.5.e)
    const titleLower = rule.title.toLowerCase();
    const descLower = rule.description.toLowerCase();

    for (const kw of rule.keywords) {
      const kwLower = kw.toLowerCase();
      if (normalized.includes(kwLower)) {
        const isCodeAlias = /^(a|b\.i|b\.ii|c\.i)\.[a-z0-9.]+$/i.test(kwLower);
        const weight = isCodeAlias ? 110 : kwLower.includes(' ') ? 32 : 18;
        score += weight;
        matchedTerms.add(kw);
      }
    }

    // 3. Token overlap with title & description
    for (const token of expandedTokens) {
      if (token.length < 3) continue;
      if (titleLower.includes(token)) {
        score += 12;
        matchedTerms.add(token);
      } else if (descLower.includes(token)) {
        score += 6;
      }
    }

    // 4. Special disambiguators for tightening vs widening vs adding vs deleting
    const isTighten = /\b(tighten|tightening|narrow|narrowing|stricter)\b/.test(normalized);
    const isWiden = /\b(widen|widening|relax|relaxing|broaden|broader|increase limit)\b/.test(normalized);
    const isDelete = /\b(delete|deletion|remove|removal|drop|obsolete|decommission)\b/.test(normalized);
    const isAdd = /\b(add|addition|new|establish|replacement|replace|switch)\b/.test(normalized);
    const isRelocate = /\b(relocat|new site|second site|contract site|facility|building)\b/.test(normalized);
    const isNameOnly = /\b(name change|address change|no physical relocation|same location|corporate name)\b/.test(normalized);

    if (isTighten && rule.title.toLowerCase().includes('tightening')) score += 45;
    if (isWiden && rule.title.toLowerCase().includes('widening')) score += 45;
    if (isDelete && rule.title.toLowerCase().includes('deletion')) score += 40;
    if (isAdd && (rule.title.toLowerCase().includes('addition') || rule.title.toLowerCase().includes('establishment') || rule.title.toLowerCase().includes('replacement'))) {
      score += 18;
    }
    if (isNameOnly && rule.section === 'A' && !rule.code.endsWith('b')) score += 35;
    if (isRelocate && (rule.code === 'B.I.a.1.e' || rule.code === 'B.I.a.1.f' || rule.code === 'A.5.b' || rule.code === 'B.II.b.1.c')) {
      score += 20;
    }

    // 5. Disambiguate Drug Substance (B.I) vs Drug Product (B.II) vs Safety/Labeling (C.I)
    const mentionsDP = /\b(dp|drug product|finished product|fill-finish|fill finish|lyophil|vial|syringe|pfs|cartridge|autoinjector|stopper|excipient|diluent|packaging|pack size|overage|compounding|sterile filtration|hold-time|hold time|reconstitut|first opening|in-use|b\.ii)\b/.test(normalized);
    const mentionsDS = /\b(ds|drug substance|active substance|mcb|wcb|cell bank|bioreactor|fermentation|resin|protein a|harvest|cryobag|cryo bag|carboy|re-test|retest|frozen shelf|b\.i\.)\b/.test(normalized);
    const mentionsCI = /\b(smpc|uspi|prescribing information|package insert|pil|patient information leaflet|carton|artwork|mock-up|mockup|barcode|indication|extrapolation|psur|pbrer|pharmacovigilance|urgent safety restriction|usr|referral|immunogenicity|biosimilar|reference biologic|rbp|route of administration|iv to sc|c\.i\.)\b/.test(normalized);

    if (mentionsDP && !mentionsDS && !mentionsCI && rule.section === 'B.II') {
      score += 28;
    }
    if (mentionsDS && !mentionsDP && !mentionsCI && rule.section === 'B.I') {
      score += 28;
    }
    if (mentionsCI && rule.section === 'C.I') {
      score += 36;
    }

    // Disambiguate IPC vs Specification vs Stability
    if (/\b(ipc|in-process|in process)\b/.test(normalized)) {
      if (mentionsDP && rule.code.startsWith('B.II.b.5')) score += 40;
      else if (!mentionsDP && rule.code.startsWith('B.I.a.4')) score += 35;
    }
    if (/\b(specification|release spec|cqa)\b/.test(normalized) && !/\b(shelf-life|shelf life|re-test|retest|storage period)\b/.test(normalized)) {
      if (mentionsDP && rule.code.startsWith('B.II.d.1')) score += 40;
      else if (!mentionsDP && rule.code.startsWith('B.I.b.1')) score += 35;
    }
    if (/\b(shelf-life|shelf life|re-test|retest|storage period|in-use|reconstitut|first opening|extrapolat)\b/.test(normalized)) {
      if (/\b(in-use|reconstitut|dilut|first opening)\b/.test(normalized) && rule.code === 'B.II.f.1.c') score += 55;
      else if (mentionsDP && (rule.code === 'B.II.f.1.a.1' || rule.code === 'B.II.f.1.b.1')) score += 35;
      else if (!mentionsDP && (rule.code === 'B.I.d.1.a.1' || rule.code === 'B.I.d.1.a.4')) score += 35;
      if (/\b(reduc|shorten|decrease)\b/.test(normalized) && (rule.code === 'B.I.d.1.a.1' || rule.code === 'B.II.f.1.a.1')) score += 45;
      if (/\b(extend|extension|increase|longer)\b/.test(normalized) && (rule.code === 'B.I.d.1.a.4' || rule.code === 'B.II.f.1.b.1' || rule.code === 'B.II.f.1.c')) score += 45;
    }
    if (/\b(pacmp|comparability protocol|design space)\b/.test(normalized)) {
      const isImpl = /\b(implement|execute|under approved|pursuant to approved|b\.i\.e\.5|b\.ii\.g\.5)\b/.test(normalized);
      const isNew = /\b(submit|new|establish|introduce|introduction)\b/.test(normalized);
      if (isImpl && (rule.code === 'B.I.e.2' || rule.code === 'B.II.g.2')) score += 45;
      if (isNew && (rule.code === 'B.I.e.1' || rule.code === 'B.II.g.1')) score += 45;
    }
    if (/\bnovel\b/.test(normalized) && /\b(excipient|surfactant|stabilizer|cryoprotectant|buffer)\b/.test(normalized)) {
      if (rule.code === 'B.II.a.1.b') score += 85;
    }
    if (isDelete && /\b(ipc|in-process|in process)\b/.test(normalized)) {
      if (/\b(significant|critical|sterility)\b/.test(normalized) && !/\bnon-significant\b/.test(normalized) && rule.code === 'B.II.b.5.d') score += 35;
      if (/\b(non-significant|redundant|obsolete)\b/.test(normalized) && rule.code === 'B.II.b.5.c') score += 35;
    }

    return {
      rule,
      score,
      matchedTerms: Array.from(matchedTerms).slice(0, 6),
    };
  });

  return scored.sort((a, b) => b.score - a.score);
}

const DISTINCT_CHANGE_DOMAINS: { label: string; regex: RegExp }[] = [
  { label: 'Master/Working Cell Bank (MCB/WCB)', regex: /\b(mcb|master cell bank|wcb|working cell bank|eopc|livca)\b/i },
  {
    label: 'Manufacturing / QC / Packaging Site',
    regex: /\b(manufacturing site|fermentation site|purification site|fill-finish site|fill finish site|relocat\w*|new facility|qc site|testing site|packaging site)\b/i,
  },
  { label: 'Upstream Bioreactor / Scale', regex: /\b(bioreactor|scale-up|scale up|perfusion|fed-batch|batch size|harvest volume)\b/i },
  { label: 'Downstream Resin / Viral Filtration', regex: /\b(resin|protein a|chromatography|viral filtration|nanofiltration|viral inactivation)\b/i },
  { label: 'Raw Material / Viral Safety / TSE', regex: /\b(serum|peptone|trypsin|tse|bse|starting material|reagent supplier)\b/i },
  { label: 'DP Formulation / Excipients / Diluent', regex: /\b(excipient|polysorbate|poloxamer|trehalose|stabilizer|surfactant|preservative|overage|diluent)\b/i },
  {
    label: 'DP Aseptic Filling / Lyophilization / Hold-Time',
    regex: /\b(lyophilizer|lyophilization\s+(?:cycle|process|parameter\w*|equipment|site|line)|lyo\s+cycle|freeze-?drying\s+(?:cycle|process|parameter\w*|equipment)|freeze-?dryer|sterile filtration|aseptic fill\w*|aseptic line|fill-?finish line|isolator|hold time|hold-time|compounding vessel|mixing parameter\w*)\b/i,
  },
  {
    label: 'Primary Container Closure / Device / PFS',
    regex: /\b(pre-filled syringe|prefilled syringe|pfs|autoinjector|cartridge|stopper|plunger|container closure|delivery device|pack size|serialization|cryobag|cryo bag|bulk bottle)\b/i,
  },
  {
    label: 'Stability / Shelf-Life / Storage Conditions',
    regex: /\b(shelf-life|shelf life|re-test|retest|cold-chain|cold chain|shipping validation|in-use stability|(?:chang\w*|switch\w*|modif\w*|updat\w*|alter\w*|shift\w*|mov\w*)\s+(?:in\s+|of\s+|to\s+)?storage\s+(?:condition\w*|temperature\w*))\b/i,
  },
  {
    label: 'PACMP / Comparability Protocol Submission',
    regex: /\b(?:submit\w*|new|establish\w*|introduc\w*|propos\w*)\s+(?:a\s+|an\s+)?(?:pacmp|post-approval change management protocol|comparability protocol|design space)\b/i,
  },
  {
    label: 'Specifications / IPC Limits',
    regex: /\b((?<!shelf-life\s)(?<!shelf life\s)specifications?|ipc|in-process control\w*|in-process test\w*|tighten\w*\s+limit\w*|widen\w*\s+limit\w*|delete\s+(?:a\s+|an\s+)?test)\b/i,
  },
  {
    label: 'Potency / Analytical Assay / Reference Standard',
    regex: /\b(potency assay|potency method|potency bioassay|bioassay|elisa|reporter gene|analytical procedure|analytical method|reference standard)\b/i,
  },
  {
    label: 'Clinical, Safety, Indication & Labeling',
    regex: /\b(smpc|uspi|prescribing information|package insert|pil|patient information leaflet|carton|artwork|urgent safety restriction|psur|pbrer|therapeutic indication|indication extrapolation|extrapolation of indication|biosimilar labeling|route of administration|pharmaceutical form)\b/i,
  },
  { label: 'Administrative (MAH / Brand Name)', regex: /\b(mah|marketing authorization holder|invented name|brand name|corporate name|headquarters address)\b/i },
];

const CHANGE_ACTION_SIGNAL =
  /\b(add|adding|addition|establish\w*|introduc\w*|qualif\w*|replac\w*|substitut\w*|chang\w*|modif\w*|updat\w*|revis\w*|extend\w*|extension|reduc\w*|shorten\w*|tighten\w*|widen\w*|relax\w*|delet\w*|remov\w*|relocat\w*|transfer\w*|switch\w*|convert\w*|upgrad\w*|scale[- ]up|scale[- ]down|implement\w*|new|alternate|secondary|additional)\b/i;

const EVIDENCE_ONLY_PHRASE =
  /^\s*(?:real-?time|accelerated|long-?term|approved|existing|historical|comparability|analytical|genetic|adventitious|validation|stability|extrapolation|protocol|data|studies|testing|tests|report|reports|batches|lots|and|or|of|with|per|under|based|on|no|without|\s)+\s*$/i;

function stripNonChangeContext(query: string): string {
  return query
    // Remove negative / unchanged disclaimers ("with no change to manufacturing sites", "without extrapolation")
    .replace(/\b(?:with\s+)?(?:no|without|zero)\s+(?:changes?|modifications?|alterations?|impact|updates?|extrapolat\w*)\s*(?:to|in|on|for)?[^,.;)]*/gi, ' ')
    .replace(/\bwithout\s+(?:changing|modifying|altering|updating|extrapolat\w*|affecting)[^,.;)]*/gi, ' ')
    // Remove unchanged / legacy / existing contextual references
    .replace(
      /\b(?:unchanged|legacy|currently\s+approved|previously\s+approved|existing)\s+(?:storage\s+(?:conditions?|temperatures?)|manufacturing\s+sites?|testing\s+sites?|qc\s+sites?|formulations?|container\s+closures?|specifications?|smpc|uspi|package\s+insert|analytical\s+(?:methods?|procedures?))\b/gi,
      ' '
    )
    // Remove existing storage temperature mentions unless paired with a change verb
    .replace(
      /(?<!\b(?:change|switch|shift|modify|alter|move|convert)\s+(?:to\s+|from\s+)?)\b(?:stored\s+at|kept\s+at|maintained\s+at|storage\s+(?:at|condition\s+of)|at)\s+(?:2\s*[-–to]+\s*8\s*°?\s*c|-20\s*°?\s*c|-70\s*°?\s*c|-80\s*°?\s*c|controlled\s+room\s+temperature|crt)\b/gi,
      ' '
    )
    // Remove "per/under/based on approved stability protocol / data / extrapolation" qualifiers
    .replace(
      /\b(?:per|under|based\s+on|using|following|according\s+to|backed\s+by)\s+(?:the\s+|an?\s+)?(?:pre-?approved|approved|existing|validated)?\s*(?:real-?time|accelerated)?\s*(?:stability\s+)?(?:protocol|pacmp|comparability\s+protocol|data|extrapolation|testing|studies)\b/gi,
      ' '
    )
    // Remove site purpose clauses like "to perform ELISA antigenic potency..."
    .replace(/\bto\s+perform\s+[^,.;]+/gi, ' ')
    // Remove standalone data/protocol/extrapolation noise words
    .replace(/\b(?:real-?time\s+stability\s+data|accelerated\s+stability\s+data|stability\s+protocol|approved\s+protocol|comparability\s+planned|genetic\s+stability|adventitious\s+virus\s+testing|extrapolation)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectMultiChangeBundling(
  query: string,
  agency: Agency,
  concurrentToggle: boolean
): BundlingDetection {
  const cfg = AGENCY_CONFIG[agency];
  const scannable = stripNonChangeContext(query);

  const matchedDomains = DISTINCT_CHANGE_DOMAINS.filter((d) => d.regex.test(scannable)).map((d) => d.label);

  // Split into candidate action segments across explicit conjunctions & semicolons
  const rawSegments = scannable
    .split(/\b(?:alongside|simultaneously(?:\s+with)?|concurrently(?:\s+with)?|in\s+addition\s+to|combined\s+with|together\s+with|as\s+well\s+as|and\s+also|plus)\b|\band\b|;\s*/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 6 && !EVIDENCE_ONLY_PHRASE.test(s));

  const actionSegments = rawSegments.filter((seg) => {
    const segDomains = DISTINCT_CHANGE_DOMAINS.filter((d) => d.regex.test(seg));
    return segDomains.length > 0 && CHANGE_ACTION_SIGNAL.test(seg);
  });

  // Also check explicit multi-change phrasing (e.g., "simultaneously ...", "in addition to ...", "alongside ...")
  // when at least two segments hit domains and neither is pure evidence/context
  const hasExplicitBundlingPhrase =
    /\b(simultaneously|concurrently|multiple changes|multiple variations|bundled)\b/i.test(scannable) &&
    matchedDomains.length >= 1;

  const hasMultiActionConjunction =
    /\b(alongside|simultaneously(?:\s+with)?|concurrently(?:\s+with)?|in\s+addition\s+to|combined\s+with|together\s+with|as\s+well\s+as|and\s+also)\b/i.test(
      scannable
    ) &&
    rawSegments.filter((seg) => DISTINCT_CHANGE_DOMAINS.some((d) => d.regex.test(seg))).length >= 2;

  // Only CDSCO's third guardrail switch specifically represents concurrent changes;
  // EMA and USFDA Guardrail 3 represent approved PACMP / Comparability Protocol status.
  const cdscoConcurrentActive = agency === 'CDSCO' && concurrentToggle;

  const isBundled =
    cdscoConcurrentActive ||
    hasExplicitBundlingPhrase ||
    hasMultiActionConjunction ||
    actionSegments.length >= 2 ||
    (matchedDomains.length >= 2 &&
      rawSegments.filter((seg) => DISTINCT_CHANGE_DOMAINS.some((d) => d.regex.test(seg))).length >= 2 &&
      CHANGE_ACTION_SIGNAL.test(scannable));

  const detectedClauses = [...matchedDomains];
  if (cdscoConcurrentActive && !detectedClauses.includes('Concurrent Change Toggle Active')) {
    detectedClauses.push('Concurrent Change Toggle Active');
  }

  return {
    isBundled,
    detectedClauses,
    agencyWarningTitle: cfg.bundlingRuleTitle,
    agencyWarningBody: cfg.bundlingGuidance,
    regulatoryCitation: cfg.bundlingCitation,
  };
}

export function evaluateRuleForAgency(params: {
  rule: BiologicRule;
  agency: Agency;
  modality: Modality;
  answers: ConditionAnswers;
  description: string;
  matchScore: number;
  matchedTerms: string[];
  engineSource: 'hybrid-ai' | 'deterministic';
  aiConfidenceRationale?: string;
}): PredictionResult {
  const {
    rule,
    agency,
    modality,
    answers,
    description,
    matchScore,
    matchedTerms,
    engineSource,
    aiConfidenceRationale,
  } = params;

  const agencySpec = rule.agencies[agency];
  const baseOutcome = answers.agencyPrimaryCondition ? agencySpec.if_yes : agencySpec.if_no;
  let finalOutcome: AgencyBranchOutcome = {
    ...baseOutcome,
    dossierChecklist: [...baseOutcome.dossierChecklist],
    sourceAttribution: { ...baseOutcome.sourceAttribution },
  };

  let escalatedByIchQ5e = false;
  let escalationReason: string | undefined;

  const auditLog: AuditLogEntry[] = [
    {
      step: '1. Variation Taxonomy Match',
      condition: `Matched Regulatory Sub-Code ${rule.code} (${rule.title})`,
      value: true,
      effect: `${engineSource === 'hybrid-ai' ? 'Gemini + Deterministic Verified' : 'Deterministic Scorer'} (${matchScore} pts)`,
    },
    {
      step: `2. ${agency} Primary Regulatory Gate`,
      condition: agencySpec.conditionQuestion,
      value: answers.agencyPrimaryCondition,
      effect: `Selected ${answers.agencyPrimaryCondition ? 'YES' : 'NO'} branch -> ${baseOutcome.subCode} (${baseOutcome.classification})`,
    },
  ];

  // ICH Q5E Guardrail Escalation if rule requires comparability and ICH Q5E is NO
  if (rule.requiresIchQ5e) {
    if (!answers.ichQ5eComparability) {
      escalatedByIchQ5e = true;
      if (finalOutcome.severity !== 'prior_approval') {
        escalationReason = `Escalated from "${finalOutcome.classification}" to Prior Approval because ICH Q5E analytical comparability across all CQAs was marked "No".`;
        const escalatedTierMap: Record<Agency, { classification: string; subCode: string; timeline: string }> = {
          CDSCO: {
            classification: 'CDSCO Major Change (Escalated — ICH Q5E Comparability Gap)',
            subCode: `${finalOutcome.subCode} -> Cat. III Major`,
            timeline: '120–180 calendar days (Prior Approval + Clinical/Non-Clinical Bridging)',
          },
          EMA: {
            classification: 'EMA Type II (Escalated — ICH Q5E Comparability Gap)',
            subCode: `${finalOutcome.subCode} -> Type II`,
            timeline: '60–90 calendar days CHMP assessment (Prior Approval Required)',
          },
          USFDA: {
            classification: 'USFDA PAS (Escalated — ICH Q5E Comparability Gap)',
            subCode: '21 CFR 601.12(b) — PAS',
            timeline: '120–180 calendar days (Prior Approval Supplement Required)',
          },
        };
        finalOutcome = {
          ...finalOutcome,
          classification: escalatedTierMap[agency].classification,
          subCode: escalatedTierMap[agency].subCode,
          filingTier: 'Escalated — Prior Approval Required (ICH Q5E Gap)',
          severity: 'prior_approval',
          timeline: escalatedTierMap[agency].timeline,
          implementationRule: 'Prior Approval Required',
          dossierChecklist: [
            ...finalOutcome.dossierChecklist,
            'Non-clinical / PK / clinical bridging justification or full comparability study per ICH Q5E Section 2.5',
          ],
        };
      } else {
        escalationReason =
          'ICH Q5E CQA comparability marked "No": Even within a Prior Approval tier, non-clinical/clinical bridging data is mandatory.';
        finalOutcome.dossierChecklist = [
          ...finalOutcome.dossierChecklist,
          'Preclinical / PK / immunogenicity bridging justification due to incomplete CQA comparability (ICH Q5E)',
        ];
      }
      auditLog.push({
        step: '3. ICH Q5E Comparability Guardrail',
        condition: 'Analytical comparability demonstrated across all CQAs per ICH Q5E?',
        value: false,
        effect: escalationReason,
      });
    } else {
      auditLog.push({
        step: '3. ICH Q5E Comparability Guardrail',
        condition: 'Analytical comparability demonstrated across all CQAs per ICH Q5E?',
        value: true,
        effect: 'Analytical comparability across CQAs confirmed; no ICH Q5E escalation triggered.',
      });
    }
  } else {
    auditLog.push({
      step: '3. ICH Q5E Comparability Guardrail',
      condition: 'Analytical comparability required for this variation?',
      value: answers.ichQ5eComparability,
      effect: `This ${rule.cmcImpact} variation does not automatically trigger ICH Q5E comparability unless manufacturing process or CQA profiles are modified.`,
    });
  }

  const bundling = detectMultiChangeBundling(description, agency, answers.concurrentChanges);

  if (bundling.isBundled) {
    auditLog.push({
      step: '4. Multi-Change Bundling Guardrail',
      condition: `Concurrent / multi-change rules under ${agency}`,
      value: true,
      effect:
        finalOutcome.severity !== 'prior_approval'
          ? `Warning: Bundled changes require consolidated impact assessment (${bundling.regulatoryCitation}).`
          : `Consolidated Prior Approval submission required (${bundling.regulatoryCitation}).`,
    });
  } else {
    auditLog.push({
      step: '4. Multi-Change Bundling Guardrail',
      condition: `Single isolated change check under ${agency}`,
      value: false,
      effect: 'Single standalone variation detected; no cross-change grouping escalation.',
    });
  }

  return {
    rule,
    agency,
    modality,
    outcome: finalOutcome,
    escalatedByIchQ5e,
    escalationReason,
    matchScore,
    matchedTerms,
    engineSource,
    aiConfidenceRationale,
    auditLog,
    bundling,
  };
}

export function generateOfflineCoverLetter(params: {
  result: PredictionResult;
  description: string;
  answers: ConditionAnswers;
  profile: SubmissionProfile;
}): string {
  const { result, description, answers, profile } = params;
  const { agency, rule, outcome, modality } = result;
  const cfg = AGENCY_CONFIG[agency];
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const company = profile.companyName || '[Marketing Authorization Holder / Applicant Legal Name]';
  const product = profile.productName || `[Approved ${modality} Product Name / INN]`;
  const license = profile.licenseNumber || '[Manufacturing / Import License No.]';
  const appNo = profile.applicationNumber || '[MA / BLA / CT-21 Application No.]';
  const signatory = profile.signatoryName || '[Head of Regulatory Affairs]';
  const sigTitle = profile.signatoryTitle || 'Vice President, Global Regulatory Affairs & CMC';

  const ichText = rule.requiresIchQ5e
    ? answers.ichQ5eComparability
      ? `In accordance with ${outcome.sourceAttribution.ichReference}, a comprehensive side-by-side analytical and biological comparability exercise was completed across all Critical Quality Attributes (CQAs), demonstrating pre- and post-change equivalence with no adverse impact on identity, purity, potency, or immunogenicity risk.`
      : `In accordance with ${outcome.sourceAttribution.ichReference}, differences observed in select quality attributes are accompanied by an extended functional, stability, and non-clinical/clinical bridging justification included in Module 3.2.S.2.6 / Module 5.`
    : `For this ${rule.cmcImpact} variation under ${outcome.sourceAttribution.sectionClause}, no manufacturing process or CQA-altering CMC change is introduced; therefore, formal ICH Q5E analytical comparability studies are not triggered.`;

  const checklistLines = outcome.dossierChecklist.map((item, idx) => `   ${idx + 1}. ${item}`).join('\n');

  if (agency === 'CDSCO') {
    return `${today}

To:
${cfg.coverLetterAddressee}

Subject: Post-Approval Change Submission (${outcome.classification}) — ${product} (${modality})
Reference: License No. ${license} | Application / MA No.: ${appNo}
Variation Sub-Code: ${outcome.subCode} (Taxonomy ${rule.code}: ${rule.title})

Dear Sir / Madam,

Pursuant to the New Drugs and Clinical Trials (NDCT) Rules, 2019 and the "${outcome.sourceAttribution.documentTitle}" (${outcome.sourceAttribution.sectionClause}), ${company} hereby submits this post-approval variation dossier for our approved ${modality} product, ${product}.

1. SUMMARY OF PROPOSED CHANGE
${description.trim() || rule.description}

2. REGULATORY CLASSIFICATION & STATUTORY BASIS
- Filing Category: ${outcome.classification} (${outcome.filingTier})
- Implementation Rule: ${outcome.implementationRule} (Target Review Timeline: ${outcome.timeline})
- Regulatory Basis (${outcome.sourceAttribution.sectionClause}): ${outcome.sourceAttribution.regulatoryExcerpt}
- Primary Gate Assessment: ${rule.agencies.CDSCO.conditionQuestion} -> Response: ${answers.agencyPrimaryCondition ? 'YES' : 'NO'}
${result.bundling.isBundled ? `- Concurrent Change Notice: ${result.bundling.agencyWarningBody}\n` : ''}
3. SCIENTIFIC & ICH Q5E COMPARABILITY RATIONALE
${ichText}

4. ENCLOSED DOSSIER DOCUMENTATION (FORM CT-21 / MODULE 1 & MODULE 3)
${checklistLines}

We affirm that all information submitted herein is accurate and complete, and that no unapproved changes have been implemented outside the statutory scope of NDCT Rules, 2019.

Yours faithfully,

${signatory}
${sigTitle}
${company}
License Ref: ${license}`;
  }

  if (agency === 'EMA') {
    return `${today}

eCTD MODULE 1.0 — COVER LETTER
${cfg.coverLetterAddressee}

Procedure / Marketing Authorisation No.: ${appNo}
Product Name & Modality: ${product} (${modality})
Marketing Authorisation Holder (MAH): ${company}
Variation Classification: ${outcome.classification} — ${outcome.subCode} (Guideline Code ${rule.code})

Dear Assessment Team,

In accordance with Commission Regulation (EC) No 1234/2008 and the "${outcome.sourceAttribution.documentTitle}" (${outcome.sourceAttribution.sectionClause}), ${company} hereby submits an eCTD variation application for ${product}.

1. SCOPE & DESCRIPTION OF VARIATION (${rule.code})
${description.trim() || rule.description}

2. REGULATORY CLASSIFICATION & LEGAL BASIS
- Variation Category: ${outcome.classification} (${outcome.filingTier})
- Sub-Code & Guideline Reference: ${outcome.subCode} | ${outcome.sourceAttribution.sectionClause}
- Statutory Basis: ${outcome.sourceAttribution.regulatoryExcerpt}
- Implementation Status: ${outcome.implementationRule} (${outcome.timeline})
- EMA Condition Evaluation: ${rule.agencies.EMA.conditionQuestion} -> ${answers.agencyPrimaryCondition ? 'YES' : 'NO'}
${result.bundling.isBundled ? `- Grouping Assessment (Annex III Reg. 1234/2008): ${result.bundling.agencyWarningBody}\n` : ''}
3. ICH Q5E COMPARABILITY & QUALITY OVERALL SUMMARY RATIONALE
${ichText}

4. SUBMISSION CONTENTS (eCTD MODULE 1 & MODULE 3)
${checklistLines}

The MAH confirms that the electronic submission conforms to EU eCTD Specification v3.0 and that all relevant Quality Overall Summary (Module 2.3) and Module 3 sections have been updated accordingly.

Yours faithfully,

${signatory}
${sigTitle}
${company}
MA / EU Ref: ${appNo}`;
  }

  // USFDA
  return `${today}

eCTD MODULE 1.2 — COVER LETTER (FORM FDA 356h)
${cfg.coverLetterAddressee}

BLA / Application No.: ${appNo}
Proprietary / Proper Name: ${product} (${modality})
Applicant: ${company} (License / FEI Ref: ${license})
Submission Type: ${outcome.classification} — ${outcome.subCode} (Reference Code ${rule.code})

Dear Review Division Director (CDER / CBER),

Pursuant to 21 CFR 601.12 and the "${outcome.sourceAttribution.documentTitle}" (${outcome.sourceAttribution.sectionClause}), ${company} submits this eCTD Module 1.2 supplement/report for Biologics License Application ${appNo} (${product}).

1. DESCRIPTION OF CMC / ADMINISTRATIVE CHANGE
${description.trim() || rule.description}

2. REPORTING CATEGORY & REGULATORY JUSTIFICATION
- Reporting Category: ${outcome.classification} (${outcome.filingTier})
- CFR & Guidance Citation: ${outcome.subCode} | ${outcome.sourceAttribution.sectionClause}
- Regulatory Basis: ${outcome.sourceAttribution.regulatoryExcerpt}
- Implementation Rule: ${outcome.implementationRule} (Expected FDA Timeline: ${outcome.timeline})
- USFDA Gate Evaluation: ${rule.agencies.USFDA.conditionQuestion} -> ${answers.agencyPrimaryCondition ? 'YES' : 'NO'}
${result.bundling.isBundled ? `- Bundled Supplement Assessment (21 CFR 601.12): ${result.bundling.agencyWarningBody}\n` : ''}
3. ICH Q5E COMPARABILITY & SCIENTIFIC RATIONALE
${ichText}

4. eCTD SUBMISSION INVENTORY (FORM FDA 356h & MODULE 3)
${checklistLines}

Should the Agency require any additional CMC or comparability information during review, please contact the undersigned directly.

Sincerely,

${signatory}
${sigTitle}
${company}
BLA Ref: ${appNo}`;
}
