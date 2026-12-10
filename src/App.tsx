import { useEffect, useMemo, useState } from 'react';
import { MessageSquarePlus, X } from 'lucide-react';
import { AgencyIntakePanel } from './components/AgencyIntakePanel';
import { AISettingsModal } from './components/AISettingsModal';
import { CoverLetterDrawer } from './components/CoverLetterDrawer';
import { DeterminationCard } from './components/DeterminationCard';
import { RuleEditorModal } from './components/RuleEditorModal';
import { TaxonomyDrawer } from './components/TaxonomyDrawer';
import { TopCommandBar } from './components/TopCommandBar';
import { VisitorCheckInModal } from './components/VisitorCheckInModal';
import { logVisitUsageEvent } from './utils/analytics';
import { SAMPLE_SCENARIOS } from './data/agencyConfig';
import { ALL_BIOLOGICS_RULES } from './data/biologicsRules';
import {
  detectMultiChangeBundling,
  evaluateRuleForAgency,
  scoreRulesDeterministic,
} from './engine/predictor';
import {
  Agency,
  AISettings,
  BiologicRule,
  ConditionAnswers,
  Modality,
  SampleScenario,
  SubmissionProfile,
} from './types/regulatory';

const STORAGE_RULES_KEY = 'kyro_custom_rules_v4';
const STORAGE_SETTINGS_KEY = 'kyro_ai_settings_v1';
const STORAGE_THEME_KEY = 'kyro_dark_mode_v1';
const SESSION_PAGEVIEW_KEY = 'kyro_session_pageview_v1';
const SESSION_CHECKIN_DISMISSED_KEY = 'kyro_checkin_dismissed_v1';

