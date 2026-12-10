import React, { useEffect, useState } from 'react';
import { Link2, RefreshCw, SlidersHorizontal, X } from 'lucide-react';
import { AISettings } from '../types/regulatory';
import { getEnvAnalyticsWebhook, resolveAnalyticsWebhookUrl } from '../utils/analytics';

interface AISettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: AISettings;
  onUpdateSettings: (next: AISettings) => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({
  open,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  const [serverHealth, setServerHealth] = useState<{
    checked: boolean;
    geminiAvailable: boolean;
    liveTested: boolean;
    model: string;
    reason?: string;
    latencyMs?: number;
    checkedAt?: string;
  } | null>(null);
  const [checking, setChecking] = useState(false);

  const checkHealth = async (runLiveProbe = true) => {
    setChecking(true);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 18000);
    try {
      const url = runLiveProbe ? '/api/health?probe=true' : '/api/health';
      const res = await fetch(url, {
        cache: 'no-store',
        signal: controller.signal,
      });
      const rawBody = await res.text();
      let data: Record<string, unknown> | null = null;
      try {
        data = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : null;
      } catch {
        data = null;
      }

      if (!res.ok || !data) {
        setServerHealth({
          checked: true,
          geminiAvailable: false,
          liveTested: runLiveProbe,
          model: 'gemini-4-hydrogen',
          reason: `Health check failed (HTTP ${res.status}${res.statusText ? ` ${res.statusText}` : ''}).`,
          checkedAt: new Date().toLocaleTimeString(),
        });
        return;
      }

      setServerHealth({
        checked: true,
        geminiAvailable: Boolean(data.geminiAvailable),
        liveTested: Boolean(data.liveTested),
        model: typeof data.model === 'string' ? data.model : 'gemini-4-hydrogen',
        reason: typeof data.reason === 'string' ? data.reason : undefined,
        latencyMs: typeof data.latencyMs === 'number' ? data.latencyMs : undefined,
        checkedAt: new Date().toLocaleTimeString(),
      });
    } catch (err: unknown) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      const reason = isAbort
        ? 'Live Gemini probe timed out after 18 seconds.'
        : err instanceof Error && err.message
          ? `Cannot reach server health endpoint (${err.message}).`
          : 'Cannot reach server health endpoint.';
      setServerHealth({
        checked: true,
        geminiAvailable: false,
        liveTested: runLiveProbe,
        model: 'gemini-4-hydrogen',
        reason,
        checkedAt: new Date().toLocaleTimeString(),
      });
    } finally {
      window.clearTimeout(timer);
      setChecking(false);
    }
  };

  useEffect(() => {
    if (open) {
      checkHealth(true);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="AI Engine & Submission Settings"
    >
      <div className="w-full max-w-xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Hybrid AI Engine & Profile Settings
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Configure two-stage verification and default submission entity details
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Settings"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Server-Side Gemini Engine Availability */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 flex items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                <span
                  className={`inline-block w-2 h-2 rounded-full shrink-0 ${
                    checking
                      ? 'bg-amber-500 animate-pulse'
                      : serverHealth?.geminiAvailable
                        ? 'bg-emerald-500'
                        : 'bg-rose-500'
                  }`}
                />
                <span>
                  Server-Side Gemini Verification ({serverHealth?.model || 'gemini-4-hydrogen'})
                </span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {checking
                  ? 'Testing live Gemini inference via server...'
                  : serverHealth?.geminiAvailable
                    ? `${serverHealth.reason || 'Live Gemini probe passed.'} Hybrid AI active.`
                    : `${serverHealth?.reason || 'Gemini unavailable.'} Offline deterministic engine active.`}
              </div>
              {serverHealth?.checkedAt && !checking && (
                <div className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                  Last {serverHealth.liveTested ? 'live probe' : 'check'}: {serverHealth.checkedAt}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => checkHealth(true)}
              disabled={checking}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 shrink-0"
            >
              <RefreshCw className={`w-3 h-3 ${checking ? 'animate-spin' : ''}`} />
              <span>{checking ? 'Testing...' : 'Recheck'}</span>
            </button>
          </div>

          {/* Engine Mode Switches */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Two-Stage Hybrid Verification (Deterministic + Gemini)
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Disable to run strictly in offline deterministic weighted-scorer mode
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.hybridMode}
                onClick={() =>
                  onUpdateSettings({ ...settings, hybridMode: !settings.hybridMode })
                }
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  settings.hybridMode
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {settings.hybridMode ? 'Hybrid On' : 'Offline Only'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Auto-Apply AI Suggested Binary Conditions
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Update Yes/No switches automatically when Gemini detects clues in text
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.autoSuggestConditions}
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    autoSuggestConditions: !settings.autoSuggestConditions,
                  })
                }
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  settings.autoSuggestConditions
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {settings.autoSuggestConditions ? 'Enabled' : 'Manual'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Cover Letter Drafting Detail
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Controls scientific depth in AI-generated ICH Q5E rationales
                </div>
              </div>
              <div className="inline-flex p-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({ ...settings, detailLevel: 'concise' })
                  }
                  className={`px-2.5 py-1 rounded text-xs font-medium ${
                    settings.detailLevel === 'concise'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Concise
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({ ...settings, detailLevel: 'comprehensive' })
                  }
                  className={`px-2.5 py-1 rounded text-xs font-medium ${
                    settings.detailLevel === 'comprehensive'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Comprehensive
                </button>
              </div>
            </div>
          </div>

          {/* Default Signatory / Submission Profile */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              Default Signatory & Organization Profile
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  Signatory Name
                </label>
                <input
                  type="text"
                  value={settings.profile.signatoryName}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      profile: { ...settings.profile, signatoryName: e.target.value },
                    })
                  }
                  placeholder="Dr. A. Sharma"
                  className="w-full h-8 px-2.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  Signatory Title
                </label>
                <input
                  type="text"
                  value={settings.profile.signatoryTitle}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      profile: { ...settings.profile, signatoryTitle: e.target.value },
                    })
                  }
                  placeholder="VP, Global Regulatory Affairs"
                  className="w-full h-8 px-2.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {/* Visitor Analytics & Check-In Webhook */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                <Link2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                <span>Visitor Analytics & Check-In Webhook</span>
              </div>
              {resolveAnalyticsWebhookUrl(settings.analyticsWebhookUrl) ? (
                <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  Active
                </span>
              ) : (
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  Not configured
                </span>
              )}
            </div>
            <div>
              <label
                htmlFor="analytics-webhook-url"
                className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1"
              >
                Webhook URL (Google Apps Script Web App or Formspree endpoint — optional)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="analytics-webhook-url"
                  type="url"
                  value={settings.analyticsWebhookUrl ?? ''}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      analyticsWebhookUrl: e.target.value,
                    })
                  }
                  placeholder={
                    getEnvAnalyticsWebhook() || 'https://script.google.com/macros/s/.../exec'
                  }
                  className="flex-1 h-8 px-2.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
                {settings.analyticsWebhookUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({
                        ...settings,
                        analyticsWebhookUrl: '',
                      })
                    }
                    className="h-8 px-2.5 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Clear
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Logs anonymous session page views, variation classifications, and optional visitor check-ins. Leave blank to disable or use VITE_ANALYTICS_WEBHOOK.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
