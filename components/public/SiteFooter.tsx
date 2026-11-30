'use client';

import Link from 'next/link';
import type { SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
        <p>
          © {year} {settings.businessName}. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={buildTelUrl(settings.phoneNumber)}
            className="hover:text-zinc-950 transition-colors tabular-nums"
          >
            {settings.phoneNumber}
          </a>
          <a
            href={buildWhatsAppUrl(
              settings.whatsappNumber,
              settings.whatsappDefaultMessage
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 transition-colors"
          >
            WhatsApp
          </a>
          <Link href="/admin" className="hover:text-zinc-950 transition-colors">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
