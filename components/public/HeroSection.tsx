'use client';

import { MessageCircle, Phone } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';
import { SafeImage } from '@/components/SafeImage';

interface HeroSectionProps {
  settings: SiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );
  const telHref = buildTelUrl(settings.phoneNumber);

  return (
    <section className="border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm text-zinc-500">
                {settings.ownerName}
                <span className="mx-2 text-zinc-300" aria-hidden="true">
                  ·
                </span>
                {settings.serviceArea}
              </p>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.015em] text-zinc-950 leading-[1.14] text-balance">
                {settings.heroHeadline}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-zinc-600 max-w-xl">
                {settings.heroSubheadline}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>

                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{settings.phoneNumber}</span>
                </a>
              </div>

              <p className="mt-3 text-xs text-zinc-500">
                {settings.workingHours}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] bg-zinc-100 overflow-hidden border border-zinc-200">
              <SafeImage
                src={settings.heroImageUrl}
                alt={`${settings.businessName} featured construction project`}
                fallbackTitle={settings.businessName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
