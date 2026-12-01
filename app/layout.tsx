import type { Metadata } from 'next';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: 'Kestrel Construction',
  description:
    'Minimal construction company website with project gallery, direct WhatsApp and phone contact, and Firestore-backed admin panel.',
  openGraph: {
    title: 'Kestrel Construction',
    description:
      'Minimal construction company website with project gallery, direct WhatsApp and phone contact, and Firestore-backed admin panel.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kestrel Construction',
    description:
      'Minimal construction company website with project gallery, direct WhatsApp and phone contact, and Firestore-backed admin panel.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

