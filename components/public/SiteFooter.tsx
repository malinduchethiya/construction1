'use client';

import Link from 'next/link';
import type { SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const telHref = buildTelUrl(settings.phoneNumber);
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );

  return (
    <footer className="bg-[#111310] text-white pt-20 pb-7">
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr] gap-10 md:gap-14 pb-16">
          <div className="col-span-2 md:col-span-1">
            <a
              href="#home"
              className="inline-flex items-center gap-3 font-display text-[21px] font-extrabold tracking-[-0.04em] uppercase"
            >
              <span
                aria-hidden="true"
                className="relative inline-block w-[31px] h-[31px] rotate-45 shrink-0"
              >
                <span className="absolute inset-y-0 left-[10px] right-[10px] rounded-[2px] bg-[#d8ff43]" />
                <span className="absolute inset-y-0 left-[10px] right-[10px] rounded-[2px] bg-[#d8ff43] rotate-90" />
              </span>
              <span>{settings.businessName}</span>
            </a>

            <p className="max-w-[310px] mt-6 text-sm leading-[1.65] text-white/50">
              {settings.serviceArea}—built with clarity from day one.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-semibold tracking-[0.13em] uppercase text-white/40">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a href="#about" className="hover:text-[#d8ff43] transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#d8ff43] transition-colors">
                  Our work
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#d8ff43] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#d8ff43] transition-colors">
                  Process
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-semibold tracking-[0.13em] uppercase text-white/40">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={telHref}
                  className="hover:text-[#d8ff43] transition-colors tabular-nums"
                >
                  {settings.phoneNumber}
                </a>
              </li>
              {settings.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="hover:text-[#d8ff43] transition-colors break-all"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
              <li className="leading-relaxed text-white/60">{settings.address}</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-semibold tracking-[0.13em] uppercase text-white/40">
              Direct
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d8ff43] transition-colors"
                >
                  WhatsApp ↗
                </a>
              </li>
              <li>
                <a href={telHref} className="hover:text-[#d8ff43] transition-colors">
                  Call Owner ↗
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#d8ff43] transition-colors">
                  Admin Panel ↗
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/40">
          <span>
            © {year} {settings.businessName}. All rights reserved.
          </span>
          <span>{settings.workingHours}</span>
          <span>Safety first. Quality always.</span>
        </div>
      </div>
    </footer>
  );
}
