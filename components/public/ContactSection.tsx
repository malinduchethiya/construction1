'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { PROJECT_CATEGORIES, type SiteSettings } from '@/lib/types';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  composeInquiryMessage,
} from '@/lib/validation';

interface ContactSectionProps {
  settings: SiteSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [projectType, setProjectType] = useState<string>('Residential');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const telHref = buildTelUrl(settings.phoneNumber);
  const directWhatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );

  const composedMessage = composeInquiryMessage(
    settings.whatsappDefaultMessage,
    visitorName,
    visitorPhone,
    projectType,
    notes
  );
  const composedWhatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    composedMessage
  );

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(settings.phoneNumber);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleComposeValidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !notes.trim()) {
      setFormError('Please enter your name and brief project details before opening WhatsApp.');
      return;
    }
    setFormError(null);
    const link = document.createElement('a');
    link.href = composedWhatsappHref;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <>
      <section id="about" className="border-b border-zinc-200 bg-zinc-50/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                {settings.aboutHeadline}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-zinc-700 max-w-2xl">
                {settings.aboutDescription}
              </p>
              <dl className="mt-8 pt-6 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <dt className="text-zinc-500">Site Owner</dt>
                  <dd className="mt-1 font-medium text-zinc-950">{settings.ownerName}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Service Area</dt>
                  <dd className="mt-1 font-medium text-zinc-950">{settings.serviceArea}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Hours</dt>
                  <dd className="mt-1 font-medium text-zinc-950">{settings.workingHours}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                Contact
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Reach the site owner directly by phone or WhatsApp for estimates, drawings review, and site visits.
              </p>

              <div className="mt-8 space-y-6 border-t border-zinc-200 pt-6">
                <div>
                  <p className="text-xs text-zinc-500">Phone Number</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={telHref}
                      className="font-display text-xl font-semibold text-zinc-950 hover:underline underline-offset-4 tabular-nums"
                    >
                      {settings.phoneNumber}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border border-zinc-200 text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Direct Actions</p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <a
                      href={directWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </a>
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>

                <dl className="pt-4 border-t border-zinc-200 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-zinc-500">Address</dt>
                    <dd className="mt-1 text-zinc-900">{settings.address}</dd>
                  </div>
                  {settings.email && (
                    <div>
                      <dt className="text-xs text-zinc-500">Email</dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${settings.email}`}
                          className="text-zinc-900 hover:underline underline-offset-4"
                        >
                          {settings.email}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-zinc-200 bg-zinc-50/50 p-6 sm:p-8">
                <h3 className="font-display text-lg font-semibold text-zinc-950">
                  Send a WhatsApp Inquiry
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  Fill in your project brief below to open WhatsApp with your message ready to send.
                </p>

                <form onSubmit={handleComposeValidate} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        maxLength={80}
                        value={visitorName}
                        onChange={(e) => {
                          setVisitorName(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        maxLength={30}
                        value={visitorPhone}
                        onChange={(e) => setVisitorPhone(e.target.value)}
                        placeholder="+1 ..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Project Category
                    </label>
                    <select
                      id="inquiry-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 text-zinc-950 focus:outline-none focus:border-zinc-950"
                    >
                      {PROJECT_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={4}
                      required
                      maxLength={400}
                      value={notes}
                      onChange={(e) => {
                        setNotes(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Location, approximate size, timeline, or work required..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 resize-y"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-zinc-950 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Continue to WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <span className="text-xs text-zinc-500 tabular-nums">
                      WhatsApp: {settings.whatsappNumber}
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
