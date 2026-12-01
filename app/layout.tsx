import type { Metadata } from 'next';
import { DM_Sans, Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-manrope',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: 'Floormaster — Built for what’s next',
  description:
    'Floormaster is a modern construction company creating resilient commercial, residential, and industrial spaces.',
  openGraph: {
    title: 'Floormaster — Built for what’s next',
    description:
      'Floormaster is a modern construction company creating resilient commercial, residential, and industrial spaces.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Floormaster — Built for what’s next',
    description:
      'Floormaster is a modern construction company creating resilient commercial, residential, and industrial spaces.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

