import React from 'react';
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  CheckSquare,
  Clock,
  Download,
  FileText,
  Printer,
  Scale,
  ShieldAlert,
  Square,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../data/agencyConfig';
import {
  Agency,
  ConditionAnswers,
  PredictionResult,
  SeverityTier,
} from '../types/regulatory';
import { evaluateRuleForAgency } from '../engine/predictor';

interface DeterminationCardProps {
  result: PredictionResult;
  answers: ConditionAnswers;
  description: string;
  checkedItems: Record<string, boolean>;
  onToggleChecklistItem: (item: string) => void;
  onOpenCoverLetter: () => void;
  onPrintPdf: () => void;
  onDownloadJson: () => void;
  compareMode: boolean;
  aiNotice?: string | null;
}

function getSeverityMeta(severity: SeverityTier): {
  label: string;
  badgeClasses: string;
  icon: React.ReactNode;
} {
  if (severity === 'prior_approval') {
    return {
      label: 'Prior Approval Required',
      badgeClasses:
        'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800',
      icon: <ShieldAlert className="w-3.5 h-3.5 shrink-0" />,
    };
  }
  if (severity === 'moderate') {
    return {
      label: 'Moderate / Conditional',
      badgeClasses:
        'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
      icon: <AlertCircle className="w-3.5 h-3.5 shrink-0" />,
    };
  }
  return {
    label: 'Minor / Notification',
    badgeClasses:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800',
    icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
  };
}

