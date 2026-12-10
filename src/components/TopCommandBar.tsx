import React from 'react';
import {
  BookOpen,
  Code2,
  Columns3,
  Dna,
  Moon,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { MODALITIES } from '../data/agencyConfig';
import { Modality } from '../types/regulatory';

interface TopCommandBarProps {
  modality: Modality;
  onModalityChange: (m: Modality) => void;
  ruleCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  compareMode: boolean;
  onToggleCompareMode: () => void;
  onOpenTaxonomy: () => void;
  onOpenRuleEditor: () => void;
  onOpenAISettings: () => void;
}

export const TopCommandBar: React.FC<TopCommandBarProps> = ({
  modality,
  onModalityChange,
  ruleCount,
  darkMode,
  onToggleDarkMode,
  compareMode,
  onToggleCompareMode,
  onOpenTaxonomy,
  onOpenRuleEditor,
  onOpenAISettings,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark + Modality Selector */}
        <div className="flex items-center gap-5 min-w-0">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-teal-700 dark:bg-teal-600 flex items-center justify-center text-white">
              <Dna className="w-4 h-4" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
              BioReg
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800">
            <label
              htmlFor="modality-select"
              className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap"
            >
              Modality
            </label>
            <select
              id="modality-select"
              value={modality}
              onChange={(e) => onModalityChange(e.target.value as Modality)}
              className="h-8 px-2.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
            >
              {MODALITIES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Zone 2: Workspace Tools (Taxonomy, JSON Rule Editor, AI Settings) */}
        <nav className="hidden md:flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenTaxonomy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
            <span>Taxonomy Browser</span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
              ({ruleCount})
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenRuleEditor}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>JSON Rule Editor</span>
          </button>

          <button
            type="button"
            onClick={onOpenAISettings}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>AI Settings</span>
          </button>
        </nav>

        {/* Zone 3: Compare Agencies Toggle + Dark/Light Mode */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleCompareMode}
            aria-pressed={compareMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              compareMode
                ? 'bg-indigo-50 border-indigo-300 text-indigo-800 dark:bg-indigo-950/60 dark:border-indigo-700 dark:text-indigo-200'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Compare with other agencies</span>
            <span className="sm:hidden">Compare</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Secondary Utility Strip */}
      <div className="md:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto">
        <select
          aria-label="Select Biologics Modality"
          value={modality}
          onChange={(e) => onModalityChange(e.target.value as Modality)}
          className="h-7 px-2 text-xs font-medium rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100"
        >
          {MODALITIES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTaxonomy}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded whitespace-nowrap"
          >
            Taxonomy ({ruleCount})
          </button>
          <button
            type="button"
            onClick={onOpenRuleEditor}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded whitespace-nowrap"
          >
            Rules JSON
          </button>
          <button
            type="button"
            onClick={onOpenAISettings}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded whitespace-nowrap"
          >
            AI Settings
          </button>
        </div>
      </div>
    </header>
  );
};
