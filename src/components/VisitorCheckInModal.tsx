import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Send, Star, X } from 'lucide-react';
import { Agency, Modality } from '../types/regulatory';
import { submitVisitorCheckIn } from '../utils/analytics';

interface VisitorCheckInModalProps {
  open: boolean;
  onClose: () => void;
  webhookUrl?: string;
  agency: Agency;
  modality: Modality;
  detectedSubCode: string;
}

const ROLE_SUGGESTIONS = [
  'Regulatory Affairs',
  'CMC / MSAT',
  'Quality Assurance',
  'Student / Researcher',
];

export const VisitorCheckInModal: React.FC<VisitorCheckInModalProps> = ({
  open,
  onClose,
  webhookUrl,
  agency,
  modality,
  detectedSubCode,
}) => {
  const [name, setName] = useState('');
  const [roleOrCompany, setRoleOrCompany] = useState('');
  const [rating, setRating] = useState<number | null>(null);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    done: boolean;
    remoteDelivered: boolean;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setSubmittedState(null);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await submitVisitorCheckIn({
        webhookUrl,
        name,
        roleOrCompany,
        rating,
        feedback,
        selectedAgency: agency,
        modality,
        detectedSubCode,
      });
      setSubmittedState({
        done: true,
        remoteDelivered: res.delivered,
      });
      setName('');
      setRoleOrCompany('');
      setRating(null);
      setFeedback('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Reviewer / Visitor Check-In"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-700 dark:text-teal-400">
              <MessageSquarePlus className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Reviewer / Visitor Check-In
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                All fields are optional · Takes 15 seconds
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Check-In Modal"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedState?.done ? (
          <div className="p-6 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Thank you for checking in!
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {submittedState.remoteDelivered
                  ? 'Your check-in and feedback have been logged via the configured webhook.'
                  : 'Your check-in has been acknowledged (no external webhook URL is currently configured).'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white"
            >
              Return to BioReg
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label
                htmlFor="checkin-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Name <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                id="checkin-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Dr. Elena Rostova"
                className="w-full h-9 px-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
              />
            </div>

            <div>
              <label
                htmlFor="checkin-role"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Role / Company <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                id="checkin-role"
                type="text"
                value={roleOrCompany}
                onChange={(e) => setRoleOrCompany(e.target.value)}
                placeholder="e.g., Regulatory Affairs, CMC, Student"
                className="w-full h-9 px-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
              />
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {ROLE_SUGGESTIONS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setRoleOrCompany(chip)}
                    className={`px-2 py-0.5 rounded text-[11px] border transition-colors ${
                      roleOrCompany === chip
                        ? 'bg-teal-50 border-teal-300 text-teal-800 dark:bg-teal-950/60 dark:border-teal-700 dark:text-teal-200'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Rating <span className="text-slate-400 font-normal">(optional)</span>
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (hoveredStar ?? rating ?? 0) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(null)}
                      onClick={() => setRating(rating === star ? null : star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={rating === star}
                      className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Star
                        className={`w-5 h-5 transition-colors ${
                          active
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}
                {rating !== null && (
                  <span className="ml-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    {rating} / 5
                  </span>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="checkin-feedback"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Suggestion / Feedback <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="checkin-feedback"
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Any sub-codes, agencies, or dossier improvements you'd like to see?"
                className="w-full p-2.5 text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 resize-none"
              />
            </div>

            <div className="pt-1 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Submitting...' : 'Submit'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