export const DeterminationCard: React.FC<DeterminationCardProps> = ({
  result,
  answers,
  description,
  checkedItems,
  onToggleChecklistItem,
  onOpenCoverLetter,
  onPrintPdf,
  onDownloadJson,
  compareMode,
  aiNotice,
}) => {
  const { agency, rule, outcome, modality, auditLog, escalatedByIchQ5e, escalationReason } = result;
  const agencyCfg = AGENCY_CONFIG[agency];
  const severityMeta = getSeverityMeta(outcome.severity);

  const completedCount = outcome.dossierChecklist.filter((item) => checkedItems[item]).length;
  const modalityNote = rule.modalityNotes[modality];

  const otherAgencies: Agency[] = (['CDSCO', 'EMA', 'USFDA'] as Agency[]).filter(
    (a) => a !== agency
  );

  return (
    <div className="space-y-6">
      {/* Main Authoritative Determination Card */}
      <article className="print-container rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className={`h-1.5 w-full bg-gradient-to-r ${agencyCfg.accentGradient}`} />

        <div className="p-5 sm:p-6 space-y-6">
          {/* Header & Filing Category */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {agencyCfg.label}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{rule.code}</span>
                <span aria-hidden="true">·</span>
                <span>{modality}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {result.engineSource === 'hybrid-ai'
                    ? 'Verified (Gemini + Deterministic)'
                    : 'Deterministic Rule Match'}
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight text-balance">
                {outcome.classification}
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {rule.title}
              </p>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold shrink-0 self-start ${severityMeta.badgeClasses}`}
            >
              {severityMeta.icon}
              <span>{severityMeta.label}</span>
            </div>
          </div>

          {result.aiConfidenceRationale && (
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">
                AI Verification Rationale:{' '}
              </span>
              {result.aiConfidenceRationale}
            </div>
          )}

          {result.engineSource === 'deterministic' && aiNotice && (
            <div className="rounded-lg bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200">
              <span className="font-semibold">Gemini Verification Unavailable (Deterministic Fallback): </span>
              {aiNotice}
            </div>
          )}

          {escalatedByIchQ5e && escalationReason && (
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs text-rose-900 dark:text-rose-200">
              <span className="font-semibold">ICH Q5E Guardrail Triggered: </span>
              {escalationReason}
            </div>
          )}

          {/* Key Regulatory Metrics Row (Tabular Numerals) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Exact Sub-Code / Filing Tier
              </div>
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
                {outcome.subCode}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {outcome.filingTier}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                <span>Statutory Review Timeline</span>
              </div>
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
                {outcome.timeline}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <Scale className="w-3.5 h-3.5" />
                <span>Implementation Rule</span>
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                {outcome.implementationRule}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {outcome.implementationRule === 'Prior Approval Required'
                  ? 'Do not distribute post-change lots prior to written authorization'
                  : 'Implement per QMS change control and submit within statutory window'}
              </div>
            </div>
          </div>

          {/* Mandatory Regulatory Source Attribution & Proof Panel */}
          <div className="rounded-xl border border-teal-200 dark:border-teal-800/80 bg-teal-50/50 dark:bg-teal-950/20 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Regulatory Source Attribution & Proof Panel
                </h3>
              </div>
              <span className="font-mono text-[11px] font-medium text-teal-800 dark:text-teal-300">
                {outcome.sourceAttribution.ichReference}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Primary Regulation / Guidance Document
                </div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {outcome.sourceAttribution.documentTitle}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Exact Section, Annex, or Clause Number
                </div>
                <div className="font-mono font-semibold text-teal-800 dark:text-teal-300 mt-0.5">
                  {outcome.sourceAttribution.sectionClause}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-teal-200/70 dark:border-teal-800/50">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                Verbatim Regulatory Rule Excerpt / Justification Basis
              </div>
              <blockquote className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
                “{outcome.sourceAttribution.regulatoryExcerpt}”
              </blockquote>
            </div>

            {modalityNote && (
              <div className="pt-2 border-t border-teal-200/70 dark:border-teal-800/50 text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {modality} CMC Consideration:{' '}
                </span>
                {modalityNote}
              </div>
            )}
          </div>

          {/* Interactive Agency-Specific Dossier Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {agency} Submission Dossier Checklist
              </h3>
              <span className="font-mono tabular-nums text-xs font-medium text-slate-500 dark:text-slate-400">
                {completedCount} / {outcome.dossierChecklist.length} prepared
              </span>
            </div>

            <ul className="divide-y divide-slate-100 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
              {outcome.dossierChecklist.map((item) => {
                const checked = Boolean(checkedItems[item]);
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onToggleChecklistItem(item)}
                      className="w-full text-left px-3.5 py-2.5 flex items-start gap-2.5 hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-xs leading-relaxed ${
                          checked
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Boolean Decision Audit Log */}
          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Boolean Decision Audit Log
            </h3>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
              {auditLog.map((entry, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {entry.step}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      {entry.condition}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {entry.value ? 'TRUE' : 'FALSE'}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 max-w-xs text-right hidden md:inline">
                      {entry.effect}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 md:hidden">
                    {entry.effect}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Primary & Export Actions */}
          <div className="no-print pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onOpenCoverLetter}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span>Draft {agency} Cover Letter</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrintPdf}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={onDownloadJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download JSON</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Secondary Cross-Agency Comparison View (Only shown when explicitly toggled in Header) */}
      {compareMode && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                Secondary Reference View
              </p>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Cross-Agency Filing Comparison ({rule.code})
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Primary active agency remains {agency}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherAgencies.map((otherAgency) => {
              const otherResult = evaluateRuleForAgency({
                rule,
                agency: otherAgency,
                modality,
                answers,
                description,
                matchScore: result.matchScore,
                matchedTerms: result.matchedTerms,
                engineSource: result.engineSource,
              });
              const cfg = AGENCY_CONFIG[otherAgency];
              const sev = getSeverityMeta(otherResult.outcome.severity);

              return (
                <div
                  key={otherAgency}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {cfg.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-semibold ${sev.badgeClasses}`}
                    >
                      {sev.label}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {otherResult.outcome.classification}
                  </div>
                  <div className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    {otherResult.outcome.subCode} · {otherResult.outcome.timeline}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-800">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Source:{' '}
                    </span>
                    {otherResult.outcome.sourceAttribution.sectionClause}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