const DEFAULT_AI_SETTINGS: AISettings = {
  hybridMode: true,
  detailLevel: 'comprehensive',
  autoSuggestConditions: true,
  analyticsWebhookUrl: '',
  profile: {
    companyName: '',
    productName: '',
    licenseNumber: '',
    applicationNumber: '',
    signatoryName: '',
    signatoryTitle: 'Vice President, Global Regulatory Affairs & CMC',
  },
};

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_THEME_KEY) ?? localStorage.getItem('bioreg_dark_mode_v1');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const [rules, setRules] = useState<BiologicRule[]>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_RULES_KEY) ?? localStorage.getItem('bioreg_custom_rules_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default bundled rules
    }
    return ALL_BIOLOGICS_RULES;
  });

  const [aiSettings, setAiSettings] = useState<AISettings>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_SETTINGS_KEY) ?? localStorage.getItem('bioreg_ai_settings_v1');
      if (saved) {
        return { ...DEFAULT_AI_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback
    }
    return DEFAULT_AI_SETTINGS;
  });

  // Default to CDSCO per Single-Agency specification
  const [agency, setAgency] = useState<Agency>('CDSCO');
  const [modality, setModality] = useState<Modality>(SAMPLE_SCENARIOS[0].modality);
  const [description, setDescription] = useState<string>(SAMPLE_SCENARIOS[0].description);
  const [selectedRuleId, setSelectedRuleId] = useState<string>(SAMPLE_SCENARIOS[0].suggestedRuleCode);
  const [answers, setAnswers] = useState<ConditionAnswers>(SAMPLE_SCENARIOS[0].defaultAnswers);

  const [matchScore, setMatchScore] = useState<number>(140);
  const [matchedTerms, setMatchedTerms] = useState<string[]>(['MCB', 'B.I.a.2.a']);
  const [engineSource, setEngineSource] = useState<'hybrid-ai' | 'deterministic'>('deterministic');
  const [aiConfidenceRationale, setAiConfidenceRationale] = useState<string | undefined>(undefined);
  const [aiNotice, setAiNotice] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [compareMode, setCompareMode] = useState<boolean>(false);

  const [taxonomyOpen, setTaxonomyOpen] = useState<boolean>(false);
  const [ruleEditorOpen, setRuleEditorOpen] = useState<boolean>(false);
  const [aiSettingsOpen, setAiSettingsOpen] = useState<boolean>(false);
  const [coverLetterOpen, setCoverLetterOpen] = useState<boolean>(false);
  const [checkInOpen, setCheckInOpen] = useState<boolean>(false);
  const [checkInDismissed, setCheckInDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_CHECKIN_DISMISSED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, String(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(aiSettings));
    } catch {
      // ignore
    }
  }, [aiSettings]);

  const selectedRule = useMemo(() => {
    return rules.find((r) => r.id === selectedRuleId || r.code === selectedRuleId) || rules[0];
  }, [rules, selectedRuleId]);

  // Silent once-per-session page_view analytics log on initial mount
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_PAGEVIEW_KEY) === '1') return;
      sessionStorage.setItem(SESSION_PAGEVIEW_KEY, '1');
    } catch {
      // Proceed silently if sessionStorage is unavailable
    }
    logVisitUsageEvent({
      webhookUrl: aiSettings.analyticsWebhookUrl,
      eventType: 'page_view',
      selectedAgency: agency,
      modality,
      detectedSubCode: selectedRule.code,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live deterministic scoring when description updates without forcing AI roundtrip on every keystroke
  const handleDescriptionChange = (text: string) => {
    setDescription(text);
    setAiNotice(null);
    if (text.trim().length >= 8) {
      const candidates = scoreRulesDeterministic(text, rules, agency);
      if (candidates[0] && candidates[0].score > 18) {
        setSelectedRuleId(candidates[0].rule.id);
        setMatchScore(candidates[0].score);
        setMatchedTerms(candidates[0].matchedTerms);
        setEngineSource('deterministic');
        setAiConfidenceRationale(undefined);
      }
    }
  };

  const handleAnalyze = async () => {
    const trimmed = description.trim();
    if (!trimmed) return;

    setAiNotice(null);
    const ranked = scoreRulesDeterministic(trimmed, rules, agency);
    const topDeterministic = ranked[0] || { rule: selectedRule, score: 0, matchedTerms: [] };

    setSelectedRuleId(topDeterministic.rule.id);
    setMatchScore(topDeterministic.score);
    setMatchedTerms(topDeterministic.matchedTerms);
    setEngineSource('deterministic');
    setAiConfidenceRationale(undefined);

    let finalSubCode = topDeterministic.rule.code;

    if (!aiSettings.hybridMode) {
      logVisitUsageEvent({
        webhookUrl: aiSettings.analyticsWebhookUrl,
        eventType: 'classification',
        selectedAgency: agency,
        modality,
        detectedSubCode: finalSubCode,
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const topCandidates = ranked.slice(0, 6).map((c) => ({
        code: c.rule.code,
        title: c.rule.title,
        description: c.rule.description,
        conditionQuestion: c.rule.agencies[agency].conditionQuestion,
      }));

      const res = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agency,
          modality,
          description: trimmed,
          candidateRules: topCandidates,
        }),
      });

      const rawBody = await res.text();
      let data: Record<string, unknown> | null = null;
      try {
        data = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : null;
      } catch {
        data = null;
      }

      if (!res.ok) {
        const serverReason =
          (data && typeof data.message === 'string' && data.message) ||
          (data && typeof data.error === 'string' && data.error) ||
          `Server returned HTTP ${res.status}${res.statusText ? ` ${res.statusText}` : ''}`;
        setAiNotice(`${serverReason} Using deterministic weighted scorer.`);
        return;
      }

      if (!data) {
        setAiNotice('Gemini endpoint returned an empty or non-JSON response. Using deterministic weighted scorer.');
        return;
      }

      const aiMatchedRule = rules.find((r) => r.code === data.selectedCode);
      if (!aiMatchedRule) {
        setAiNotice(
          `Gemini returned unrecognized code "${String(data.selectedCode ?? '')}". Using deterministic match (${topDeterministic.rule.code}).`
        );
        return;
      }

      finalSubCode = aiMatchedRule.code;
      setSelectedRuleId(aiMatchedRule.id);
      setEngineSource('hybrid-ai');
      setAiConfidenceRationale(
        typeof data.confidenceRationale === 'string' ? data.confidenceRationale : undefined
      );

      if (aiSettings.autoSuggestConditions) {
        setAnswers((prev) => ({
          agencyPrimaryCondition:
            typeof data.suggestedPrimaryCondition === 'boolean'
              ? data.suggestedPrimaryCondition
              : prev.agencyPrimaryCondition,
          ichQ5eComparability:
            typeof data.suggestedIchQ5e === 'boolean'
              ? data.suggestedIchQ5e
              : prev.ichQ5eComparability,
          concurrentChanges:
            typeof data.impliesBundling === 'boolean'
              ? data.impliesBundling
              : prev.concurrentChanges,
        }));
      }
    } catch (err: unknown) {
      const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
      const reason = isOffline
        ? 'Browser is offline'
        : err instanceof Error && err.message
          ? `Server request failed (${err.message})`
          : 'Unable to reach /api/classify endpoint';
      setAiNotice(`${reason}. Using built-in deterministic weighted scorer.`);
    } finally {
      setIsAnalyzing(false);
      logVisitUsageEvent({
        webhookUrl: aiSettings.analyticsWebhookUrl,
        eventType: 'classification',
        selectedAgency: agency,
        modality,
        detectedSubCode: finalSubCode,
      });
    }
  };

  const handleSelectRule = (rule: BiologicRule) => {
    setSelectedRuleId(rule.id);
    setMatchScore(120);
    setMatchedTerms([rule.code]);
    setEngineSource('deterministic');
    setAiConfidenceRationale(undefined);
    setAiNotice(null);
  };

  const handleApplyScenario = (scenario: SampleScenario) => {
    setModality(scenario.modality);
    setDescription(scenario.description);
    setSelectedRuleId(scenario.suggestedRuleCode);
    setAnswers(scenario.defaultAnswers);
    setMatchScore(135);
    setMatchedTerms([scenario.suggestedRuleCode]);
    setEngineSource('deterministic');
    setAiConfidenceRationale(undefined);
    setAiNotice(null);
  };

  const bundling = useMemo(
    () => detectMultiChangeBundling(description, agency, answers.concurrentChanges),
    [description, agency, answers.concurrentChanges]
  );

  const predictionResult = useMemo(
    () =>
      evaluateRuleForAgency({
        rule: selectedRule,
        agency,
        modality,
        answers,
        description,
        matchScore,
        matchedTerms,
        engineSource,
        aiConfidenceRationale,
      }),
    [
      selectedRule,
      agency,
      modality,
      answers,
      description,
      matchScore,
      matchedTerms,
      engineSource,
      aiConfidenceRationale,
    ]
  );

  const handleToggleChecklistItem = (item: string) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const handleDownloadJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      agency: predictionResult.agency,
      modality: predictionResult.modality,
      variationCode: predictionResult.rule.code,
      variationTitle: predictionResult.rule.title,
      determination: predictionResult.outcome,
      guardrailAnswers: answers,
      auditLog: predictionResult.auditLog,
      bundlingDetection: predictionResult.bundling,
      description,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Kyro_${predictionResult.agency}_${predictionResult.rule.code}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSaveRules = (updated: BiologicRule[]) => {
    setRules(updated);
    try {
      localStorage.setItem(STORAGE_RULES_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetRules = () => {
    setRules(ALL_BIOLOGICS_RULES);
    try {
      localStorage.removeItem(STORAGE_RULES_KEY);
    } catch {
      // ignore
    }
  };

  const handleUpdateProfile = (profile: SubmissionProfile) => {
    setAiSettings((prev) => ({ ...prev, profile }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <TopCommandBar
        modality={modality}
        onModalityChange={setModality}
        ruleCount={rules.length}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        compareMode={compareMode}
        onToggleCompareMode={() => setCompareMode((c) => !c)}
        onOpenTaxonomy={() => setTaxonomyOpen(true)}
        onOpenRuleEditor={() => setRuleEditorOpen(true)}
        onOpenAISettings={() => setAiSettingsOpen(true)}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Column: Steps 1 & 2 (Intake & Agency-Specific Guardrails) */}
          <div className="xl:col-span-5 no-print">
            <AgencyIntakePanel
              agency={agency}
              onAgencyChange={setAgency}
              modality={modality}
              onModalityChange={setModality}
              description={description}
              onDescriptionChange={handleDescriptionChange}
              selectedRule={selectedRule}
              allRules={rules}
              onSelectRule={handleSelectRule}
              answers={answers}
              onAnswersChange={setAnswers}
              bundling={bundling}
              isAnalyzing={isAnalyzing}
              hybridMode={aiSettings.hybridMode}
              onAnalyze={handleAnalyze}
              onApplyScenario={handleApplyScenario}
              onOpenTaxonomy={() => setTaxonomyOpen(true)}
              aiNotice={aiNotice}
            />
          </div>

          {/* Right Column: Step 3 (Authoritative Single-Agency Determination Card) */}
          <div className="xl:col-span-7">
            <DeterminationCard
              result={predictionResult}
              answers={answers}
              description={description}
              checkedItems={checkedItems}
              onToggleChecklistItem={handleToggleChecklistItem}
              onOpenCoverLetter={() => setCoverLetterOpen(true)}
              onPrintPdf={() => window.print()}
              onDownloadJson={handleDownloadJson}
              compareMode={compareMode}
              aiNotice={aiNotice}
            />
          </div>
        </div>
      </main>

      <footer className="no-print border-t border-slate-200 dark:border-slate-800 py-4 px-4 sm:px-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>
            Kyro · Post-Approval Biologics Variation Predictor ({rules.length} Modular Rules Loaded)
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span>
              Supporting CDSCO (NDCT 2019), EMA (Reg. 1234/2008), and USFDA (21 CFR 601.12) · ICH Q5E / Q5D / Q6B
            </span>
            {!checkInDismissed && (
              <div className="inline-flex items-center rounded-full border border-teal-200 dark:border-teal-800/80 bg-teal-50/80 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 shadow-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setCheckInOpen(true)}
                  className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 text-[11px] font-medium hover:bg-teal-100/70 dark:hover:bg-teal-900/50 transition-colors whitespace-nowrap"
                >
                  <MessageSquarePlus className="w-3 h-3" />
                  <span>Reviewer / Visitor Check-In</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckInDismissed(true);
                    try {
                      sessionStorage.setItem(SESSION_CHECKIN_DISMISSED_KEY, 'true');
                    } catch {
                      // ignore
                    }
                  }}
                  aria-label="Dismiss Reviewer / Visitor Check-In button"
                  className="pr-2 pl-1 py-1 text-teal-600/80 dark:text-teal-400/80 hover:text-teal-900 dark:hover:text-teal-200 hover:bg-teal-100/70 dark:hover:bg-teal-900/50 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Slide-Over Drawers & Modals */}
      <CoverLetterDrawer
        open={coverLetterOpen}
        onClose={() => setCoverLetterOpen(false)}
        result={predictionResult}
        description={description}
        answers={answers}
        aiSettings={aiSettings}
        onUpdateProfile={handleUpdateProfile}
      />

      <TaxonomyDrawer
        open={taxonomyOpen}
        onClose={() => setTaxonomyOpen(false)}
        rules={rules}
        agency={agency}
        selectedRuleId={selectedRule.id}
        onSelectRule={handleSelectRule}
      />

      <RuleEditorModal
        open={ruleEditorOpen}
        onClose={() => setRuleEditorOpen(false)}
        rules={rules}
        onSaveRules={handleSaveRules}
        onResetRules={handleResetRules}
      />

      <AISettingsModal
        open={aiSettingsOpen}
        onClose={() => setAiSettingsOpen(false)}
        settings={aiSettings}
        onUpdateSettings={setAiSettings}
      />

      <VisitorCheckInModal
        open={checkInOpen}
        onClose={() => setCheckInOpen(false)}
        webhookUrl={aiSettings.analyticsWebhookUrl}
        agency={agency}
        modality={modality}
        detectedSubCode={selectedRule.code}
      />
    </div>
  );
}
