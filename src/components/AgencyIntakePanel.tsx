import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import { AGENCY_CONFIG, MODALITIES, SAMPLE_SCENARIOS } from '../data/agencyConfig';
import {
  Agency,
  BiologicRule,
  BundlingDetection,
  ConditionAnswers,
  Modality,
  SampleScenario,
} from '../types/regulatory';

interface AgencyIntakePanelProps {
  agency: Agency;
  onAgencyChange: (agency: Agency) => void;
  modality: Modality;
  onModalityChange: (modality: Modality) => void;
  description: string;
  onDescriptionChange: (text: string) => void;
  selectedRule: BiologicRule;
  allRules: BiologicRule[];
  onSelectRule: (rule: BiologicRule) => void;
  answers: ConditionAnswers;
  onAnswersChange: (answers: ConditionAnswers) => void;
  bundling: BundlingDetection;
  isAnalyzing: boolean;
  hybridMode: boolean;
  onAnalyze: () => void;
  onApplyScenario: (scenario: SampleScenario) => void;
  onOpenTaxonomy: () => void;
  aiNotice: string | null;
}

const AGENCIES: Agency[] = ['CDSCO', 'EMA', 'USFDA'];

export const AgencyIntakePanel: React.FC<AgencyIntakePanelProps> = ({
  agency,
  onAgencyChange,
  modality,
  onModalityChange,
  description,
  onDescriptionChange,
  selectedRule,
  allRules,
  onSelectRule,
  answers,
  onAnswersChange,
  bundling,
  isAnalyzing,
  hybridMode,
  onAnalyze,
  onApplyScenario,
  onOpenTaxonomy,
  aiNotice,
}) => {
  const [subCodeQuery, setSubCodeQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const agencyCfg = AGENCY_CONFIG[agency];
  const agencySpec = selectedRule.agencies[agency];

  const filteredSubCodes = useMemo(() => {
    const q = subCodeQuery.trim().toLowerCase();
    if (!q) return allRules.slice(0, 10);
    return allRules
      .filter(
        (r) =>
          r.code.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.section.toLowerCase().includes(q) ||
          r.cmcImpact.toLowerCase().includes(q) ||
          r.keywords.some((k) => k.toLowerCase().includes(q)) ||
          r.agencies[agency].if_yes.subCode.toLowerCase().includes(q) ||
          r.agencies[agency].if_no.subCode.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const aExact = a.code.toLowerCase() === q ? 3 : a.code.toLowerCase().startsWith(q) ? 2 : 0;
        const bExact = b.code.toLowerCase() === q ? 3 : b.code.toLowerCase().startsWith(q) ? 2 : 0;
        return bExact - aExact;
      })
      .slice(0, 20);
  }, [subCodeQuery, allRules, agency]);

  return (
    <div className="space-y-6">
      {/* Step 1: Primary Agency Selector & Input Studio */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {/* Agency-Specific Top Accent Banner */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${agencyCfg.accentGradient}`} />

        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Step 1 · Single-Agency Jurisdiction
              </p>
              <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                {agencyCfg.label} Variation Intake
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {agencyCfg.primaryGuidance}
              </p>
            </div>
          </div>

          {/* 3-Way Single-Select Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Select Primary Regulatory Agency"
            className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70"
          >
            {AGENCIES.map((ag) => {
              const active = agency === ag;
              const cfg = AGENCY_CONFIG[ag];
              return (
                <button
                  key={ag}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onAgencyChange(ag)}
                  className={`py-2 px-3 rounded-md text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm ring-1 ring-slate-200 dark:ring-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {cfg.label}
                </button>
              );
            })}
          </div>

          {/* Modality Selector Strip */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Biologics Modality
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {MODALITIES.find((m) => m.id === modality)?.shortNote}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {MODALITIES.map((m) => {
                const isSelected = modality === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onModalityChange(m.id)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-medium border text-center transition-colors whitespace-nowrap truncate ${
                      isSelected
                        ? 'bg-teal-700 border-teal-700 text-white dark:bg-teal-600 dark:border-teal-600'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Sub-Code Quick Search + Taxonomy Drawer Trigger */}
          <div className="relative">
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="subcode-search"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Direct Sub-Code Lookup ({agency})
              </label>
              <button
                type="button"
                onClick={onOpenTaxonomy}
                className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline"
              >
                <BookOpen className="w-3 h-3" />
                <span>Browse All {allRules.length} Codes</span>
              </button>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="subcode-search"
                type="text"
                value={subCodeQuery}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
                onChange={(e) => {
                  setSubCodeQuery(e.target.value);
                  setShowDropdown(true);
                }}
                placeholder={`Search code (e.g., B.I.a.2.a, 21 CFR 601.12, Major Change) — Active: ${selectedRule.code}`}
                className="w-full h-9 pl-8 pr-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
              />
            </div>

            {showDropdown && (
              <div className="absolute z-20 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg divide-y divide-slate-100 dark:divide-slate-800">
                {filteredSubCodes.length === 0 ? (
                  <div className="p-3 text-xs text-slate-500 dark:text-slate-400">
                    No matching variation sub-code found. Use the NLP description box below.
                  </div>
                ) : (
                  filteredSubCodes.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onSelectRule(r);
                        setSubCodeQuery('');
                        setShowDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">
                            {r.code}
                          </span>
                          <span className="text-slate-400">·</span>
                          <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                            {r.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                          {r.agencies[agency].if_yes.subCode} / {r.agencies[agency].if_no.subCode}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* NLP Change Description Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="change-description"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Natural-Language Post-Approval Change Description
              </label>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {description.length} chars
              </span>
            </div>
            <textarea
              id="change-description"
              rows={4}
              value={description}
              onChange={(e) => onDescriptionChange(e.target.value)}
              placeholder={`Describe your planned ${modality} CMC or administrative change for ${agency} assessment (e.g., "Establish a new CHO-K1 Master Cell Bank (MCB) for our approved mAb biosimilar...")`}
              className="w-full p-3 text-sm leading-relaxed rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 resize-y"
            />
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Engine: {hybridMode ? 'Deterministic Scorer + Gemini 4 Hydrogen' : 'Offline Deterministic Scorer'}
              </span>
              <button
                type="button"
                onClick={onAnalyze}
                disabled={isAnalyzing || !description.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white transition-colors whitespace-nowrap shrink-0"
              >
                {hybridMode && <Sparkles className="w-3.5 h-3.5" />}
                <span>{isAnalyzing ? 'Verifying Variation...' : 'Classify Variation'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {aiNotice && (
              <div
                role="status"
                className="mt-2 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 rounded-md px-3 py-2"
              >
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Deterministic Fallback Active: </span>
                  <span>{aiNotice}</span>
                </div>
              </div>
            )}
          </div>

          {/* Multi-Change Bundling Guardrail Alert */}
          {bundling.isBundled && (
            <div
              role="alert"
              className="rounded-lg border border-amber-300 dark:border-amber-700/80 bg-amber-50/90 dark:bg-amber-950/40 p-3.5 space-y-1.5"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-amber-950 dark:text-amber-200">
                    {bundling.agencyWarningTitle}
                  </p>
                  <p className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-200/90">
                    {bundling.agencyWarningBody}
                  </p>
                  {bundling.detectedClauses.length > 0 && (
                    <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300 pt-0.5">
                      Detected scopes: {bundling.detectedClauses.join(' · ')}
                    </p>
                  )}
                  <p className="text-[11px] font-mono text-amber-700 dark:text-amber-400">
                    Citation: {bundling.regulatoryCitation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 6 One-Click Sample Scenario Buttons */}
          <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Quick Sample Scenarios
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_SCENARIOS.map((scen) => {
                const isActive = selectedRule.code === scen.suggestedRuleCode && description === scen.description;
                return (
                  <button
                    key={scen.id}
                    type="button"
                    onClick={() => onApplyScenario(scen)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-teal-50 border-teal-300 text-teal-900 dark:bg-teal-950/60 dark:border-teal-700 dark:text-teal-200'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {scen.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Step 2: Agency-Specific CMC & ICH Q5E Guardrail Switches */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Step 2 · {agency} Regulatory & ICH Q5E Guardrails
          </p>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mt-0.5">
            Binary Condition Switches ({selectedRule.code})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Tailored strictly to {agencyCfg.label} filing rules. Toggle Yes/No to recalculate the statutory tier.
          </p>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {/* Guardrail 1: Active Rule's Agency-Specific Primary Condition */}
          <BinaryGuardrailRow
            label={agencySpec.conditionQuestion}
            tooltip={agencySpec.conditionTooltip}
            badgeText={`${agency} Primary Gate`}
            value={answers.agencyPrimaryCondition}
            onChange={(val) =>
              onAnswersChange({ ...answers, agencyPrimaryCondition: val })
            }
          />

          {/* Guardrail 2: ICH Q5E Comparability */}
          <BinaryGuardrailRow
            label={agencyCfg.secondaryGuardrailLabel}
            tooltip={
              selectedRule.requiresIchQ5e
                ? agencyCfg.secondaryGuardrailTooltip
                : `${selectedRule.cmcImpact} variations do not automatically trigger ICH Q5E analytical comparability unless manufacturing processes or CQA profiles are modified.`
            }
            badgeText={selectedRule.requiresIchQ5e ? 'ICH Q5E Required' : 'ICH Q5E Not Triggered'}
            value={answers.ichQ5eComparability}
            onChange={(val) =>
              onAnswersChange({ ...answers, ichQ5eComparability: val })
            }
          />

          {/* Guardrail 3: Agency-Specific Protocol / Concurrent Change Condition */}
          <BinaryGuardrailRow
            label={agencyCfg.concurrentLabel}
            tooltip={agencyCfg.concurrentTooltip}
            badgeText={
              agency === 'CDSCO'
                ? 'Concurrent / Similar Biologics'
                : agency === 'EMA'
                  ? 'EMA PACMP Status'
                  : 'USFDA Comparability Protocol'
            }
            value={answers.concurrentChanges}
            onChange={(val) =>
              onAnswersChange({ ...answers, concurrentChanges: val })
            }
          />
        </div>
      </section>
    </div>
  );
};

interface BinaryGuardrailRowProps {
  label: string;
  tooltip: string;
  badgeText: string;
  value: boolean;
  onChange: (val: boolean) => void;
}

const BinaryGuardrailRow: React.FC<BinaryGuardrailRowProps> = ({
  label,
  tooltip,
  badgeText,
  value,
  onChange,
}) => {
  return (
    <div className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="space-y-1 pr-2">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span>{badgeText}</span>
          <span className="group relative inline-flex items-center cursor-help">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute left-0 bottom-full mb-2 w-72 p-2.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] leading-relaxed shadow-lg z-40 border border-slate-700">
              {tooltip}
            </span>
          </span>
        </div>
        <p className="text-xs sm:text-[13px] font-medium text-slate-800 dark:text-slate-200 leading-snug">
          {label}
        </p>
      </div>

      <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 self-start sm:self-center">
        <button
          type="button"
          onClick={() => onChange(true)}
          aria-pressed={value === true}
          className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
            value === true
              ? 'bg-teal-700 text-white dark:bg-teal-600 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          Yes
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          aria-pressed={value === false}
          className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
            value === false
              ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          No
        </button>
      </div>
    </div>
  );
};
