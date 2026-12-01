'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Check, MessageCircle, Phone, X } from 'lucide-react';
import { PROJECT_CATEGORIES, type SiteSettings } from '@/lib/types';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  composeInquiryMessage,
} from '@/lib/validation';

interface InquiryModalProps {
  open: boolean;
  initialProjectType?: string;
  initialDetails?: string;
  settings: SiteSettings;
  onClose: () => void;
}

const BUDGET_OPTIONS = ['$250k – $500k', '$500k – $1m', '$1m – $5m', '$5m+', 'Not sure yet'];
const DRAWINGS_OPTIONS = ['Architectural plans ready', 'Need design + permits'];
const VISIT_WINDOWS = ['Morning (8–11 AM)', 'Midday (11 AM–2 PM)', 'Afternoon (2–5 PM)'];

export function InquiryModal({
  open,
  initialProjectType,
  initialDetails,
  settings,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(initialProjectType || 'Commercial');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [drawingsStatus, setDrawingsStatus] = useState(DRAWINGS_OPTIONS[0]);
  const [visitWindow, setVisitWindow] = useState(VISIT_WINDOWS[0]);
  const [details, setDetails] = useState(initialDetails || '');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const telHref = buildTelUrl(settings.phoneNumber);
  const composedDetails = [
    details.trim(),
    `Plans: ${drawingsStatus}.`,
    `Preferred callback/site visit: ${visitWindow}.`,
  ]
    .filter(Boolean)
    .join(' ');
  const composedText = composeInquiryMessage(
    settings.whatsappDefaultMessage,
    name,
    phone,
    `${projectType} (${budget})`,
    composedDetails
  );
  const composedWhatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    composedText
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !details.trim()) {
      setError('Please enter your name and brief project details.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 grid place-items-center p-4 sm:p-6 bg-[#080a08]/70 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        className="relative w-[min(620px,100%)] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#f4f2ec] text-[#111310] p-7 sm:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 grid w-10 h-10 place-items-center rounded-full border border-[#111310]/15 text-[#111310] hover:bg-[#111310] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="grid w-[72px] h-[72px] mx-auto mb-5 place-items-center rounded-full bg-[#d8ff43] text-[#111310]">
              <Check className="w-7 h-7" aria-hidden="true" />
            </div>
            <h2 id="modal-title" className="bc-display text-4xl">
              Ready to send.
            </h2>
            <p className="mt-3 text-sm text-[#63675f] max-w-md mx-auto leading-relaxed">
              Your project summary is prepared. Open WhatsApp now to send it straight to the site owner, or call directly.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={composedWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2.5 px-6 rounded-full bg-[#d8ff43] hover:bg-[#c4ec2c] text-[#111310] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
              <a
                href={telHref}
                className="inline-flex min-h-[52px] items-center gap-2.5 px-6 rounded-full bg-[#111310] text-white text-sm font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#d8ff43]" aria-hidden="true" />
                <span>Call {settings.phoneNumber}</span>
              </a>
            </div>
          </div>
        ) : (
          <div>
            <h2 id="modal-title" className="bc-display text-[34px] sm:text-[42px] mb-2 pr-8">
              Tell us about your project.
            </h2>
            <p className="text-sm text-[#63675f] mb-5">
              Reach us immediately via WhatsApp or phone, or prepare your brief below.
            </p>

            <div className="mb-6 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  settings.whatsappDefaultMessage
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111310] text-white text-xs font-semibold hover:bg-[#232721] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#d8ff43]" aria-hidden="true" />
                <span>Quick WhatsApp</span>
              </a>
              <a
                href={telHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#111310]/20 bg-white text-[#111310] text-xs font-semibold hover:border-[#111310] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {settings.phoneNumber}</span>
              </a>
            </div>

            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-name" className="text-xs font-semibold uppercase tracking-wide">
                  Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Your name"
                  className="w-full rounded-[10px] border border-[#111310]/15 bg-white px-3.5 py-3 text-sm focus:border-[#111310] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-phone" className="text-xs font-semibold uppercase tracking-wide">
                  Phone / WhatsApp
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  maxLength={30}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 512 555 0199"
                  className="w-full rounded-[10px] border border-[#111310]/15 bg-white px-3.5 py-3 text-sm focus:border-[#111310] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-type" className="text-xs font-semibold uppercase tracking-wide">
                  Project type
                </label>
                <select
                  id="modal-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-[10px] border border-[#111310]/15 bg-white px-3.5 py-3 text-sm focus:border-[#111310] focus:outline-none"
                >
                  {PROJECT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                  {initialProjectType &&
                    !PROJECT_CATEGORIES.includes(initialProjectType as never) && (
                      <option value={initialProjectType}>{initialProjectType}</option>
                    )}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-budget" className="text-xs font-semibold uppercase tracking-wide">
                  Estimated budget
                </label>
                <select
                  id="modal-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-[10px] border border-[#111310]/15 bg-white px-3.5 py-3 text-sm focus:border-[#111310] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-drawings" className="text-xs font-semibold uppercase tracking-wide">
                  Drawings & permits
                </label>
                <select
                  id="modal-drawings"
                  value={drawingsStatus}
                  onChange={(e) => setDrawingsStatus(e.target.value)}
                  className="w-full rounded-[10px] border border-[#111310]/15 bg-white px-3.5 py-3 text-sm focus:border-[#111310] focus:outline-none"
                >
                  {DRAWINGS_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-visit" className="text-xs font-semibold uppercase tracking-wide">
                  Preferred site-visit / call
                </label>
                <select
                  id="modal-visit"
                  value={visitWindow}
                  onChange={(e) => setVisitWindow(e.target.value)}
                  className="w-full rounded-[10px] border border-[#111310]/15 bg-white px-3.5 py-3 text-sm focus:border-[#111310] focus:outline-none"
                >
                  {VISIT_WINDOWS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="modal-details" className="text-xs font-semibold uppercase tracking-wide">
                  Project details
                </label>
                <textarea
                  id="modal-details"
                  required
                  maxLength={400}
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Location, scope, timeline..."
                  className="w-full min-h-[110px] resize-y rounded-[10px] border border-[#111310]/15 bg-white px-3.5 py-3 text-sm focus:border-[#111310] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="sm:col-span-2 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="sm:col-span-2 mt-1 inline-flex min-h-[56px] items-center justify-center gap-4 px-6 rounded-full bg-[#d8ff43] hover:bg-[#c4ec2c] text-[#111310] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Prepare WhatsApp inquiry</span>
                <span className="grid w-[30px] h-[30px] place-items-center rounded-full bg-[#111310] text-white">
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
