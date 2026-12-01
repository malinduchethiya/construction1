'use client';

import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';
import { SafeImage } from '@/components/SafeImage';

interface HeroSectionProps {
  settings: SiteSettings;
  onOpenInquiry: () => void;
}

function splitHeadlineAccent(headline: string): { lead: string; accent: string } {
  const words = headline.trim().split(/\s+/);
  if (words.length <= 2) {
    return { lead: '', accent: headline.trim() };
  }
  return {
    lead: words.slice(0, -2).join(' '),
    accent: words.slice(-2).join(' '),
  };
}

const TICKER_ITEMS = [
  'Commercial',
  'Residential',
  'Industrial',
  'Renovation',
  'Pre-construction',
];

export function HeroSection({ settings, onOpenInquiry }: HeroSectionProps) {
  const { lead, accent } = splitHeadlineAccent(settings.heroHeadline);
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );
  const telHref = buildTelUrl(settings.phoneNumber);

  return (
    <>
      <section
        id="home"
        className="relative h-[100svh] overflow-hidden bg-[#151815] text-white"
      >
        <div className="absolute inset-0 w-full h-full">
          <SafeImage
            src={settings.heroImageUrl}
            alt={`${settings.businessName} featured construction site`}
            fallbackTitle={settings.businessName}
            className="w-full h-full object-cover object-center bc-hero-img"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,11,10,0.94)_0%,rgba(9,11,10,0.72)_38%,rgba(9,11,10,0.08)_76%),linear-gradient(0deg,rgba(8,10,8,0.72),transparent_40%)]"
        />

        <div className="relative z-10 w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto h-full grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] items-end pt-[96px] md:pt-[116px] pb-[32px] md:pb-[48px] gap-8">
          <div className="max-w-[850px]">
            <p className="flex items-center gap-2.5 mb-4 md:mb-5 text-white/65 text-xs font-semibold tracking-[0.14em] uppercase">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
              />
              <span>{settings.ownerName}</span>
            </p>

            <h1 className="bc-display max-w-[830px] mb-5 md:mb-7 text-[clamp(44px,7.2vw,108px)] text-balance">
              {lead ? <>{lead} </> : null}
              <span className="text-[#d8ff43]">{accent}</span>
            </h1>

            <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-9 max-w-[740px]">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="group inline-flex min-h-[52px] md:min-h-[56px] items-center justify-center gap-[18px] px-6 rounded-full bg-[#d8ff43] hover:bg-[#c4ec2c] text-[#111310] text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Plan your build</span>
                <span className="grid w-[30px] h-[30px] place-items-center rounded-full bg-[#111310] text-white transition-transform duration-200 group-hover:-rotate-[35deg]">
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>

              <p className="max-w-[380px] text-[15px] md:text-[17px] leading-[1.55] text-white/70">
                {settings.heroSubheadline}
              </p>
            </div>

            <div className="mt-5 md:mt-6 flex flex-wrap items-center gap-5 text-sm text-white/80">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#d8ff43] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#d8ff43]" aria-hidden="true" />
                <span>WhatsApp direct</span>
              </a>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <a
                href={telHref}
                className="inline-flex items-center gap-2 hover:text-[#d8ff43] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#d8ff43]" aria-hidden="true" />
                <span>{settings.phoneNumber}</span>
              </a>
            </div>
          </div>

          <div className="hidden lg:flex h-full items-end justify-end">
            <div className="flex w-[160px] h-[160px] flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-md text-center">
              <strong className="font-display text-[30px] font-bold tabular-nums">26</strong>
              <span className="max-w-[90px] text-[11px] leading-[1.4] uppercase text-white/65">
                Years building forward
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-[#d8ff43] text-[#111310]" aria-hidden="true">
        <div className="bc-ticker-track py-5">
          {[0, 1, 2, 3].map((repeat) => (
            <span
              key={repeat}
              className="flex items-center gap-[26px] pr-[26px] font-display text-sm font-bold uppercase"
            >
              {TICKER_ITEMS.map((item) => (
                <span key={`${repeat}-${item}`} className="inline-flex items-center gap-[26px]">
                  <span>{item}</span>
                  <span className="w-[7px] h-[7px] rounded-full bg-[#111310]" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
