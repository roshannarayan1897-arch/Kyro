import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../data/agencyConfig';
import { generateOfflineCoverLetter } from '../engine/predictor';
import {
  AISettings,
  ConditionAnswers,
  PredictionResult,
  SubmissionProfile,
} from '../types/regulatory';

interface CoverLetterDrawerProps {
  open: boolean;
  onClose: () => void;
  result: PredictionResult;
  description: string;
  answers: ConditionAnswers;
  aiSettings: AISettings;
  onUpdateProfile: (profile: SubmissionProfile) => void;
}

export const CoverLetterDrawer: React.FC<CoverLetterDrawerProps> = ({
  open,
  onClose,
  result,
  description,
  answers,
  aiSettings,
  onUpdateProfile,
}) => {
  const [letterText, setLetterText] = useState('');
  const [sourceMode, setSourceMode] = useState<'offline' | 'gemini'>('offline');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const cfg = AGENCY_CONFIG[result.agency];

  // Auto-populate clean offline template whenever drawer opens or agency/rule/profile changes
  useEffect(() => {
    if (!open) return;
    const draft = generateOfflineCoverLetter({
      result,
      description,
      answers,
      profile: aiSettings.profile,
    });
    setLetterText(draft);
    setSourceMode('offline');
    setErrorMsg(null);
  }, [open, result, description, answers, aiSettings.profile]);

  if (!open) return null;

  const handleGenerateWithGemini = async () => {
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const resp = await fetch('/api/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agency: result.agency,
          modality: result.modality,
          description: description || result.rule.description,
          ruleCode: result.rule.code,
          ruleTitle: result.rule.title,
          classification: result.outcome.classification,
          subCode: result.outcome.subCode,
          timeline: result.outcome.timeline,
          implementationRule: result.outcome.implementationRule,
          sourceAttribution: result.outcome.sourceAttribution,
          conditionQuestion: result.rule.agencies[result.agency].conditionQuestion,
          answers,
          dossierChecklist: result.outcome.dossierChecklist,
          profile: aiSettings.profile,
          detailLevel: aiSettings.detailLevel,
          addressee: cfg.coverLetterAddressee,
          bundlingNote: result.bundling.isBundled ? result.bundling.agencyWarningBody : null,
        }),
      });

      const rawBody = await resp.text();
      let data: Record<string, unknown> | null = null;
      try {
        data = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : null;
      } catch {
        data = null;
      }

      if (!resp.ok || !data || typeof data.coverLetter !== 'string') {
        const reason =
          (data && typeof data.message === 'string' && data.message) ||
          (data && typeof data.error === 'string' && data.error) ||
          `Server returned HTTP ${resp.status}${resp.statusText ? ` ${resp.statusText}` : ''}`;
        throw new Error(reason);
      }

      setLetterText(data.coverLetter);
      setSourceMode('gemini');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gemini drafting failed.';
      setErrorMsg(`${msg} Using the verified offline ${result.agency} template below.`);
      setSourceMode('offline');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUseOfflineTemplate = () => {
    const draft = generateOfflineCoverLetter({
      result,
      description,
      answers,
      profile: aiSettings.profile,
    });
    setLetterText(draft);
    setSourceMode('offline');
    setErrorMsg(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(letterText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMsg('Clipboard access was denied by the browser. Select text manually to copy.');
    }
  };

  const handleDownloadTxt = () => {
    const safeCode = result.rule.code.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filename = `BioReg_${result.agency}_${safeCode}_CoverLetter.txt`;
    const blob = new Blob([letterText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={`${result.agency} Cover Letter Generator`}
    >
      <div className="w-full max-w-3xl h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl">
        {/* Top Accent & Header */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${cfg.accentGradient} shrink-0`} />
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{cfg.coverLetterFormatName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{result.outcome.subCode}</span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
              {result.agency} Submission Cover Letter & ICH Q5E Rationale
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cover Letter Drawer"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Editable Submission Placeholders */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Submission Placeholders (Auto-Embedded)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Source: {sourceMode === 'gemini' ? 'Gemini 4 Hydrogen Draft' : 'Verified Offline Template'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                MAH / Applicant Name
              </label>
              <input
                type="text"
                value={aiSettings.profile.companyName}
                onChange={(e) =>
                  onUpdateProfile({ ...aiSettings.profile, companyName: e.target.value })
                }
                placeholder="e.g., BioApex Therapeutics Ltd."
                className="w-full h-8 px-2.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                Product Name / INN
              </label>
              <input
                type="text"
                value={aiSettings.profile.productName}
                onChange={(e) =>
                  onUpdateProfile({ ...aiSettings.profile, productName: e.target.value })
                }
                placeholder="e.g., Trastuzumab 150 mg"
                className="w-full h-8 px-2.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                License No.
              </label>
              <input
                type="text"
                value={aiSettings.profile.licenseNumber}
                onChange={(e) =>
                  onUpdateProfile({ ...aiSettings.profile, licenseNumber: e.target.value })
                }
                placeholder="e.g., MFG/BIO/2023/041"
                className="w-full h-8 px-2.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                {result.agency === 'USFDA' ? 'BLA No.' : result.agency === 'EMA' ? 'MA / Procedure No.' : 'CT-21 / MA Ref'}
              </label>
              <input
                type="text"
                value={aiSettings.profile.applicationNumber}
                onChange={(e) =>
                  onUpdateProfile({ ...aiSettings.profile, applicationNumber: e.target.value })
                }
                placeholder="e.g., BLA 761234"
                className="w-full h-8 px-2.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleGenerateWithGemini}
              disabled={isGenerating || !aiSettings.hybridMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isGenerating ? 'Drafting with Gemini...' : 'Draft with Gemini 4 Hydrogen'}</span>
            </button>

            <button
              type="button"
              onClick={handleUseOfflineTemplate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset to Offline Template</span>
            </button>
          </div>

          {errorMsg && (
            <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-md px-3 py-2">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Editable Cover Letter Body */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col">
          <label htmlFor="cover-letter-editor" className="sr-only">
            Submission Cover Letter Text
          </label>
          <textarea
            id="cover-letter-editor"
            value={letterText}
            onChange={(e) => setLetterText(e.target.value)}
            className="flex-1 w-full min-h-[380px] p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-600/30 resize-none"
          />
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <FileText className="w-3.5 h-3.5" />
            <span>
              Includes {result.outcome.sourceAttribution.sectionClause} & {result.outcome.sourceAttribution.ichReference}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy to Clipboard'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Cover Letter (.TXT)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
