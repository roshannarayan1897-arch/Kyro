import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { Agency, BiologicRule, RuleSection } from '../types/regulatory';

interface TaxonomyDrawerProps {
  open: boolean;
  onClose: () => void;
  rules: BiologicRule[];
  agency: Agency;
  selectedRuleId: string;
  onSelectRule: (rule: BiologicRule) => void;
}

const SECTIONS: { id: RuleSection; label: string; subtitle: string }[] = [
  { id: 'A', label: 'Section A', subtitle: 'Administrative Changes' },
  { id: 'B.I', label: 'Section B.I', subtitle: 'Drug Substance (DS) & Cell Banks' },
  { id: 'B.II', label: 'Section B.II', subtitle: 'Drug Product (DP) & Packaging' },
  { id: 'C.I', label: 'Section C.I', subtitle: 'Clinical, Safety & Biosimilar Labeling' },
];

export const TaxonomyDrawer: React.FC<TaxonomyDrawerProps> = ({
  open,
  onClose,
  rules,
  agency,
  selectedRuleId,
  onSelectRule,
}) => {
  const [search, setSearch] = useState('');
  const [activeSection, setActiveSection] = useState<RuleSection | 'ALL'>('ALL');

  const filteredRules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rules.filter((r) => {
      if (activeSection !== 'ALL' && r.section !== activeSection) return false;
      if (!q) return true;
      return (
        r.code.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.keywords.some((k) => k.toLowerCase().includes(q)) ||
        r.agencies[agency].if_yes.subCode.toLowerCase().includes(q) ||
        r.agencies[agency].if_no.subCode.toLowerCase().includes(q)
      );
    });
  }, [rules, search, activeSection, agency]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Biologics Variation Taxonomy Browser"
    >
      <div className="w-full max-w-2xl h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Biologics Variation Taxonomy ({rules.length} Active Rules)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showing {agency} sub-codes and regulatory conditions
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Taxonomy Browser"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Section Filter */}
        <div className="px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 space-y-3 shrink-0 bg-slate-50/70 dark:bg-slate-950/40">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Filter by code, title, or ${agency} sub-code...`}
              className="w-full h-9 pl-8 pr-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveSection('ALL')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                activeSection === 'ALL'
                  ? 'bg-teal-700 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              All ({rules.length})
            </button>
            {SECTIONS.map((sec) => {
              const count = rules.filter((r) => r.section === sec.id).length;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveSection(sec.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    activeSection === sec.id
                      ? 'bg-teal-700 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {sec.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Rule List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {filteredRules.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No variation rules match this filter
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try clearing your search query or switching sections.
              </p>
            </div>
          ) : (
            filteredRules.map((r) => {
              const isSelected = r.id === selectedRuleId;
              const spec = r.agencies[agency];
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onSelectRule(r);
                    onClose();
                  }}
                  className={`w-full text-left px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors ${
                    isSelected ? 'bg-teal-50/70 dark:bg-teal-950/30' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
                          {r.code}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {r.cmcImpact}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {spec.if_yes.subCode} / {spec.if_no.subCode}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {r.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {r.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
