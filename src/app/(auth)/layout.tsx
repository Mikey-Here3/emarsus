import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Compass } from 'lucide-react';
import { Container } from '@/components/ui/card';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="hero-editorial-bg flex min-h-screen flex-col">
      <header className="py-6">
        <Container className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5 text-on-surface">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-obsidian text-neutral">
              <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
            </span>
            <span className="font-heading text-[21px] font-normal">
              kwartier<span className="text-primary">.</span>
            </span>
          </Link>
          <Link href="/accommodation" className="text-[13px] font-medium text-secondary hover:text-on-surface">
            Back to Poland listings
          </Link>
        </Container>
      </header>

      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-[460px]">{children}</div>
      </main>
    </div>
  );
}
