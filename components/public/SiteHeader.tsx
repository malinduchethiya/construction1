'use client';

import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';

interface SiteHeaderProps {
  settings: SiteSettings;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Gallery' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function SiteHeader({ settings }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );
  const telHref = buildTelUrl(settings.phoneNumber);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
        >
          {settings.businessName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-zinc-950 text-white hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-zinc-200 text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-zinc-200 bg-white px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-950"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-zinc-100">
            <a
              href={telHref}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm font-medium text-zinc-900 tabular-nums"
            >
              Call {settings.phoneNumber}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
