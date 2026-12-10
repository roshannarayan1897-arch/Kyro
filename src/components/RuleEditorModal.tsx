import React, { useEffect, useState } from 'react';
import { Code2, Download, RotateCcw, Save, X } from 'lucide-react';
import { BiologicRule } from '../types/regulatory';

interface RuleEditorModalProps {
  open: boolean;
  onClose: () => void;
  rules: BiologicRule[];
  onSaveRules: (updated: BiologicRule[]) => void;
  onResetRules: () => void;
}

export const RuleEditorModal: React.FC<RuleEditorModalProps> = ({
  open,
  onClose,
  rules,
  onSaveRules,
  onResetRules,
}) => {
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setJsonText(JSON.stringify(rules, null, 2));
      setError(null);
      setSavedNotice(null);
    }
  }, [open, rules]);

  if (!open) return null;

  const handleSave = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('Rules JSON must be a non-empty array of BiologicRule objects.');
      }
      for (const item of parsed) {
        if (!item.id || !item.code || !item.agencies?.CDSCO || !item.agencies?.EMA || !item.agencies?.USFDA) {
          throw new Error(
            `Rule "${item.code || 'unknown'}" is missing required fields (id, code, agencies.CDSCO/EMA/USFDA).`
          );
        }
      }
      onSaveRules(parsed as BiologicRule[]);
      setError(null);
      setSavedNotice(`Saved ${parsed.length} regulatory variation rules to active workspace.`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid JSON syntax.');
      setSavedNotice(null);
    }
  };

  const handleExport = () => {
    const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bioreg_biologics_rules.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="JSON Rule Editor"
    >
      <div className="w-full max-w-4xl max-h-[90vh] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                JSON Rule Editor (Modular Biologics Rules)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Inspect, customize, or add regulatory variation rules directly in JSON ({rules.length} loaded)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close JSON Rule Editor"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 p-5 overflow-hidden flex flex-col gap-3">
          {error && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2 text-xs text-rose-800 dark:text-rose-200">
              {error}
            </div>
          )}
          {savedNotice && (
            <div className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2 text-xs text-emerald-800 dark:text-emerald-200">
              {savedNotice}
            </div>
          )}

          <textarea
            aria-label="Biologics Rules JSON Editor"
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            spellCheck={false}
            className="flex-1 min-h-[420px] w-full p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-600/30 resize-none"
          />
        </div>

        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onResetRules}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Default 25 Rules</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Apply & Save Rules</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
