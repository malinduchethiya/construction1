'use client';

import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';

interface CtaSectionProps {
  settings: SiteSettings;
  onOpenInquiry: () => void;
}

export function CtaSection({ settings, onOpenInquiry }: CtaSectionProps) {
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );
  const telHref = buildTelUrl(settings.phoneNumber);

  return (
    <section id="contact" className="pb-[82px] md:pb-[120px] bg-[#f4f2ec] text-[#111310]">
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto">
        <div className="relative overflow-hidden rounded-[22px] md:rounded-[32px] bg-[#d8ff43] p-8 sm:p-10 md:p-16 min-h-[500px] md:min-h-[530px] grid grid-cols-1 lg:grid-cols-[1fr_0.6fr] items-end gap-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[180px] -right-[70px] w-[520px] h-[520px] rounded-full border-[90px] border-[#111310]/[0.08]"
          />

          <h2 className="relative z-10 bc-display max-w-[780px] text-[clamp(48px,7vw,98px)] text-balance">
            Let’s build something that lasts.
          </h2>

          <div className="relative z-10 self-end">
            <p className="max-w-[360px] mb-7 leading-[1.6] text-[#111310]/85">
              Tell us what you’re planning. We’ll bring a builder’s perspective to the conversation—no pressure, just practical next steps.
            </p>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-3">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="group inline-flex min-h-[56px] items-center justify-center gap-[18px] px-6 rounded-full bg-[#111310] hover:bg-[#1f231e] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <span>Start a conversation</span>
                <span className="grid w-[30px] h-[30px] place-items-center rounded-full bg-[#d8ff43] text-[#111310] transition-transform duration-200 group-hover:-rotate-[35deg]">
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>

              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm font-semibold text-[#111310]">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-75 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <span className="opacity-35" aria-hidden="true">
                  ·
                </span>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-75 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{settings.phoneNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
