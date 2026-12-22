import type { Metadata } from 'next';
import { DM_Serif_Display, IBM_Plex_Mono, Inter, Manrope } from 'next/font/google';
import type { ReactNode } from 'react';
import { MotionProvider } from '@/components/motion/motion-provider';
import { CurrencyProvider } from '@/modules/currency/currency-context';
import { LanguageProvider } from '@/modules/i18n/language-context';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'ErasmusHousing.org — Live the Erasmus dream.',
    template: '%s | ErasmusHousing.org',
  },
  description:
    'Student accommodation discovery and student community in Warsaw and Poland. Affordable stays, cosy spaces, and transparent booking for international students.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${dmSerif.variable} ${ibmMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-on-surface antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <LanguageProvider>
          <CurrencyProvider>
            <MotionProvider>{children}</MotionProvider>
          </CurrencyProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
