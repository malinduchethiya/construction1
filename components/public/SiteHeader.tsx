'use client';

import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';

interface SiteHeaderProps {
  settings: SiteSettings;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#estimator', label: 'Estimator' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
];

export function SiteHeader({ settings, onOpenInquiry }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const telHref = buildTelUrl(settings.phoneNumber);
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );

  return (
    <header className="absolute top-0 left-0 right-0 z-30 text-white">
      <nav
        aria-label="Primary navigation"
        className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto h-[78px] md:h-[96px] flex items-center justify-between gap-8 border-b border-white/22"
      >
        <a
          href="#home"
          aria-label={`${settings.businessName} home`}
          className="inline-flex items-center gap-3 font-display text-[21px] font-extrabold tracking-[-0.04em] uppercase whitespace-nowrap shrink-0"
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

        <div className="hidden md:flex items-center gap-[34px]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm text-white/78 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[7px] after:h-px after:bg-[#d8ff43] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenInquiry}
            className="px-5 py-[13px] rounded-full border border-white/45 text-[13px] font-semibold text-white hover:bg-white hover:text-[#111310] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a project
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="md:hidden relative z-50 inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/40 text-white cursor-pointer"
        >
          {menuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden fixed inset-0 z-40 bg-[#111310] flex flex-col justify-center gap-7 px-8 py-20"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-[34px] font-bold tracking-[-0.04em] text-white hover:text-[#d8ff43] transition-colors"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-4 flex flex-col gap-3 max-w-xs">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenInquiry();
              }}
              className="px-6 py-3.5 rounded-full bg-[#d8ff43] text-[#111310] text-sm font-semibold text-center cursor-pointer"
            >
              Start a project
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-3.5 rounded-full border border-white/30 text-white text-sm font-semibold text-center"
            >
              Message on WhatsApp
            </a>
            <a
              href={telHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 py-2 text-sm text-white/75 tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{settings.phoneNumber}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
