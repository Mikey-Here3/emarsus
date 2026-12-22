import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ErasmusLogoMark } from '@/components/motion/ux-interactions';
import { Container } from '@/components/ui/card';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F3]">
      <header className="border-b-2 border-[#FFCC00] bg-[#0A3A82] py-4 text-white shadow-sm">
        <Container className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
          >
            <ErasmusLogoMark className="h-8 w-8 shrink-0 text-white" />
            <span className="flex flex-col font-heading text-[14px] font-bold leading-[1.05] tracking-[0.06em] text-white">
              <span>ERASMUS</span>
              <span>HOUSING</span>
            </span>
          </Link>
          <Link
            href="/accommodation"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to listings</span>
          </Link>
        </Container>
      </header>

      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-10 sm:py-14">
        <div className="w-full max-w-[460px]">{children}</div>
      </main>
    </div>
  );
}
